# Plan Phase 1: Bộ khung agent

- Trạng thái: Done
- Artifact: [docs/artifacts/masterui-roadmap.canvas.tsx](../artifacts/masterui-roadmap.canvas.tsx) (Cursor Canvas)

## Mục tiêu

Thiết lập bộ khung agent theo chuẩn chung cho các nền tảng AI (`AGENTS.md` + `.agents/`) và chuẩn riêng cho Cursor (`.cursor/`). Mọi tài liệu nằm trong repo và viết bằng tiếng Việt.

## Quyết định

- Nguồn chuẩn: `AGENTS.md`, `.agents/skills`, `.agents/hooks`, `docs/`.
- Cursor: `.cursor/rules/*.mdc`, `.cursor/hooks.json`, `.cursor/mcp.json`. Skills đọc trực tiếp từ `.agents/skills`, không cần bản copy `.cursor/skills` (copy sẽ làm trùng skill). `node .agents/sync.mjs --mirror` chỉ dùng cho Cursor bản cũ.
- Codex: đọc `AGENTS.md` và `.agents/skills`; MCP ở `.codex/config.toml`.
- Skills ngoài cài bằng `npx skills add ... -a codex --copy`, khoá phiên bản trong `skills-lock.json`.
- Chưa làm `.claude/`. Khi cần chỉ phải thêm lớp mỏng trỏ về `.agents/`.
- Package manager: npm/npx.

## Các bước

- [x] AGENTS.md
- [x] docs/: architecture, conventions, workflow, agent-setup, catalog, ADR, specs, plans
- [x] .cursor/rules
- [x] .agents/skills nội bộ
- [x] .agents/hooks + .cursor/hooks.json
- [x] MCP: .cursor/mcp.json + .codex/config.toml
- [x] .agents/sync.mjs
- [x] Cài skills ngoài bằng `npx skills add`
