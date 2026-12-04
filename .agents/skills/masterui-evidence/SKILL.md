---
name: masterui-evidence
description: Chạy Playwright trên app preview của MasterUI để tạo bằng chứng (screenshot, video, trace) và visual snapshot cho component/block/template, sau đó đính kèm vào PR. Dùng khi cần evidence, e2e test, screenshot, video, hoặc visual regression.
---

# Evidence bằng Playwright

## Chạy

```bash
npm run test:e2e                               # toàn bộ
npx playwright test tests/e2e/templates/kanban.spec.ts
npx playwright test --update-snapshots         # chỉ khi thay đổi UI có chủ đích
npx playwright show-report
```

Kết quả: `test-results/` (video `.webm`, ảnh `.png`, trace `.zip`), `playwright-report/`.

## Mẫu test

```ts
import { test, expect } from '@playwright/test';

test.describe('kanban', () => {
  test('move card between columns', async ({ page }) => {
    await page.goto('/templates/kanban/default');
    const card = page.getByTestId('kanban-card-1');
    await card.dragTo(page.getByTestId('kanban-column-done'));
    await expect(page.getByTestId('kanban-column-done')).toContainText(await card.innerText());
    await expect(page).toHaveScreenshot('kanban-after-move.png');
  });

  for (const variant of ['loading', 'empty', 'error']) {
    test(`state: ${variant}`, async ({ page }) => {
      await page.goto(`/templates/kanban/${variant}`);
      await expect(page.getByTestId(`preview-kanban-${variant}`)).toHaveScreenshot();
    });
  }
});
```

## Đính kèm evidence

- Local: báo đường dẫn ảnh/video trong `test-results/` cho người dùng và nhúng ảnh bằng `![](path)`.
- PR: CI upload artifact `playwright-report`; ghi link vào mục "Evidence" của PR.
- Nếu Playwright chưa được cài (trước Phase 4): dùng MCP Playwright hoặc browser của Cursor để chụp ảnh thủ công.
