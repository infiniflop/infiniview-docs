const { test, expect } = require("@playwright/test");

const mobile = { width: 390, height: 780 };
const desktop = { width: 1440, height: 800 };

// macOS WebKit uses Option-Tab for full keyboard access to links and buttons.
function tab(page) {
  const webkit = page.context().browser().browserType().name() === "webkit";
  return page.keyboard.press(webkit && process.platform === "darwin" ? "Alt+Tab" : "Tab");
}

async function visit(page, viewport = desktop) {
  await page.setViewportSize(viewport);
  await page.goto("/");
  await expect(page.getByRole("button", { name: /Switch to .* mode/ })).toBeVisible();
}

test("Enter activates the tab-focused search result", async ({ page }) => {
  await visit(page);
  await page.keyboard.press("Control+k");
  await expect(page.getByPlaceholder("Search docs...")).toBeFocused();
  await tab(page);
  await tab(page);
  await expect(page.getByRole("button", { name: /^Quickstart/ })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/quickstart$/);
});

test("search keeps focus off the page and restores it on Escape", async ({ page }) => {
  await visit(page);
  const trigger = page.getByRole("button", { name: /Search docs/ });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const input = page.getByPlaceholder("Search docs...");
  await expect(input).toBeFocused();
  await input.fill("no matching page");
  await tab(page);
  await tab(page);
  await expect(page.locator("a:focus, header > div button:focus")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("IME confirmation does not navigate away from search", async ({ page }) => {
  await visit(page);
  await page.keyboard.press("Control+k");
  const input = page.getByPlaceholder("Search docs...");
  await input.fill("Quickstart");
  await input.dispatchEvent("keydown", { key: "Enter", isComposing: true });
  await expect(input).toBeFocused();
  await input.press("Enter");
  await expect(page).toHaveURL(/\/quickstart$/);
});

test("closed mobile navigation is outside the tab order", async ({ page }) => {
  await visit(page, mobile);
  await page.getByRole("button", { name: "Toggle navigation" }).focus();
  await tab(page);
  await expect(page.locator("main a").first()).toBeFocused();
});

test("Escape dismisses the drawer and restores keyboard focus", async ({ page }) => {
  await visit(page, mobile);
  const toggle = page.getByRole("button", { name: "Toggle navigation" });
  await toggle.press("Enter");
  await expect(page.getByPlaceholder("Filter docs")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("desktop resize releases the mobile scroll lock and filter", async ({ page }) => {
  await visit(page, mobile);
  await page.getByRole("button", { name: "Toggle navigation" }).click();
  await page.getByPlaceholder("Filter docs").fill("Quickstart");
  await page.setViewportSize(desktop);
  await expect.soft(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  await expect(page.locator(".docs-nav-link[href='/github']")).toBeVisible();
});

test("theme control stays in sync across the responsive breakpoint", async ({ page }) => {
  await visit(page);
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await page.setViewportSize(mobile);
  await page.getByRole("button", { name: /Switch to .* mode/ }).click();
  await expect(page.locator("html")).not.toHaveClass(/\blight\b/);
});

test("denied storage still honors the system color preference", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() { throw new DOMException("Storage blocked", "SecurityError"); },
    });
  });
  await visit(page);
  await expect(page.locator("html")).toHaveClass(/\blight\b/);
});

test("reduced motion disables smooth anchor scrolling and drawer transitions", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await visit(page, mobile);
  await expect.soft(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  await expect(page.locator("aside").first()).toHaveCSS("transition-duration", "0s");
});

for (const colorScheme of ["light", "dark"]) {
  test(`${colorScheme} navigation and actions have readable text contrast`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await visit(page);
    const ratios = await page.evaluate(() => {
      function luminance(rgb) {
        const [r, g, b] = rgb.match(/\d+/g).map((value) => {
          const c = Number(value) / 255;
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      }
      return [".docs-nav-link[data-active=true]", ".toc-link[style]", ".toc-link:not([style])",
        ".btn-lime", ".bg-lime", ".prose a"].map((selector) => {
        const style = getComputedStyle(document.querySelector(selector));
        const background = style.backgroundColor === "rgba(0, 0, 0, 0)"
          ? getComputedStyle(document.body).backgroundColor : style.backgroundColor;
        const a = luminance(style.color);
        const b = luminance(background);
        return [selector, (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)];
      });
    });
    for (const [selector, ratio] of ratios) {
      expect.soft(ratio, selector).toBeGreaterThanOrEqual(4.5);
    }
  });
}

test("blocked storage leaves the shared theme cookie usable", async ({ page }) => {
  await page.addInitScript(() => {
    let cookie = "theme=light";
    Object.defineProperty(document, "cookie", {
      get: () => cookie,
      set: (value) => { cookie = value.split(";")[0]; },
    });
    Object.defineProperty(window, "localStorage", {
      get() { throw new DOMException("Storage blocked", "SecurityError"); },
    });
  });
  await visit(page);
  await expect(page.locator("html")).toHaveClass(/\blight\b/);
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  expect(await page.evaluate(() => document.cookie)).toBe("theme=dark");
});

test("malformed theme cookies do not override saved preferences", async ({ page }) => {
  await page.addInitScript(() => {
    document.cookie = "theme=light-invalid";
    localStorage.setItem("theme", "dark");
  });
  await visit(page);
  await expect(page.locator("html")).not.toHaveClass(/\blight\b/);
});

test("search and mobile navigation dismiss one layer at a time", async ({ page }) => {
  await visit(page, mobile);
  const toggle = page.getByRole("button", { name: "Toggle navigation" });
  await toggle.click();
  const filter = page.getByPlaceholder("Filter docs");
  await filter.fill("GitHub");
  await page.keyboard.press("Control+k");
  await expect(page.getByPlaceholder("Search docs...")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(filter).toBeFocused();
  await expect(filter).toHaveValue("GitHub");
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
});

test("mobile search locks scrolling, closes on backdrop and supports arrow keys", async ({ page }) => {
  await visit(page, mobile);
  const trigger = page.getByRole("button", { name: "Search docs" });
  await trigger.click();
  const input = page.getByPlaceholder("Search docs...");
  await expect(input).toBeFocused();
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
  await page.mouse.click(5, 5);
  await expect(input).toBeHidden();
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  await trigger.click();
  await input.press("ArrowDown");
  await input.press("Enter");
  await expect(page).toHaveURL(/\/quickstart$/);
});
