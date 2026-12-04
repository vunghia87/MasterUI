# MasterUI

Kho **component mở rộng, block và app-template** (mailbox, kanban, code editor...) xây trên [shadcn/ui](https://ui.shadcn.com) + [Base UI](https://base-ui.com), tham khảo [shadcn.io blocks](https://www.shadcn.io/blocks). Mục tiêu là dễ cài sang dự án khác, kể cả dự án Blade/HTML thuần (đóng gói tĩnh khi có yêu cầu).

Dự án được phát triển theo hướng vibe coding với AI agent (Cursor, Codex):

- Chỉ dẫn cho agent: [AGENTS.md](AGENTS.md)
- Tài liệu: [docs/README.md](docs/README.md)
- Thiết lập agent, skills, MCP, hooks: [docs/agent-setup.md](docs/agent-setup.md)

## Bắt đầu

```bash
npx skills install        # khôi phục skills cho agent từ skills-lock.json
node --test .agents/hooks/ # kiểm tra hook
```

Project UI sẽ được khởi tạo ở Phase 2, xem [docs/plans/phase-2-init.md](docs/plans/phase-2-init.md).
