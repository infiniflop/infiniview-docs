// Start the Skylight frontend on port 3100, then run from the docs root:
// pnpm --package=@playwright/test@1.66.1 dlx -c 'NODE_PATH="$(dirname "$(dirname "$(which playwright)")")" node scripts/render-share.cjs'
const { chromium } = require("@playwright/test");
const { createHash } = require("node:crypto");
const { mkdir, writeFile } = require("node:fs/promises");
const { topics } = require("../lib/topics.ts");

async function render(browser) {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: "reduce",
    bypassCSP: true,
  });
  const origin = process.argv[2] || "http://127.0.0.1:3100";
  await page.route("**/*", (route) =>
    new URL(route.request().url()).origin === origin && route.request().resourceType() !== "script"
      ? route.continue() : route.abort(),
  );
  const response = await page.goto(origin);
  if (!response.ok()) throw new Error("Cannot load the Skylight frontend");
  await page.evaluate(() => {
    const sky = document.querySelector(".sunrise");
    const brand = sky.querySelector(".brand");
    brand.append(" Docs");
    sky.replaceChildren(sky.querySelector(".art"), brand, sky.querySelector("h1"));
    document.body.classList.add("skylight");
    document.body.replaceChildren(sky);
  });
  await page.addStyleTag({ content: `
    body.skylight { margin:0 }
    .skylight .sunrise { height:630px; padding:0 }
    .sunrise .art { height:720px; top:125px }
    .sunrise .art::after { display:none }
    .sunrise .art span::before { animation:none }
    .sunrise .brand { position:relative; display:inline-flex; align-items:center; gap:12px;
      margin-top:72px; color:#111315; font:620 43px/1 var(--font-geist-sans); letter-spacing:-.05em }
    .brand svg { width:48px; height:48px }
    .skylight .sunrise h1 { display:grid; align-items:center; width:550px; height:280px;
      margin:9px auto 0; padding:0; text-wrap:balance; font:600 66px/1.03 var(--font-geist-sans);
      letter-spacing:-.055em }
  ` });
  await page.evaluate(() => document.fonts.ready);
  await mkdir("public/share", { recursive: true });
  const manifest = {};
  for (const [path, topic] of Object.entries(topics)) {
    await page.locator("h1").evaluate((heading, title) => {
      heading.textContent = title;
      for (let size = 72; size >= 54; size--) {
        heading.style.fontSize = size + "px";
        if (heading.scrollWidth <= 550 && heading.scrollHeight <= 280) return;
      }
      throw new Error("Title exceeds the safe crop: " + title);
    }, path === "/404" ? topic + "." : topic);
    const bytes = await page.screenshot({ path: `public/share/${path.slice(1) || "home"}.jpg`, quality: 93 });
    manifest[path] = { title: topic, sha256: createHash("sha256").update(bytes).digest("hex") };
  }
  await writeFile("lib/share-images.json", JSON.stringify(manifest, null, 2) + "\n");
}

chromium.launch().then(async (browser) => {
  try {
    await render(browser);
  } finally {
    await browser.close();
  }
});
