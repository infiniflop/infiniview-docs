// With pnpm start running, set PLAYWRIGHT_TEST_BASE_URL=http://localhost:3200.
const { test, expect } = require("@playwright/test");

test("On this page follows deep links, bottom anchors and scrolling back up", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/api#reviews");
  const current = page.getByRole("navigation", { name: "On this page" })
    .locator('[aria-current="location"]');
  await expect(current).toHaveAttribute("href", "#reviews");

  await page.locator('aside a[href="#billing"]').click();
  await expect(current).toHaveAttribute("href", "#billing");
  // Both links land at the same scroll position in this viewport.
  await page.locator('aside a[href="#suppressions"]').click();
  await expect(current).toHaveAttribute("href", "#suppressions");
  await page.locator("#errors").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await expect(current).toHaveAttribute("href", "#errors");
});

test("mobile contents announces expansion and collapse on selection", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 780 });
  await page.goto("/api");
  const toggle = page.getByRole("button", { name: /on this page/i });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page.locator('article a[href="#errors"]').click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(page).toHaveURL(/#errors$/);
});

test("missing docs identify the error in the tab and main landmark", async ({ page }) => {
  const response = await page.goto("/missing-page");
  expect(response.status()).toBe(404);
  await expect(page).toHaveTitle(/not found/i);
  await expect(page.getByRole("main").getByRole("heading", { name: "404" })).toBeVisible();
});
