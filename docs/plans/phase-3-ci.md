# Plan Phase 3: GitHub Actions, branch rules, PR flow

- Trạng thái: Draft
- Branch: `chore/ci`

## Mục tiêu

Mọi branch được build và test tự động; chỉ merge vào `main` khi CI xanh và đã được review.

## Branch và commit

- `main`: protected, chỉ merge qua PR (squash).
- `feat/*`, `fix/*`, `chore/*`, `docs/*`.
- Commit theo Conventional Commits (kiểm tra bằng commitlint trong CI).

## Workflows (`.github/workflows/`)

| File | Trigger | Job |
|------|---------|-----|
| `ci.yml` | push mọi branch, pull_request | install, typecheck, lint, unit test, build |
| `e2e.yml` | pull_request vào `main` | Playwright + upload screenshot/video artifact |
| `pr-review.yml` | pull_request (tuỳ chọn) | AI review (Bugbot / `openai/codex-action`) |

## Branch protection cho `main`

- Bắt buộc các check: `ci`, `e2e`.
- Bắt buộc ít nhất 1 review, branch phải cập nhật với main.
- Cấm force push và xoá branch.

## File kèm theo

- `.github/pull_request_template.md` (tiếng Việt): mục tiêu, thay đổi, evidence, checklist DoD.
- `.github/ISSUE_TEMPLATE/` cho component/block/template mới.

## Kiểm chứng

- Mở PR thử: CI chạy, thiếu check thì không merge được.
