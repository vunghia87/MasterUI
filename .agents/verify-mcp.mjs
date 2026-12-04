#!/usr/bin/env node
/**
 * Smoke-check MCP config: JSON hợp lệ, đủ server, gói stdio khởi động được.
 * Không thay Cursor UI "connect" — sau khi sửa mcp.json cần Reload Window.
 */
import { spawn } from "node:child_process"
import { readFileSync, existsSync } from "node:fs"
import { fileURLToPath } from "node:url"
import path from "node:path"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const required = ["shadcn", "context7", "playwright"]

function fail(message) {
  console.error(`verify-mcp: ${message}`)
  process.exit(1)
}

const mcpPath = path.join(root, ".cursor", "mcp.json")
if (!existsSync(mcpPath)) fail("missing .cursor/mcp.json")

/** @type {{ mcpServers?: Record<string, { command?: string; args?: string[] }> }} */
let mcp
try {
  mcp = JSON.parse(readFileSync(mcpPath, "utf8"))
} catch {
  fail(".cursor/mcp.json is not valid JSON")
}

const servers = mcp.mcpServers ?? {}
for (const name of required) {
  if (!servers[name]?.command) fail(`missing mcpServers.${name}`)
}

const codexPath = path.join(root, ".codex", "config.toml")
if (!existsSync(codexPath)) fail("missing .codex/config.toml")

const codex = readFileSync(codexPath, "utf8")
for (const name of required) {
  if (!codex.includes(`[mcp_servers.${name}]`)) {
    fail(`.codex/config.toml missing [mcp_servers.${name}]`)
  }
}

/** @param {string[]} args */
function smokeNpx(args, expectPattern) {
  return new Promise((resolve, reject) => {
    const child = spawn("npx", args, {
      cwd: root,
      shell: process.platform === "win32",
      stdio: ["ignore", "pipe", "pipe"],
    })
    let out = ""
    const onData = (chunk) => {
      out += chunk.toString()
      if (expectPattern.test(out)) {
        child.kill()
        resolve()
      }
    }
    child.stdout?.on("data", onData)
    child.stderr?.on("data", onData)
    child.on("error", reject)
    child.on("close", (code) => {
      if (expectPattern.test(out)) resolve()
      else
        reject(
          new Error(
            `npx ${args.join(" ")} exited ${code}: ${out.slice(0, 200)}`
          )
        )
    })
    setTimeout(() => {
      child.kill()
      if (expectPattern.test(out)) resolve()
      else reject(new Error(`timeout waiting for ${args.join(" ")}`))
    }, 25_000)
  })
}

const smokes = [
  {
    name: "context7",
    args: ["-y", "@upstash/context7-mcp@latest"],
    pattern: /Context7 Documentation MCP Server/i,
  },
  {
    name: "shadcn",
    args: ["-y", "shadcn@latest", "info", "--json"],
    pattern: /"project"\s*:/,
  },
  {
    name: "playwright",
    args: ["-y", "@playwright/mcp@latest", "--help"],
    pattern: /Playwright MCP/i,
  },
]

for (const smoke of smokes) {
  try {
    await smokeNpx(smoke.args, smoke.pattern)
    console.log(`verify-mcp: ${smoke.name} stdio ok`)
  } catch (err) {
    fail(
      `${smoke.name} failed to start — ${err instanceof Error ? err.message : err}`
    )
  }
}

console.log("verify-mcp: all checks passed")
