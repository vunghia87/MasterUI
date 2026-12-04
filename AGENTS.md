# AGENTS.md - MasterUI

> Nguồn chỉ dẫn chuẩn cho mọi AI agent (Cursor, OpenAI Codex, Copilot, Gemini...).
> Lớp riêng cho Cursor nằm ở `.cursor/`, nhưng mọi nội dung gốc phải nằm ở file này, `.agents/` và `docs/`.

## 1. Mục tiêu dự án

MasterUI là kho **component mở rộng, block mở rộng và app-template đóng gói** (mailbox, kanban, code editor...) xây trên
[shadcn/ui](https://ui.shadcn.com/docs/installation) (bản Base UI) và tham khảo [shadcn.io blocks](https://www.shadcn.io/blocks).
Mục tiêu là cài được dễ dàng sang các dự án khác.

- Dev và review: chạy bằng **npx + TypeScript** (Vite dev server), xem trực tiếp trên app preview.
- Dữ liệu: **mock API** từ `mocks/*.json` thông qua `src/lib/fetcher.ts`, không phụ thuộc backend.
- Đóng gói tĩnh (JS/CSS + HTML thuần, nhúng vào Blade): **chỉ làm khi người dùng yêu cầu trực tiếp**, xem skill `masterui-package-static`.
- Phân phối: local trước, registry/npm sẽ quyết định sau.

## 2. Stack

| Lớp             | Lựa chọn                                                     |
| --------------- | ------------------------------------------------------------ |
| Ngôn ngữ        | TypeScript (strict)                                          |
| UI runtime      | React 19 + [Base UI](https://base-ui.com) (`@base-ui/react`) |
| Styling         | Tailwind CSS v4 + CSS variables theo token của shadcn        |
| Build/dev       | Vite (khởi tạo bằng `npx shadcn@latest`)                     |
| Package manager | npm / npx (không bắt buộc pnpm)                              |
| Test            | Vitest (unit) + Playwright (e2e, screenshot, video evidence) |
| CI              | GitHub Actions                                               |

## 3. Lệnh thường dùng

> Các lệnh này có hiệu lực sau Phase 2 (khởi tạo project). Trước đó repo chỉ chứa phần khung agent và tài liệu.

```bash
npm install            # cài dependency
npm run dev            # chạy app preview để review UI
npm run typecheck      # tsc --noEmit
npm run lint           # eslint
npm run test           # vitest
npm run test:e2e       # playwright
npm run build          # build app preview
npx shadcn@latest add <item>   # thêm component gốc của shadcn
npx skills install             # khôi phục skills ngoài từ skills-lock.json
node .agents/sync.mjs          # kiểm tra frontmatter của toàn bộ skills
```

## 4. Cấu trúc thư mục (mục tiêu)

```
src/
  components/ui/        # component gốc do shadcn sinh ra (hạn chế sửa)
  components/ext/       # component mở rộng của MasterUI
  blocks/<name>/        # block mở rộng (gồm nhiều component)
  templates/<name>/     # app-template đóng gói: mailbox, kanban, code-editor
  preview/              # app review: sidebar + route preview cho từng item
  lib/fetcher.ts        # lớp fetch, chuyển giữa mock và API thật
mocks/<domain>/*.json   # dữ liệu mock
tests/                  # e2e Playwright
docs/                   # spec, plan, ADR, quy ước (tiếng Việt)
.agents/skills/         # skills dùng chung (Cursor, Codex và `npx skills` đều đọc thư mục này)
.agents/hooks/          # script hook dùng chung
.cursor/                # rules, hooks.json, mcp.json riêng cho Cursor
.codex/config.toml      # MCP cho Codex
```

## 5. Quy tắc ngôn ngữ

- Tài liệu `.md` (spec, plan, ADR, skill, rule, PR description): **tiếng Việt**.
- Code, tên biến, tên file, tên branch, commit message: **tiếng Anh**.
- Comment trong code: tiếng Anh, chỉ viết khi cần giải thích ràng buộc mà code không tự thể hiện được.

## 6. Quy trình bắt buộc: Spec -> Plan -> Code -> PR

1. **Spec**: tạo `docs/specs/<type>/<name>.md` từ `docs/specs/_template.md`.
2. **Plan**: tạo `docs/plans/<yyyy-mm-dd>-<name>.md` từ `docs/plans/_template.md`, kèm artifact review (skill `base-plan-artifact`).
3. **Code**: theo skill `masterui-new-component`, `masterui-new-block` hoặc `masterui-new-template`; thêm route preview + mock.
4. **Verify**: typecheck, lint, test; chụp evidence bằng Playwright (skill `base-evidence`).
5. **PR**: theo skill `base-pr-flow`; tự review bằng skill `base-pr-review` trước khi yêu cầu người review. Muốn xem PR ảo dạng trực quan thì dùng skill `base-summary-pr`.

Chi tiết xem [docs/workflow.md](docs/workflow.md).

**Đường dẫn lưu tài liệu của các skill ngoài**: một số skill (ví dụ superpowers `brainstorming`, `writing-plans`) mặc định lưu vào `docs/superpowers/...`. Trong dự án này luôn lưu theo quy ước bên dưới, đồng thời viết bằng tiếng Việt:

| Skill gợi ý                                       | Dùng đường dẫn                                         |
| ------------------------------------------------- | ------------------------------------------------------ |
| `docs/superpowers/specs/<date>-<topic>-design.md` | `docs/specs/<components\|blocks\|templates>/<name>.md` |
| `docs/superpowers/plans/<date>-<feature>.md`      | `docs/plans/<yyyy-mm-dd>-<name>.md`                    |

Không sửa nội dung skill ngoài trong `.agents/skills/` (sẽ lệch hash trong `skills-lock.json`); muốn ghi đè hành vi thì ghi vào file này. Ngoại lệ duy nhất: `diagram-design/references/style-guide.md` (file cấu hình skin do skill thiết kế để chỉnh).

**Sơ đồ:**

- Sơ đồ nhúng trong file `.md` (spec, plan, ADR): dùng mermaid (skill `mermaid-diagrams`), GitHub render trực tiếp.
- Sơ đồ trình bày đẹp / để review: dùng skill `diagram-design`, lưu ở `docs/artifacts/diagrams/<name>.html`.
- `diagram-design` luôn dùng `Font source: system` (không gửi request mạng). Sau `npx skills update` phải kiểm tra lại dòng này trong `style-guide.md`.
- Không lưu profile brand vào `~/.diagram-design/`; mọi cấu hình skin nằm trong repo.

### Cấu hình skill base-*

Skill `base-*` dùng chung cho mọi dự án; giá trị riêng của MasterUI khai báo ở đây. Skill `masterui-*` là skill nội bộ, chỉ dùng cho dự án này.

| Khoá               | Giá trị                                                                                                         |
| ------------------ | --------------------------------------------------------------------------------------------------------------- |
| `base-branch`      | `main`                                                                                                          |
| `branch-pattern`   | `<feat\|fix\|chore\|docs>/<scope>-<desc>`                                                                       |
| `commit`           | Conventional Commits, tiếng Anh                                                                                 |
| `verify`           | `npm run typecheck && npm run lint && npm run test`                                                             |
| `e2e`              | `npm run test:e2e`                                                                                              |
| `e2e-dir`          | `tests/`                                                                                                        |
| `preview-routes`   | `/<type>/<name>`, từng trạng thái ở `/<type>/<name>/<state>` (xem [docs/architecture.md](docs/architecture.md)) |
| `pr-language`      | tiếng Việt                                                                                                      |
| `review-checklist` | [docs/review-checklist.md](docs/review-checklist.md)                                                            |
| `spec-dirs`        | `docs/specs`, `docs/plans`                                                                                      |
| `artifact-dir`     | `docs/artifacts`                                                                                                |
| `pr-summary-dir`   | `.internal/pr-summary/` (gitignore `.internal/*`, giữ `.internal/.gitkeep`)                                     |
| `diagram-skin`     | skin mặc định của `diagram-design` (đã chọn giữ nguyên), `Font source: system`                                  |

## 7. Definition of Done

- [ ] Có spec và plan được duyệt trong `docs/`.
- [ ] Code TypeScript strict, không dùng `any` khi chưa có lý do rõ ràng.
- [ ] Dùng primitive Base UI cho phần tương tác (dialog, popover, menu, select...), không dùng Radix.
- [ ] Có route preview với đủ các trạng thái: default, loading, empty, error, disabled.
- [ ] Đạt a11y cơ bản: dùng được bằng bàn phím, có focus ring, có label/aria.
- [ ] Hỗ trợ dark mode qua CSS variables.
- [ ] Unit test cho logic, e2e + screenshot cho UI.
- [ ] Cập nhật `docs/catalog.md`.

## 8. Ranh giới an toàn

- Không push thẳng `main`, không `git push --force` lên branch dùng chung (hook `guard-shell` sẽ chặn).
- Không commit secret, `.env`.
- Không sửa `src/components/ui/*` trừ khi spec yêu cầu; muốn mở rộng thì bọc lại trong `components/ext`.
- Không tự đóng gói build tĩnh khi chưa được yêu cầu.

## 9. Tài liệu tham chiếu

- [docs/README.md](docs/README.md) - mục lục tài liệu
- [docs/conventions.md](docs/conventions.md) - quy ước code
- [docs/architecture.md](docs/architecture.md) - kiến trúc
- [docs/agent-setup.md](docs/agent-setup.md) - cấu trúc `.agents/` và `.cursor/`, skills, MCP

`docs/how-to/` là hướng dẫn thao tác cho người. Agent không đọc thư mục này làm nguồn chỉ dẫn hay tham chiếu; chỉ mở khi được yêu cầu sửa chính nó.
