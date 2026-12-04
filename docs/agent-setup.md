# Thiết lập agent: `.agents/` + `.cursor/`

## Nguyên tắc

- **Chuẩn chung cho mọi nền tảng AI**: `AGENTS.md` + `.agents/skills/`. Cursor, OpenAI Codex và `npx skills` đều đọc `.agents/skills` ở phạm vi project.
- **Riêng cho Cursor**: `.cursor/rules/*.mdc`, `.cursor/hooks.json`, `.cursor/mcp.json`.
- **Riêng cho Codex**: `.codex/config.toml` (MCP).
- Chưa hỗ trợ `.claude/`. Khi cần thì thêm `CLAUDE.md` (`@AGENTS.md`), `.claude/settings.json` gọi cùng script trong `.agents/hooks/`, và symlink/copy skills.
- Mọi thứ nằm trong repo, không phụ thuộc thư mục cá nhân `~/.cursor`.

```mermaid
flowchart TB
  AgentsMd["AGENTS.md"] --> CursorAgent["Cursor"]
  AgentsMd --> CodexAgent["Codex"]
  Skills[".agents/skills"] --> CursorAgent
  Skills --> CodexAgent
  Hooks[".agents/hooks/*.mjs"] --> CursorHooks[".cursor/hooks.json"]
  Rules[".cursor/rules/*.mdc"] --> CursorAgent
  CursorMcp[".cursor/mcp.json"] --> CursorAgent
  CodexMcp[".codex/config.toml"] --> CodexAgent
  Docs["docs/"] --> AgentsMd
```

## Cấu trúc

```
AGENTS.md
skills-lock.json                 # khoá phiên bản skill ngoài (npx skills)
.agents/
  skills/                        # 5 skill dùng chung base-* + 5 skill nội bộ masterui-* + 24 skill ngoài
  hooks/
    lib.mjs                      # đọc stdin JSON, trả JSON
    guard-rules.mjs              # luật chặn lệnh shell (có unit test)
    guard-rules.test.mjs         # node --test .agents/hooks/
    guard-shell.mjs              # beforeShellExecution
    format-on-edit.mjs           # afterFileEdit: prettier (khi đã cài)
    check-on-stop.mjs            # stop: typecheck + lint, lỗi thì yêu cầu agent sửa tiếp
  sync.mjs                       # kiểm tra frontmatter skill; --mirror cho Cursor bản cũ
.cursor/
  rules/00-core.mdc ... 60-docs-spec.mdc
  hooks.json
  mcp.json
.codex/config.toml
```

## Skills dùng chung (`base-*`)

Không chứa giá trị riêng của dự án; đọc lệnh, branch gốc, ngôn ngữ, checklist, thư mục output từ mục "Cấu hình skill base-*" trong `AGENTS.md`. Mang sang dự án khác: copy thư mục `.agents/skills/base-*` và thêm mục cấu hình đó vào `AGENTS.md` của dự án mới.

| Skill                | Khi nào dùng                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------ |
| `base-pr-flow`       | Branch, commit, verify, PR, theo dõi CI                                                          |
| `base-pr-review`     | Review PR ảo: checklist chung + checklist dự án (`docs/review-checklist.md`) + Bugbot nếu có     |
| `base-summary-pr`    | Tóm tắt PR trực quan (HTML): trọng tâm, sơ đồ, data flow, impact; sơ đồ vẽ bằng `diagram-design` |
| `base-evidence`      | Playwright screenshot/video làm bằng chứng                                                       |
| `base-plan-artifact` | Sinh Cursor Canvas để review spec/plan trong Cursor desktop (kèm script `publish-canvas.mjs`)    |

## Skills nội bộ (`masterui-*`)

| Skill                     | Khi nào dùng                                                                             |
| ------------------------- | ---------------------------------------------------------------------------------------- |
| `masterui-new-component`  | Tạo component mở rộng trong `src/components/ext`                                         |
| `masterui-new-block`      | Tạo/port block (kể cả từ shadcn.io) vào `src/blocks`                                     |
| `masterui-new-template`   | Xây app-template: mailbox, kanban, code-editor...                                        |
| `masterui-mock-api`       | Mock JSON + `fetcher` (mock/real, delay, lỗi giả lập)                                    |
| `masterui-package-static` | Đóng gói JS/CSS + HTML thuần. **Chỉ chạy khi được gọi tên** (`disable-model-invocation`) |

## Skills ngoài đã cài

Cài bằng `npx skills add <repo> -a codex --copy -y -s <skills...>`, khoá trong `skills-lock.json`. Máy mới chỉ cần chạy `npx skills install`.

| Nguồn                          | Skills                                                                                                                                                                                                                                                                                                                        | Mục đích                                                                                                                                                     |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `obra/superpowers`             | using-superpowers, brainstorming, writing-plans, executing-plans, subagent-driven-development, dispatching-parallel-agents, test-driven-development, systematic-debugging, requesting-code-review, receiving-code-review, verification-before-completion, finishing-a-development-branch, using-git-worktrees, writing-skills | Quy trình vibe coding có kỷ luật: brainstorm -> plan -> TDD -> review -> hoàn tất branch                                                                     |
| `shadcn-ui/ui`                 | shadcn, migrate-radix-to-base                                                                                                                                                                                                                                                                                                 | Skill chính chủ của shadcn: CLI, registry, theming; port Radix sang Base UI                                                                                  |
| `anthropics/skills`            | frontend-design, webapp-testing, skill-creator                                                                                                                                                                                                                                                                                | Thẩm mỹ UI, test webapp bằng Playwright, tạo/đo skill                                                                                                        |
| `vercel-labs/agent-skills`     | vercel-react-best-practices, vercel-composition-patterns, web-design-guidelines                                                                                                                                                                                                                                               | Hiệu năng React, API component dạng compound, audit a11y/UX                                                                                                  |
| `softaworks/agent-toolkit`     | mermaid-diagrams                                                                                                                                                                                                                                                                                                              | Sơ đồ mermaid nhúng trong file `.md` (GitHub tự render)                                                                                                      |
| `cathrynlavery/diagram-design` | diagram-design                                                                                                                                                                                                                                                                                                                | 54 loại sơ đồ dạng HTML + SVG tự chứa cho `docs/artifacts/diagrams/`; import mermaid/drawio/excalidraw, xuất PNG/SVG. Đã đặt `Font source: system` (offline) |

### Lưu ý bảo mật (từ audit của skills.sh lúc cài)

- `using-superpowers`, `writing-skills`, `systematic-debugging`: cảnh báo MEDIUM vì chỉ dẫn mang tính "ép buộc" agent và có script shell. Đây là thiết kế của superpowers; nếu agent quá cứng nhắc thì gỡ `using-superpowers` (`npx skills remove using-superpowers`).
- `shadcn`, `skill-creator`, `webapp-testing`: Socket gắn cờ CRITICAL vì có script đi kèm (`.mjs`/`.py` dùng `subprocess` để chạy dev server hoặc eval local). Đã rà nhanh: không thấy gọi mạng ra ngoài. Vẫn nên review trước khi cho agent chạy script.
- `diagram-design`: Gen Safe, Socket 0 cảnh báo, Snyk MEDIUM (1 vấn đề). Có script Python cho export/self-check. Profile brand mặc định lưu ở `~/.diagram-design/`, dự án này không dùng tính năng đó.
- Skill chạy với toàn quyền của agent: chỉ thêm skill từ nguồn tin cậy và review diff `skills-lock.json` trong PR.

### Gợi ý cài thêm khi cần

- `npx skills find <từ khoá>` để tìm; ví dụ `shadcn/improve@improve` (cải thiện UI), `secondsky/claude-skills@tailwind-v4-shadcn`.

## Plugin / công cụ ngoài repo

| Công cụ               | Mục đích                         | Ghi chú                                                                                         |
| --------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------- |
| Cursor Bugbot         | Review PR ảo tự động trên GitHub | Bật trong dashboard Cursor; local dùng skill `review-bugbot` (được `base-pr-review` gọi khi có) |
| Cursor Canvas         | Artifact review plan/spec        | Skill `base-plan-artifact`                                                                      |
| GitHub CLI (`gh`)     | Mở PR, xem CI                    | Chưa cài trên máy: `winget install GitHub.cli`                                                  |
| `openai/codex-action` | AI review trong GitHub Actions   | Phase 3, tuỳ chọn                                                                               |

## MCP servers

| Server       | Mục đích                                                        | Cấu hình                                           |
| ------------ | --------------------------------------------------------------- | -------------------------------------------------- |
| `shadcn`     | Tìm/xem/cài component từ registry shadcn và registry bên thứ ba | `npx -y shadcn@latest mcp`                         |
| `playwright` | Agent điều khiển trình duyệt: chụp ảnh, kiểm tra UI             | `npx -y @playwright/mcp@latest`                    |
| `context7`   | Tra tài liệu mới nhất (Base UI, Tailwind v4, Vite)              | `npx -y @upstash/context7-mcp@latest`              |
| `github`     | Issue, PR, Actions                                              | Cần biến môi trường `GITHUB_PERSONAL_ACCESS_TOKEN` |

Cursor đọc `.cursor/mcp.json`; Codex đọc `.codex/config.toml`. Khi thêm server thì cập nhật cả hai.

**Bật MCP trong Cursor (shadcn, context7, playwright):**

1. **Developer: Reload Window** sau khi sửa `.cursor/mcp.json` (hoặc mở lại project).
2. **Cursor Settings → MCP**: ba server phải **Enabled**, không lỗi đỏ (lần đầu `npx` có thể mất ~30–40s).
3. Tuỳ chọn: `CONTEXT7_API_KEY` trong env máy hoặc Cursor MCP env (rate limit cao hơn).
4. Kiểm tra local: `node .agents/verify-mcp.mjs` hoặc `npm run test:agents`.

## Hooks

| Sự kiện Cursor         | Script               | Hành vi                                                                                             |
| ---------------------- | -------------------- | --------------------------------------------------------------------------------------------------- |
| `beforeShellExecution` | `guard-shell.mjs`    | Chặn push lên `main`/`master`; hỏi lại khi force push, `reset --hard`, `clean -f`, xoá đệ quy       |
| `afterFileEdit`        | `format-on-edit.mjs` | Chạy prettier cho file vừa sửa (khi `node_modules` đã có prettier)                                  |
| `stop`                 | `check-on-stop.mjs`  | Có thay đổi TS/JS thì chạy `typecheck` + `lint`; lỗi thì gửi follow-up để agent sửa (tối đa 2 vòng) |

Kiểm tra: `node --test .agents/hooks/`. Xem log trong Cursor Settings > Hooks.

## Bảo trì

```bash
npx skills list                  # skill đang cài
npx skills update -p -y          # cập nhật skill ngoài (review diff trước khi commit)
npx skills install               # khôi phục từ skills-lock.json
node .agents/sync.mjs            # kiểm tra frontmatter
node --test .agents/hooks/       # test luật hook
```
