# Plan Phase 4: Playwright làm evidence

- Trạng thái: Draft
- Branch: `chore/playwright`

## Mục tiêu

Mỗi PR có bằng chứng trực quan (screenshot + video) cho các item thay đổi, và visual regression để bắt lỗi giao diện.

## Cấu hình

- `npm init playwright@latest` -> `playwright.config.ts`:
  - `webServer`: `npm run dev` (hoặc `npm run preview` ở CI).
  - `use`: `video: 'on'`, `screenshot: 'on'`, `trace: 'retain-on-failure'`.
  - Projects: chromium desktop 1280, mobile 375; light + dark.
- Thư mục: `tests/e2e/<type>/<name>.spec.ts`, snapshot ở `tests/e2e/__snapshots__/`.

## Quy ước

- Mỗi template: ít nhất 1 luồng chính + `toHaveScreenshot()` cho từng trạng thái.
- Evidence local lưu ở `test-results/` (gitignore); CI upload artifact `playwright-report`.
- Workflow comment vào PR: link artifact + ảnh tóm tắt.

## Kiểm chứng

- `npm run test:e2e` tạo video và ảnh trong `test-results/`.
- Đổi màu một token, visual test phải fail.
