---
name: base-evidence
description: Dùng chung cho mọi dự án web - chạy Playwright để tạo bằng chứng (screenshot, video, trace) và visual snapshot cho thay đổi UI, rồi đính kèm vào câu trả lời hoặc PR. Dùng khi cần evidence, e2e test, screenshot, video, hoặc visual regression.
---

# Evidence bằng Playwright (dùng chung)

## Cấu hình theo dự án

Đọc mục **"Cấu hình skill base-\*"** trong `AGENTS.md`. Khoá dùng ở đây:

| Khoá | Mặc định |
|------|----------|
| `e2e` | `npx playwright test` |
| `e2e-dir` | `testDir` trong `playwright.config.*`, thường là `tests/` |
| `preview-routes` | không có; nếu dự án có app preview thì ghi quy ước route ở đây |

## Chạy

```bash
<e2e>                                          # toàn bộ
npx playwright test <e2e-dir>/<file>.spec.ts   # một file
npx playwright test --update-snapshots         # chỉ khi thay đổi UI có chủ đích
npx playwright show-report
```

Kết quả: `test-results/` (video `.webm`, ảnh `.png`, trace `.zip`) và `playwright-report/`. Nên đặt trong config: `trace: "retain-on-failure"`, `screenshot: "only-on-failure"`, `video: "retain-on-failure"`, và `webServer` để tự bật dev server.

Chưa cài Playwright: `npm i -D @playwright/test && npx playwright install chromium`. Không cài được thì dùng browser MCP (Cursor browser, Playwright MCP) để chụp thủ công.

## Mẫu test

Mỗi trạng thái UI quan trọng có một test và một snapshot:

```ts
import { expect, test } from "@playwright/test"

test.describe("feature-name", () => {
  test("main interaction", async ({ page }) => {
    await page.goto("/<route>")
    await page.getByRole("button", { name: "Save" }).click()
    await expect(page.getByRole("status")).toHaveText("Saved")
    await expect(page).toHaveScreenshot("feature-after-save.png")
  })

  for (const state of ["loading", "empty", "error"]) {
    test(`state: ${state}`, async ({ page }) => {
      await page.goto(`/<route>?state=${state}`)
      await expect(page.getByTestId(`feature-${state}`)).toHaveScreenshot()
    })
  }
})
```

- Ưu tiên locator theo vai trò (`getByRole`, `getByLabel`); `getByTestId` cho vùng không có vai trò rõ.
- Snapshot chỉ cập nhật khi thay đổi giao diện có chủ đích, và nói rõ trong PR.

## Đính kèm evidence

- Local: báo đường dẫn ảnh/video trong `test-results/` và nhúng ảnh bằng `![mô tả](đường-dẫn-tuyệt-đối)`.
- PR: CI upload artifact `playwright-report`; ghi link vào mục "Evidence" của PR (skill `base-pr-flow`).
