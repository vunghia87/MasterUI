# Bước 7 và merge: CI/CD GitHub Actions

## Hiện trạng

Repo **chưa có** `.github/workflows/` và PR template; [Phase 3](../plans/phase-3-ci.md) đang ở trạng thái Draft. Cho tới khi Phase 3 xong:

- Cổng chất lượng là **verify local** do agent chạy và dán kết quả vào PR (xem [03-test.md](03-test.md)).
- Người review tự kiểm tra kết quả verify trong mục Evidence của PR trước khi merge.

Làm Phase 3 theo đúng quy trình như mọi tính năng: "Thực thi plan docs/plans/phase-3-ci.md" (cần duyệt plan trước).

## Khi đã có CI (sau Phase 3)

| Workflow                   | Chạy khi                        | Việc                                                        |
| -------------------------- | ------------------------------- | ----------------------------------------------------------- |
| `ci.yml`                   | Push mọi branch, mở/cập nhật PR | install, typecheck, lint, unit test, build                  |
| `e2e.yml`                  | PR vào `main`                   | Playwright + upload `playwright-report` (screenshot, video) |
| `pr-review.yml` (tuỳ chọn) | PR                              | AI review (Bugbot hoặc Codex)                               |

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
