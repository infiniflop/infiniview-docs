const { test, expect } = require("@playwright/test");

// Run against a production server with pnpm dlx @playwright/test test tests/contrast.spec.cjs
async function checkContrast(locator) {
  const { text, ratio } = await locator.evaluate((element) => {
    const ctx = document.createElement("canvas").getContext("2d");
    function luminance(color) {
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b] = Array.from(ctx.getImageData(0, 0, 1, 1).data, (value) => {
        const c = value / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }

    let background = element;
    while (getComputedStyle(background).backgroundColor === "rgba(0, 0, 0, 0)") {
      background = background.parentElement;
    }
    const fg = luminance(getComputedStyle(element).color);
    const bg = luminance(getComputedStyle(background).backgroundColor);
    return { text: element.textContent, ratio: (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05) };
  });
  expect.soft(ratio, text).toBeGreaterThanOrEqual(4.5);
}

for (const colorScheme of ["light", "dark"]) {
  test(`pager and article text contrast in ${colorScheme} mode`, async ({ page, baseURL }) => {
    await page.emulateMedia({ colorScheme });
    const origin = baseURL ?? "http://127.0.0.1:3200";
    await page.goto(new URL("/workflow", origin).href);
    await page.addStyleTag({ content: "* { transition: none !important }" });
    for (const name of [/^Previous /i, /^Next /i]) {
      const link = page.getByRole("link", { name });
      const labels = link.locator("span");
      await checkContrast(labels.first());
      await link.hover();
      await checkContrast(labels.first());
      await checkContrast(labels.last());
    }
    await checkContrast(page.getByRole("heading", { name: "Share context between checks", exact: true }));
    await checkContrast(page.locator("article pre, article code").first());
    await page.goto(new URL("/quickstart", origin).href);
    await checkContrast(page.getByText("Completed", { exact: true }));
  });
}
