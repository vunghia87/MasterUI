# Hướng dẫn vibe coding MasterUI (dành cho người)

> Thư mục này chỉ để **người** đọc và làm theo. Agent không dùng nó làm nguồn chỉ dẫn; nguồn chuẩn cho agent là `../AGENTS.md`, `.agents/skills/` và các file khác trong `docs/`. Khi quy trình thay đổi, sửa nguồn chuẩn trước rồi mới cập nhật hướng dẫn ở đây.

## Bức tranh tổng thể

Mỗi component, block hoặc template đi qua 6 chặng. Người giữ 3 cổng duyệt (spec, plan, PR); phần còn lại giao hẳn cho agent.

```mermaid
flowchart TD
  Req["Người mô tả yêu cầu"] --> Brain["Agent brainstorm, hỏi từng câu"]
  Brain --> Spec["Agent viết spec"]
  Spec --> G1{"Cổng 1: người duyệt spec"}
  G1 -->|"Sửa"| Spec
  G1 -->|"Approved"| Plan["Agent viết plan + canvas"]
  Plan --> G2{"Cổng 2: người duyệt plan, chọn cách thực thi"}
  G2 -->|"Sửa"| Plan
  G2 -->|"Approved"| Build["Agent: branch, mock, UI, preview, test, commit"]
  Build --> Verify["Agent: typecheck, lint, unit, e2e, evidence"]
  Verify --> Self["Agent: tự review + tóm tắt PR + mở PR"]
  Self --> CI["GitHub Actions"]
  CI -->|"Đỏ"| Build
  CI -->|"Xanh"| G3{"Cổng 3: người review, nghiệm thu"}
  G3 -->|"Cần sửa"| Build
  G3 -->|"Đạt"| Merge["Người merge (squash)"]
```

## Các bước và vai trò

| #   | Bước                            | Ai chủ trì                     | Skill chính                                                                                                                      | Skill do ai chọn                                      | Cần input người?                                     | Hướng dẫn                                                                                                  |
| --- | ------------------------------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 0   | Chuẩn bị máy (một lần)          | Người                          | -                                                                                                                                | -                                                     | Có, người tự làm                                     | [00-setup.md](00-setup.md)                                                                                 |
| 1   | Brainstorm                      | Agent hỏi, người trả lời       | `brainstorming`                                                                                                                  | Agent tự chọn                                         | **Có**: trả lời câu hỏi, chọn hướng tiếp cận         | [01-brainstorm-spec-plan.md](01-brainstorm-spec-plan.md)                                                   |
| 2   | Spec                            | Agent viết                     | `brainstorming`                                                                                                                  | Agent tự chọn                                         | **Có**: sửa file, duyệt (Cổng 1)                     | [01-brainstorm-spec-plan.md](01-brainstorm-spec-plan.md)                                                   |
| 3   | Plan + canvas                   | Agent viết                     | `writing-plans`, `base-plan-artifact`                                                                                            | Agent tự chọn                                         | **Có**: sửa file, duyệt, chọn cách thực thi (Cổng 2) | [01-brainstorm-spec-plan.md](01-brainstorm-spec-plan.md)                                                   |
| 4   | Code: branch, mock, UI, preview | Agent                          | `subagent-driven-development` hoặc `executing-plans`, `masterui-new-*`, `masterui-mock-api`, `test-driven-development`, `shadcn` | Người chọn cách thực thi, agent chọn phần còn lại     | Không (trừ khi agent dừng hỏi)                       | [02-giao-viec-agent.md](02-giao-viec-agent.md)                                                             |
| 5   | Unit test + e2e                 | Agent                          | `test-driven-development`, `base-evidence`                                                                                       | Agent tự chọn                                         | Không                                                | [03-test.md](03-test.md)                                                                                   |
| 6   | Tự review + tóm tắt PR + mở PR  | Agent                          | `base-pr-review`, `base-summary-pr`, `base-pr-flow`, `finishing-a-development-branch`                                            | Agent tự chọn; `base-summary-pr` người có thể gọi tên | **Có**: chọn "tạo PR" ở menu kết thúc                | [04-review-pr.md](04-review-pr.md)                                                                         |
| 7   | CI                              | GitHub Actions + agent sửa lỗi | `base-pr-flow`                                                                                                                   | Agent tự chọn                                         | Không                                                | [05-ci-merge.md](05-ci-merge.md)                                                                           |
| 8   | Review, nghiệm thu, merge       | Người                          | `receiving-code-review` (agent dùng khi sửa theo góp ý)                                                                          | -                                                     | **Có**: review, nghiệm thu, bấm merge (Cổng 3)       | [04-review-pr.md](04-review-pr.md), [05-ci-merge.md](05-ci-merge.md), [06-nghiem-thu.md](06-nghiem-thu.md) |

Đánh giá bộ skill hiện tại có đủ cho flow này không: [07-danh-gia-skill.md](07-danh-gia-skill.md).

## Bước nào cần người, bước nào giao hẳn cho agent

**Cần người** (agent sẽ dừng và chờ):

1. Trả lời câu hỏi brainstorm và chọn hướng tiếp cận.
2. Duyệt spec (Cổng 1).
3. Duyệt plan và chọn cách thực thi: Subagent-driven hay Native (Cổng 2).
4. Chọn cách kết thúc branch: "Push and create a Pull Request".
5. Review PR, nghiệm thu theo tiêu chí chấp nhận, bấm merge (Cổng 3).
6. Bất cứ lúc nào agent hỏi vì gặp thao tác phá huỷ, liên quan bảo mật, hoặc đụng ra ngoài branch (push nhánh dùng chung, merge, publish).

**Giao hẳn cho agent** (không cần nhắn gì thêm sau khi duyệt plan): tạo branch, thêm component shadcn, mock JSON, viết test trước, code UI, route preview, commit, typecheck/lint/test/e2e, chụp evidence, tự review, sửa lỗi CI, cập nhật checklist và trạng thái trong spec/plan/catalog.

## Skill: agent tự chọn hay người chọn

- **Agent tự chọn**: mỗi skill có mô tả "dùng khi nào". Agent đọc yêu cầu và tự kích hoạt skill phù hợp. Bạn không cần nhớ tên skill.
- **Người chọn**: muốn chắc chắn thì gọi tên trong prompt, ví dụ "dùng skill `base-summary-pr`". Có hai skill **chỉ chạy khi gọi tên**: `masterui-package-static` (đóng gói tĩnh) và các lựa chọn bạn đưa ra ở cổng duyệt (cách thực thi plan, cách kết thúc branch).
- Thấy agent chọn sai skill (ví dụ lưu spec vào `docs/superpowers/`) thì nhắc lại đường dẫn đúng; quy ước nằm trong `../AGENTS.md`.

## Ai chạy lệnh bash

| Loại lệnh                                                              | Ai chạy                    | Ghi chú                                                                   |
| ---------------------------------------------------------------------- | -------------------------- | ------------------------------------------------------------------------- |
| Cài đặt máy lần đầu (`gh auth login`, cài `gh`, bật MCP)               | Người                      | Cần đăng nhập/tương tác, agent không làm thay được                        |
| `npm install`, `npx skills install`, `npx playwright install chromium` | Agent hoặc người           | Agent tự chạy khi thiếu                                                   |
| `git switch -c`, `git commit`, `git push` lên branch tính năng         | Agent                      | Hook `guard-shell` chặn push lên `main` và hỏi lại khi force push         |
| `npm run typecheck/lint/test/test:e2e`, `npm run build`                | Agent                      | Hook `check-on-stop` tự chạy typecheck + lint mỗi khi agent kết thúc lượt |
| `npm run dev` để xem preview                                           | Người (hoặc nhờ agent bật) | Mở `http://localhost:5173`                                                |
| `gh pr create`, `gh pr checks --watch`                                 | Agent                      | Cần `gh` đã đăng nhập                                                     |
| Merge PR, cấu hình branch protection, bật Bugbot                       | Người                      | Làm trên GitHub / dashboard Cursor                                        |

## Tra nhanh câu lệnh giao việc

| Muốn                        | Nhắn cho agent                                                       |
| --------------------------- | -------------------------------------------------------------------- |
| Bắt đầu một item mới        | "Tôi muốn tạo template kanban. Brainstorm với tôi để ra spec."       |
| Duyệt spec                  | "Spec ổn, tôi đã đổi trạng thái sang Approved. Viết plan và canvas." |
| Duyệt plan, giao việc       | "Plan ổn. Thực thi theo Subagent-driven."                            |
| Xem tóm tắt PR              | "Chạy `base-summary-pr` cho branch hiện tại."                        |
| Sửa theo review             | "Sửa theo các comment trên PR, push lại và báo kết quả."             |
| Kiểm tra CI                 | "Theo dõi CI của PR, đỏ thì đọc log và sửa."                         |
| Đóng gói tĩnh (chỉ khi cần) | "Dùng skill `masterui-package-static` đóng gói kanban."              |
