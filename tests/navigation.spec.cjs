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
  const contents = page.locator("article details");
  await expect(contents).toHaveJSProperty("open", false);
  await contents.locator("summary").press("Enter");
  await expect(contents).toHaveJSProperty("open", true);
  await contents.locator('a[href="#errors"]').press("Enter");
  await expect(contents).toHaveJSProperty("open", false);
  await expect(page).toHaveURL(/#errors$/);
});

test("missing docs identify the error in the tab and main landmark", async ({ page }) => {
  const response = await page.goto("/missing-page");
  expect(response.status()).toBe(404);
  await expect(page).toHaveTitle(/not found/i);
  await expect(page.getByRole("main").getByRole("heading", { name: "404" })).toBeVisible();
});

test("renamed guides and their Markdown mirrors redirect permanently", async ({ request }) => {
  for (const [from, to] of Object.entries({
    surfaces: "workspace", scanners: "coverage", trust: "comparison",
    faq: "troubleshooting", glossary: "workspace",
  })) {
    for (const suffix of ["", ".md"]) {
      const response = await request.get("/" + from + suffix, { maxRedirects: 0 });
      expect(response.status()).toBe(308);
      expect(new URL(response.headers().location, response.url()).pathname).toBe("/" + to + suffix);
    }
  }
});

for (const width of [390, 1440]) {
  test(`all guides and section links fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const paths = await page.locator(".docs-nav-link").evaluateAll(links => links.map(a => a.pathname));
    expect(paths.length).toBeGreaterThanOrEqual(18);
    const headings = new Map();
    const links = [];
    for (const path of paths) {
      const response = await page.goto(path);
      expect(response.status(), path).toBe(200);
      const state = await page.evaluate(async () => {
        await document.fonts.ready;
        const anchors = Array.from(document.querySelectorAll("article a, .toc-link"))
          .filter(a => a.origin === location.origin && !a.pathname.endsWith(".md") && !a.pathname.endsWith(".txt"))
          .map(a => [a.pathname, a.hash.slice(1)]);
        return {
          overflow: document.documentElement.scrollWidth - innerWidth,
          headings: Array.from(document.querySelectorAll("article h2"), h => h.id),
          anchors,
        };
      });
      expect(state.overflow, path).toBe(0);
      expect(state.headings.length, path).toBeGreaterThan(0);
      expect(new Set(state.headings).size, path).toBe(state.headings.length);
      headings.set(path, state.headings);
      links.push(...state.anchors);
    }
    for (const [target, hash] of links) {
      expect(headings.has(target), target).toBeTruthy();
      if (hash) expect(headings.get(target), target).toContain(hash);
    }
  });
}
