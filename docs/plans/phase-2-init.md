# Plan Phase 2: Khởi tạo project bằng npx

- Trạng thái: Draft
- Branch: `chore/init-project`

## Mục tiêu

Khởi tạo project Vite + React + TypeScript + Tailwind v4 + shadcn (Base UI), có app preview để review component trên UI.

## Các bước

- [ ] 1. `npx shadcn@latest create` (hoặc `npm create vite@latest . -- --template react-ts` rồi `npx shadcn@latest init`), chọn Base UI.
- [ ] 2. Bật TypeScript strict, alias `@/*` -> `src/*`.
- [ ] 3. Thêm script vào `package.json`: `dev`, `build`, `typecheck`, `lint`, `test`, `test:e2e`, `test:agents` (`node --test .agents/hooks/ && node .agents/sync.mjs`).
- [ ] 4. Cài Vitest + Testing Library + ESLint + Prettier.
- [ ] 5. Dựng `src/preview/`: layout sidebar + `registry.ts` + route `/<type>/<name>`, chuyển theme light/dark.
- [ ] 6. `src/lib/fetcher.ts` + `mocks/`: chế độ mock/real, giả lập độ trễ và lỗi.
- [ ] 7. Làm mẫu: 1 component ext, 1 block, template `kanban`; mỗi mục có route preview.
- [ ] 8. Chạy `npx shadcn@latest mcp init --client cursor` để xác nhận MCP shadcn.
- [ ] 9. Cập nhật `docs/catalog.md`.

## Kiểm chứng

- `npm run dev` mở được app preview, thấy kanban với dữ liệu mock.
- `npm run typecheck && npm run lint && npm run test` đều xanh.
