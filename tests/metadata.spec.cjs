const { test } = require("@playwright/test");
const assert = require("node:assert/strict");
const { readFile } = require("node:fs/promises");

test.use({ javaScriptEnabled: false, userAgent: "Twitterbot/1.0" });
test("all public routes have complete search and share metadata", async ({ page, baseURL }) => {
  const origin = "https://docs.infiniview.dev";
  const routes = JSON.parse(await readFile(".next/app-path-routes-manifest.json", "utf8"));
  const paths = Object.entries(routes)
    .filter(([key]) => key.endsWith("/page") && !["/_not-found/page", "/_global-error/page"].includes(key))
    .map(([, path]) => path).sort();
  assert.ok(paths.includes("/"));
  const xml = await (await fetch(baseURL + "/sitemap.xml")).text();
  const entries = [...xml.matchAll(/<url>(.*?)<\/url>/gs)].map((m) => m[1]);
  assert.deepEqual(entries.map((entry) => {
    assert.match(entry, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
    return entry.match(/<loc>(.*?)<\/loc>/)[1];
  }).sort(), paths.map((path) => origin + path));

  const titles = new Set();
  const descriptions = new Set();
  const preview = process.env.VERCEL_ENV === "preview";
  for (const path of paths) {
    const response = await page.goto(baseURL + path);
    assert.equal(response.status(), 200, path);
    assert.equal(/noindex/i.test(response.headers()["x-robots-tag"]), preview, path);
    const meta = (field) => page.locator(`meta[name="${field}"], meta[property="${field}"]`).getAttribute("content");
    assert.equal(await meta("robots"), preview ? "noindex, follow" : "index, follow");
    const title = await page.title();
    const description = await meta("description");
    assert.ok(title.length >= 50 && title.length <= 60 && !titles.has(title), title);
    assert.ok(description && description.length <= 160 && !descriptions.has(description), description);
    titles.add(title);
    descriptions.add(description);
    const canonical = new URL(await page.locator('link[rel="canonical"]').getAttribute("href"));
    assert.equal(canonical.href, origin + path);
    assert.equal(new URL(await meta("og:url")).href, canonical.href);
    assert.equal(await meta("twitter:card"), "summary_large_image");
    assert.equal(await meta("og:image:width"), "1200");
    assert.equal(await meta("og:image:height"), "630");
    for (const network of ["og", "twitter"]) {
      assert.equal(await meta(network + ":title"), title);
      assert.equal(await meta(network + ":description"), description);
      assert.ok(await meta(network + ":image:alt"));
      const image = new URL(await meta(network + ":image"));
      assert.equal(image.origin, origin);
      assert.match(image.search, /^\?v=[a-f0-9]{16}$/);
      const dimensions = await page.evaluate(async (src) => {
        const img = new Image();
        img.src = src;
        await img.decode();
        return [img.naturalWidth, img.naturalHeight];
      }, image.pathname + image.search);
      assert.deepEqual(dimensions, [1200, 630]);
    }
    assert.equal(await meta("twitter:image"), await meta("og:image"));
    const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    assert.equal(ld["@context"], "https://schema.org");
    const graph = new Map(ld["@graph"].map((node) => [node["@type"], node]));
    const org = graph.get("Organization");
    assert.equal(new URL(org.logo).origin, origin);
    for (const type of ["SoftwareApplication", "WebSite", "Organization"]) {
      const node = graph.get(type);
      assert.ok(node.name && new URL(node.url).protocol === "https:");
      if (node !== org) assert.equal(node.publisher["@id"], org["@id"]);
    }
  }
  const missing = await page.goto(baseURL + "/missing");
  assert.equal(missing.status(), 404);
  assert.ok((await page.locator('meta[name="robots"]').all()).length);
  assert.match((await page.locator('meta[name="robots"]').evaluateAll((els) => els.map((e) => e.content))).join(), /noindex/);
  assert.equal(await page.locator('link[rel="canonical"], meta[property="og:image"], meta[name="twitter:image"]').count(), 0);
});
