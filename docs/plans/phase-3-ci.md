# Plan Phase 3: GitHub Actions, branch rules, PR flow

- Trạng thái: In progress (đã có workflow + template; chờ bật branch protection và PR thử)
- Branch: `chore/ci`

## Tiến độ

- [x] 1. `ci.yml`: install, typecheck, lint, unit test, test hook + frontmatter skill, build (job `ci`); commitlint cho commit và tiêu đề PR (job `commitlint`).
- [x] 2. `e2e.yml`: Playwright Chromium, upload `playwright-report` (luôn) và `test-results` (khi fail).
- [x] 3. `commitlint.config.js` + devDependency `@commitlint/cli`, `@commitlint/config-conventional`.
- [x] 4. `.github/pull_request_template.md`, `.github/ISSUE_TEMPLATE/` (component, block, template).
- [ ] 5. Bật branch protection cho `main` trên GitHub (người làm).
- [ ] 6. Mở PR thử, xác nhận các check chạy và chặn merge khi thiếu.
- [ ] 7. (Tuỳ chọn) `pr-review.yml` với `openai/codex-action` (cần secret `OPENAI_API_KEY`); Bugbot bật trong dashboard Cursor, không cần workflow.

## Mục tiêu

Mọi branch được build và test tự động; chỉ merge vào `main` khi CI xanh và đã được review.

## Branch và commit

- `main`: protected, chỉ merge qua PR (squash).
- `feat/*`, `fix/*`, `chore/*`, `docs/*`.
- Commit theo Conventional Commits (kiểm tra bằng commitlint trong CI).

## Workflows (`.github/workflows/`)

| File            | Trigger                       | Job                                           |
| --------------- | ----------------------------- | --------------------------------------------- |
| `ci.yml`        | push mọi branch, pull_request | install, typecheck, lint, unit test, build    |
| `e2e.yml`       | pull_request vào `main`       | Playwright + upload screenshot/video artifact |
| `pr-review.yml` | pull_request (tuỳ chọn)       | AI review (Bugbot / `openai/codex-action`)    |

## Branch protection cho `main`

- Bắt buộc các check: `ci`, `commitlint`, `e2e`.
- Bắt buộc ít nhất 1 review, branch phải cập nhật với main.
- Cấm force push và xoá branch.

## File kèm theo

- `.github/pull_request_template.md` (tiếng Việt): mục tiêu, thay đổi, evidence, checklist DoD.
- `.github/ISSUE_TEMPLATE/` cho component/block/template mới.

## Kiểm chứng

- Mở PR thử: CI chạy, thiếu check thì không merge được.
