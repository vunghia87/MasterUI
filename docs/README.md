# Tài liệu MasterUI

Toàn bộ tài liệu nằm trong repo và viết bằng tiếng Việt. File markdown là nguồn chuẩn. Artifact trong `artifacts/` chỉ là bản hiển thị để review.

| Tài liệu                           | Nội dung                                                                |
| ---------------------------------- | ----------------------------------------------------------------------- |
| [architecture.md](architecture.md) | Kiến trúc source, preview, mock, đóng gói khi có yêu cầu                |
| [conventions.md](conventions.md)   | Quy ước đặt tên, cấu trúc file, TypeScript, Base UI, a11y, theming      |
| [workflow.md](workflow.md)         | Quy trình vibe coding: spec -> plan -> code -> verify -> PR             |
| [agent-setup.md](agent-setup.md)   | Cấu trúc `.agents/` + `.cursor/`, skills, hooks, MCP                    |
| [catalog.md](catalog.md)           | Danh sách component/block/template và trạng thái                        |
| [adr/](adr/)                       | Các quyết định kiến trúc (Architecture Decision Record)                 |
| [specs/](specs/)                   | Đặc tả component/block/template                                         |
| [plans/](plans/)                   | Kế hoạch triển khai theo phase/tính năng                                |
| [artifacts/](artifacts/)           | Cursor Canvas (`*.canvas.tsx`) để review spec/plan trong Cursor desktop |
| [how-to/](../.howto/README.md)        | Hướng dẫn từng bước cho người (agent không dùng làm nguồn chỉ dẫn)      |

## Lộ trình

| Phase | Nội dung                                                | Plan                                                   |
| ----- | ------------------------------------------------------- | ------------------------------------------------------ |
| 1     | Bộ khung agent: AGENTS.md, `.agents/`, `.cursor/`, docs | [phase-1-agent-setup.md](plans/phase-1-agent-setup.md) |
| 2     | Khởi tạo project bằng npx (Vite + TS + shadcn Base UI)  | [phase-2-init.md](plans/phase-2-init.md)               |
| 3     | GitHub Actions, branch rules, PR flow                   | [phase-3-ci.md](plans/phase-3-ci.md)                   |
| 4     | Playwright: test + screenshot + video làm evidence      | [phase-4-playwright.md](plans/phase-4-playwright.md)   |
