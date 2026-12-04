---
name: base-pr-flow
description: Quy trình git dùng chung cho mọi dự án - tạo branch, commit Conventional Commits, verify, tự review, push, mở Pull Request, theo dõi CI đến khi đủ điều kiện merge. Dùng khi người dùng yêu cầu tạo branch, commit, push, mở PR, hoặc kiểm tra CI.
---

# PR flow (dùng chung)

## Cấu hình theo dự án

Đọc mục **"Cấu hình skill base-\*"** trong `AGENTS.md` của dự án. Khoá nào không có thì dùng mặc định:

| Khoá | Mặc định |
|------|----------|
| `base-branch` | nhánh mặc định của remote (`git symbolic-ref refs/remotes/origin/HEAD`), thường là `main` |
| `branch-pattern` | `<feat\|fix\|chore\|docs\|refactor\|test>/<scope>-<desc>` |
| `commit` | Conventional Commits, tiếng Anh |
| `verify` | các script `typecheck`, `lint`, `test` có trong `package.json` (hoặc tương đương của stack) |
| `e2e` | script `test:e2e` nếu có |
| `pr-language` | ngôn ngữ tài liệu của dự án |

## Checklist

```
- [ ] 1. git switch <base-branch> && git pull
- [ ] 2. git switch -c <branch-pattern>
- [ ] 3. Làm việc, commit nhỏ theo Conventional Commits
- [ ] 4. Verify: chạy lệnh `verify` (+ `e2e` nếu đổi UI hoặc luồng người dùng)
- [ ] 5. Self-review: skill base-pr-review
- [ ] 6. (Tuỳ chọn) Tóm tắt trực quan: skill `base-summary-pr` → HTML trong `pr-summary-dir` (`.internal/pr-summary/`), đính kèm link/file HTML vào mục Evidence
- [ ] 7. git push -u origin HEAD
- [ ] 8. Mở PR: gh pr create --base <base-branch> (body theo template bên dưới, viết bằng pr-language)
- [ ] 9. Theo dõi CI: gh pr checks --watch; fail thì đọc log (gh run view --log-failed), sửa, push lại
- [ ] 10. Chỉ merge khi CI xanh + có người review (ưu tiên squash merge)
```

## Commit

```
feat(kanban): add keyboard drag and drop
fix(auth): keep session after token refresh
docs(spec): add code-editor spec
chore(deps): bump vite to 8.0.1
```

- Một commit làm một việc; subject ở thể mệnh lệnh, không chấm cuối, tối đa ~72 ký tự.
- Body giải thích *vì sao* khi thay đổi không hiển nhiên.

## Body PR

Tiêu đề mục viết theo `pr-language`. Mẫu tiếng Việt:

```markdown
## Mục tiêu
<1-2 câu, link spec/plan/issue>

## Thay đổi chính
- ...

## Evidence
- Kết quả verify: <lệnh + kết quả>
- Screenshot / video / tóm tắt trực quan: <link hoặc ảnh>

## Checklist
- [ ] Verify xanh
- [ ] Đã tự review (base-pr-review)
- [ ] Cập nhật tài liệu liên quan
```

## Lưu ý

- Không push thẳng `base-branch`, không `git push --force` lên branch dùng chung. Branch cá nhân chưa ai dùng thì được `--force-with-lease`.
- Không commit secret, `.env`, file build.
- Chưa có `gh` CLI: dùng GitHub MCP nếu có, hoặc hướng dẫn cài (`winget install GitHub.cli`, `brew install gh`).
- Không tự merge khi người dùng chưa yêu cầu.
