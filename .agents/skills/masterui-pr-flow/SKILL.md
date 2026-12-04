---
name: masterui-pr-flow
description: Quy trình git cho MasterUI từ tạo branch, commit Conventional Commits, push, mở Pull Request mô tả tiếng Việt, theo dõi GitHub Actions đến khi đủ điều kiện merge main. Dùng khi người dùng yêu cầu tạo branch, commit, mở PR, hoặc kiểm tra CI.
---

# PR flow

## Checklist

```
- [ ] 1. git switch main && git pull
- [ ] 2. git switch -c <feat|fix|chore|docs>/<scope>-<desc>
- [ ] 3. Làm việc, commit nhỏ theo Conventional Commits
- [ ] 4. Verify: npm run typecheck && npm run lint && npm run test (+ test:e2e nếu đổi UI)
- [ ] 5. Self-review: skill masterui-pr-review
- [ ] 6. git push -u origin HEAD
- [ ] 7. Mở PR bằng gh pr create (body tiếng Việt theo template bên dưới)
- [ ] 8. Theo dõi CI: gh pr checks --watch; nếu fail thì đọc log, sửa, push lại
- [ ] 9. Chỉ merge khi CI xanh + có review (squash merge)
```

## Commit

```
feat(kanban): add keyboard drag and drop
fix(mailbox): keep selection after folder change
docs(spec): add code-editor spec
```

## Body PR

```markdown
## Mục tiêu
<1-2 câu, link spec/plan>

## Thay đổi chính
- ...

## Evidence
- Screenshot / video: <link artifact Playwright hoặc ảnh>

## Checklist
- [ ] typecheck / lint / test xanh
- [ ] Có preview đủ trạng thái
- [ ] Cập nhật docs/catalog.md
```

## Lưu ý

- Không bao giờ push thẳng `main` hoặc `--force` lên branch dùng chung (hook `guard-shell` sẽ chặn).
- Nếu chưa có `gh` CLI: dùng GitHub MCP hoặc hướng dẫn người dùng cài `winget install GitHub.cli`.
