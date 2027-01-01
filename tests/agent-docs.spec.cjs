const { test, expect } = require("@playwright/test");

test("Markdown mirrors and the full guide follow the docs navigation", async ({ page, request }) => {
  await page.goto("/");
  const routes = await page.locator(".docs-nav-link:visible").evaluateAll(
    (links) => links.map((link) => link.pathname),
  );
  expect(routes).toEqual(expect.arrayContaining(["/", "/billing", "/safety", "/auth", "/agents", "/privacy", "/quantum", "/coverage"]));
  const mirrors = routes.map((route) => (route === "/" ? "/index" : route) + ".md");
  const index = await request.get("/llms.txt");
  expect(index.status()).toBe(200);
  expect(index.headers()["content-type"]).toMatch(/^text\/plain/);
  const links = [...(await index.text()).matchAll(/\]\(https:\/\/docs\.infiniview\.dev(\/[^)]+)\)/g)];
  expect(links.map((match) => match[1])).toEqual([...mirrors, "/llms-full.txt"]);

  const articles = [];
  for (const path of mirrors) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(response.headers()["content-type"], path).toMatch(/^text\/markdown/);
    const text = await response.text();
    expect(text, path).toMatch(/^# .+/);
    articles.push(text.trimEnd());
  }
  const full = await request.get("/llms-full.txt");
  expect(full.status()).toBe(200);
  expect(full.headers()["content-type"]).toMatch(/^text\/plain/);
  expect(await full.text()).toBe(articles.join("\n\n---\n\n") + "\n");
});

test("agent guides link to each other and expose Markdown", async ({ page }) => {
  await page.goto("/");
  await page.locator("article .prose a[href='/auth']").click();
  await expect(page.locator("article a[rel=alternate]")).toHaveAttribute("href", "/auth.md");
  await page.locator("article a[href='/agents#approvals']").click();
  await expect(page.locator("h2#approvals")).toBeVisible();
  await expect(page.locator("article a[rel=alternate]")).toHaveAttribute("href", "/agents.md");
  await expect(page.locator("article .prose a[href='/auth']")).toBeVisible();
});

test("robots allows search, AI input and training for all crawler groups", async ({ request }) => {
  const response = await request.get("/robots.txt");
  expect(response.status()).toBe(200);
  const robots = await response.text();
  expect(robots).toContain("User-agent: *");
  expect(robots).toContain("User-agent: GPTBot");
  for (const group of robots.trim().split(/\n\n/)) {
    expect(group).toContain("Content-Signal: search=yes, ai-input=yes, ai-train=yes");
    expect(group).toContain("Allow: /");
  }
});

test("PR review defaults and owner controls agree across the public guides", async ({ page, request }) => {
  for (const path of ["workflow", "github", "quickstart", "troubleshooting"]) {
    const guide = await request.get(`/${path}.md`);
    expect(guide.ok()).toBe(true);
    expect(await guide.text()).toContain("@infiniview review --no-runtime");
  }
  await page.goto("/github");
  await expect(page.locator('a[href^="https://app.infiniview.dev"]')).toHaveCount(0);
  await page.locator('article a[href="/configuration#active-testing"]').click();
  await expect(page.locator("#active-testing")).toBeInViewport();
  await expect(page.locator("article pre code")).toHaveText(/^version: 1\nsecurity:\n  severity_threshold:/);
  await expect(page.locator("article pre").filter({ hasText: "active_testing:" })).toContainText("enabled: false");
});

test("Markdown lists every GitHub command and runtime flag", async ({ request }) => {
  const github = await (await request.get("/github.md")).text();
  for (const command of ["review", "review --runtime", "review --no-runtime", "ignore", "help"]) {
    expect(github).toContain("`@infiniview " + command + "`");
  }
});

test("launch guides explain eligibility and limits in Markdown", async ({ request }) => {
  for (const [path, terms] of Object.entries({
    quickstart: ["https://infiniview.dev/home#waitlist", "18 or older in the United States", "sign up for free", "you need an invitation", "does not create an account or enroll you in a paid plan"],
    auth: ["An agent cannot create an account for you", "when signup is open or with an invitation", "WorkOS", "complete_setup", "api/waitlist", "separate waitlist consent", "country", "waitlist_api", "separate tokens", "approve the connection in your browser", "offline_access"],
    agents: ["Basic", "five scans per week", "both its token and your grant", "approval_required"],
    api: ["GET /me", "whoami", "review source only", "An agent can cancel a run it started", "infiniview:read", "waitlist_url"],
    billing: ["Early access is free", "Paid billing and checkout are off", "five scans per person per week"],
    quantum: ["Early access includes the full module"],
    exports: ["CBOM export is included during early access"],
    privacy: ["opt-in only", "scheduled cleanup", "eligible operational records", "180 days"],
    workflow: ["prepared apps", "setup inputs must match", "Exa", "public documentation"],
    comparison: ["merge base", "Both versions need to start", "base_scan_run_id"],
    coverage: ["isolated offline check", "does not install missing dependencies",
      "visible changes by default", "current recording disclosure for that repository", "Approve recording"],
  })) {
    const response = await request.get("/" + path + ".md");
    expect(response.ok(), path).toBe(true);
    const guide = await response.text();
    for (const term of terms) expect(guide, path).toContain(term);
  }
  const full = await (await request.get("/llms-full.txt")).text();
  expect(full).not.toMatch(/Agent access is off|REST and MCP are off|requires? paid access|Upgrade to Pro/i);
});

test("MCP setup uses browser consent in both guides", async ({ page, request }) => {
  await page.goto("/auth");
  for (const guide of [await page.locator("main").innerText(), await (await request.get("/auth.md")).text()]) {
    expect(guide).toContain("https://app.infiniview.dev/mcp");
    expect(guide).toContain("OAuth 2.1 with PKCE");
    expect(guide).not.toMatch(/service_auth|claim link|user_code/);
  }
});
