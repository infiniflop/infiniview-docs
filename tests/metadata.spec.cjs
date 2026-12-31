const { createHash } = require("node:crypto");
const { test } = require("@playwright/test");
const assert = require("node:assert/strict");
const { readFile } = require("node:fs/promises");

const { topics } = require("../lib/topics.ts");

test("committed share images match the rendered topics and bytes", async () => {
  const manifest = JSON.parse(await readFile("lib/share-images.json", "utf8"));
  assert.deepEqual(Object.keys(manifest).sort(), Object.keys(topics).sort());
  for (const [path, title] of Object.entries(topics)) {
    const bytes = await readFile(`public/share/${path.slice(1) || "home"}.jpg`);
    const sha256 = createHash("sha256").update(bytes).digest("hex");
    assert.deepEqual(manifest[path], { title, sha256 }, `Regenerate the share image for ${path}`);
  }
});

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

  const images = new Set();
  const checked = new Map();
  async function verifyAsset(href) {
    const url = new URL(href);
    assert.equal(url.origin, origin);
    if (!checked.has(href)) {
      const response = await fetch(baseURL + url.pathname + url.search);
      assert.equal(response.status, 200, href);
      const digest = createHash("sha256").update(Buffer.from(await response.arrayBuffer())).digest("hex");
      assert.equal(url.search, "?v=" + digest.slice(0, 16));
      checked.set(href, digest);
    }
    return checked.get(href);
  }
  const manifest = await (await fetch(baseURL + "/manifest.webmanifest")).json();
  assert.deepEqual(manifest.icons.map((icon) => icon.sizes), ["192x192", "512x512", "512x512"]);
  assert.equal(manifest.background_color, "#fcfdfb");
  assert.equal(manifest.theme_color, "#fcfdfb");
  assert.equal(manifest.icons[2].purpose, "maskable");
  for (const icon of manifest.icons) await verifyAsset(icon.src);
  const titles = new Set();
  const descriptions = new Set();
  const preview = process.env.VERCEL_ENV === "preview";
  for (const path of [...paths, "/missing"]) {
    const missing = path === "/missing";
    const response = await page.goto(baseURL + path);
    assert.equal(response.status(), missing ? 404 : 200, path);
    assert.equal(/noindex/i.test(response.headers()["x-robots-tag"]), preview, path);
    const meta = (field) => page.locator(`meta[name="${field}"], meta[property="${field}"]`).getAttribute("content");
    const colors = await page.locator('meta[name="theme-color"]').evaluateAll((els) => els.map((e) => e.content));
    assert.deepEqual(colors, ["#fcfdfb"]);
    assert.equal(await meta("application-name"), "Infiniview Docs");
    assert.equal(await meta("color-scheme"), "light");
    const icons = await page.locator('link[rel="icon"], link[rel="apple-touch-icon"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute("href")));
    assert.deepEqual(icons.map((href) => new URL(href).pathname), ["/favicon.ico", "/icon.svg", "/icon1.png", "/apple-icon.png"]);
    for (const href of icons) await verifyAsset(href);
    const robots = await page.locator('meta[name="robots"]').evaluateAll((els) => els.map((e) => e.content));
    if (missing) {
      assert.ok(robots.length && robots.every((value) => value.startsWith("noindex")));
    } else {
      assert.deepEqual(robots, [preview ? "noindex, follow" : "index, follow"]);
    }
    const title = await page.title();
    const description = await meta("description");
    assert.ok((missing ? title === "Page not found | Infiniview Docs" : title.length >= 50) && title.length <= 60 && !titles.has(title), title);
    assert.ok(description && description.length <= 160 && !descriptions.has(description), description);
    titles.add(title);
    descriptions.add(description);
    const canonical = page.locator('link[rel="canonical"]');
    if (missing) {
      assert.equal(await canonical.count(), 0);
      assert.match(description, /Infiniview reviews/);
    } else {
      assert.equal(new URL(await canonical.getAttribute("href")).href, origin + path);
    }
    assert.equal(new URL(await meta("og:url")).href, origin + (missing ? "/404" : path));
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
    const digest = await verifyAsset(await meta("og:image"));
    assert.ok(!images.has(digest), "Duplicate share image for " + path);
    images.add(digest);
    const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    assert.equal(ld["@context"], "https://schema.org");
    const graph = new Map(ld["@graph"].map((node) => [node["@type"], node]));
    const org = graph.get("Organization");
    assert.equal(org.logo, manifest.icons[1].src);
    for (const type of ["SoftwareApplication", "WebSite", "Organization"]) {
      const node = graph.get(type);
      assert.ok(node.name && new URL(node.url).protocol === "https:");
      if (node !== org) assert.equal(node.publisher["@id"], org["@id"]);
    }
  }
});
