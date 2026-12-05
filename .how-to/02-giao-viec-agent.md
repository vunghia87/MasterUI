# Bước 4: Giao việc cho agent thực hiện

Sau Cổng 2, agent **tự chạy liên tục** từ đầu đến cuối plan, không hỏi "có làm tiếp không". Bạn chỉ cần theo dõi.

|             |                                                                               |
| ----------- | ----------------------------------------------------------------------------- |
| Ai chủ trì  | Agent                                                                         |
| Input người | Không, trừ khi agent dừng hỏi                                                 |
| Đầu ra      | Branch `feat/<scope>-<desc>` với các commit nhỏ, code + preview + mock + test |

> Điều kiện trước: app preview (`src/preview/registry.ts`), `src/lib/fetcher.ts` và `mocks/` phải có sẵn (bước 5-6 của [Phase 2](../docs/plans/phase-2-init.md)). Nếu chưa có, hãy làm xong Phase 2 trước, nếu không item đầu tiên sẽ phải tự dựng phần nền này.

## Câu lệnh giao việc

```
Thực thi plan docs/plans/2026-12-04-kanban.md theo cách Native.
Spec: docs/specs/templates/kanban.md.
```

Nếu muốn làm trong một worktree riêng (để vẫn dùng được thư mục chính cho việc khác), thêm: "Làm trong git worktree riêng."

## Agent làm những gì, theo thứ tự

| #   | Việc                                                                     | Skill (agent tự chọn)                                                                                                                                      | Lệnh agent chạy                                                  |
| --- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 1   | Đọc spec + plan, rà xung đột giữa hai bên                                | `subagent-driven-development` hoặc `executing-plans`                                                                                                       | -                                                                |
| 2   | Tạo branch từ `main` (hoặc worktree)                                     | `base-pr-flow`, `using-git-worktrees`                                                                                                                      | `git switch main && git pull`, `git switch -c feat/kanban-board` |
| 3   | Commit spec + plan làm commit đầu                                        | `base-pr-flow`                                                                                                                                             | `git commit -m "docs(spec): add kanban spec and plan"`           |
| 4   | Thêm primitive shadcn cần dùng                                           | `shadcn`                                                                                                                                                   | `npx shadcn@latest add <item>`                                   |
| 5   | Tạo mock JSON                                                            | `masterui-mock-api`                                                                                                                                        | -                                                                |
| 6   | Viết test trước, chạy cho fail                                           | `test-driven-development`                                                                                                                                  | `npm run test -- <file>`                                         |
| 7   | Code UI: types -> hooks -> components -> entry                           | `masterui-new-component` / `masterui-new-block` / `masterui-new-template`, `vercel-react-best-practices`, `vercel-composition-patterns`, `frontend-design` | -                                                                |
| 8   | Chạy test cho xanh, commit                                               | `test-driven-development`                                                                                                                                  | `npm run test`, `git commit -m "feat(kanban): ..."`              |
| 9   | Route preview đủ trạng thái default / loading / empty / error / disabled | `masterui-new-*`                                                                                                                                           | -                                                                |
| 10  | Tick checkbox trong plan, cập nhật catalog `wip`                         | -                                                                                                                                                          | -                                                                |
| 11  | Lặp lại 6-10 cho từng task                                               | -                                                                                                                                                          | -                                                                |
| 12  | Gặp lỗi khó hiểu thì truy nguyên nhân trước khi sửa                      | `systematic-debugging`                                                                                                                                     | -                                                                |

Với **Subagent-driven**: bước 6-10 do một subagent mới làm cho mỗi task, sau đó một subagent reviewer kiểm tra (đúng spec + chất lượng code) trước khi chuyển task. Cuối cùng có một lượt review toàn branch.

## Khi nào agent dừng lại hỏi bạn

Chỉ 4 trường hợp:

1. Thao tác không đảo ngược được hoặc phá huỷ dữ liệu.
2. Thao tác liên quan bảo mật (secret, token, quyền).
3. Tác động ra ngoài branch: push lên nhánh dùng chung, merge, publish.
4. Plan sai đến mức không có hướng đi nào hợp lý.

Những mâu thuẫn nhỏ khác agent tự quyết và ghi lại thành "Ruling" trong sổ theo dõi hoặc báo cáo cuối. Bạn đọc lại ở bước review.

## Theo dõi tiến độ trong lúc agent làm

| Muốn biết                  | Xem ở đâu                                                                                                                                |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Task nào xong              | Checkbox trong file plan                                                                                                                 |
| Commit đã có               | `git log --oneline main..HEAD`                                                                                                           |
| Quyết định agent tự đưa ra | `.superpowers/sdd/<plan>/progress.md` (Subagent-driven) hoặc báo cáo cuối của agent                                                      |
| Giao diện hiện tại         | `npm run dev` rồi mở `http://localhost:5173/<type>/<name>`, từng trạng thái ở `/<type>/<name>/<state>` (ví dụ `/templates/kanban/empty`) |

Thấy sai hướng giữa chừng: nhắn ngay, ví dụ "Dừng lại. Thẻ phải hiện avatar người được giao, cập nhật spec mục 4 và plan rồi làm tiếp."

## Làm song song nhiều item

- Mỗi item một chat và một worktree/branch riêng. Không cho hai agent sửa cùng một branch.
- Trong một plan, chỉ các task thật sự độc lập mới chạy song song (skill `dispatching-parallel-agents`); agent tự quyết, bạn không cần chọn.

## Kết thúc bước 4

Agent báo: tất cả task xong, test xanh, danh sách commit, các quyết định đã tự đưa ra. Chuyển sang [03-test.md](03-test.md) (agent thường làm liền mạch, bạn không cần nhắn).
