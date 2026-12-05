# Bước 7 và merge: CI/CD GitHub Actions

## Hiện trạng

Đã có `../.github/workflows` (`ci.yml`, `e2e.yml`), PR template và issue template ([Phase 3](../plans/phase-3-ci.md)). Còn hai việc người phải làm: bật branch protection cho `main` (xem [00-setup.md](00-setup.md)) và mở một PR thử để xác nhận các check chặn được merge. Cho tới khi bật branch protection, GitHub vẫn cho merge khi CI đỏ, nên người review phải tự nhìn kết quả check trước khi bấm merge.

## Các workflow

| Workflow (job)          | Chạy khi                        | Việc                                                                                                         |
| ----------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `ci.yml` (`ci`)         | Push mọi branch, mở/cập nhật PR | `npm ci`, typecheck, lint, unit test, test hook + frontmatter skill, build                                   |
| `ci.yml` (`commitlint`) | Mở/cập nhật PR                  | Kiểm tra Conventional Commits cho từng commit và tiêu đề PR (tiêu đề PR thành commit trên `main` khi squash) |
| `e2e.yml` (`e2e`)       | PR vào `main`                   | Playwright Chromium; luôn upload `playwright-report`, upload `test-results` (ảnh, video, trace) khi fail     |
| Bugbot (tuỳ chọn)       | PR                              | Bật trong dashboard Cursor, không cần workflow                                                               |

Sửa tiêu đề PR sau khi mở sẽ **không** chạy lại `commitlint`; push thêm một commit hoặc re-run job để kiểm tra lại.

### Ai làm gì

| Việc                            | Ai               | Lệnh / thao tác                                                                            |
| ------------------------------- | ---------------- | ------------------------------------------------------------------------------------------ |
| Theo dõi CI sau khi mở PR       | Agent            | `gh pr checks --watch`                                                                     |
| CI đỏ: đọc log, sửa, push lại   | Agent            | `gh run view --log-failed`, sửa, commit, `git push`                                        |
| Muốn biết vì sao một check fail | Người nhắn agent | "Check e2e của PR #12 fail, điều tra nguyên nhân." (agent dùng subagent `ci-investigator`) |
| Xem evidence e2e trên CI        | Người            | Tab **Checks** của PR > workflow e2e > tải artifact `playwright-report`                    |
| Approve PR                      | Người            | Nút **Review changes > Approve**                                                           |
| Merge                           | **Người**        | Nút **Squash and merge**                                                                   |

Agent **không tự merge** khi bạn chưa yêu cầu rõ, và hook `guard-shell` chặn mọi lệnh push lên `main`.

## Trình tự merge

```mermaid
sequenceDiagram
  participant N as Người
  participant A as Agent
  participant G as GitHub
  A->>G: Push, mở PR
  G->>G: Chạy CI
  G-->>A: Kết quả check
  A->>G: Sửa đến khi xanh
  N->>G: Review, comment
  A->>G: Sửa theo góp ý
  N->>G: Approve
  A->>G: Commit cuối: catalog = done
  G->>G: CI chạy lại
  N->>G: Squash and merge
  N->>A: Báo đã merge
  A->>A: Xoá branch local, dọn worktree
```

1. Khi bạn đã approve, nhắn: "Đã approve. Cập nhật catalog sang done, push, chờ CI xanh."
2. Agent đẩy commit `docs(catalog): mark kanban as done`, chờ CI xanh, báo bạn.
3. Bạn bấm **Squash and merge** (tiêu đề squash giữ dạng Conventional Commits, ví dụ `feat(kanban): add kanban template`), tick xoá branch trên remote.
4. Nhắn agent: "Đã merge PR #12, dọn branch." Agent chạy `git switch main && git pull`, xoá branch local, gỡ worktree nếu có.

## Sau merge

- `main` có đủ: code, test, snapshot, spec (`Implemented`), plan (`Done`), canvas, catalog (`done`).
- Đóng gói tĩnh để nhúng Blade **chỉ làm khi cần**, bằng yêu cầu riêng: "Dùng skill `masterui-package-static` đóng gói kanban."
