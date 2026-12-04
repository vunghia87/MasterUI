import { expect, test } from "@playwright/test"

test("preview app loads", async ({ page }) => {
  await page.goto("/")
  await expect(
    page.getByRole("heading", { name: "Project ready!" })
  ).toBeVisible()
})
