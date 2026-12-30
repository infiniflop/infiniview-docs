// After pnpm build, run from the repo root with Chromium and WebKit installed:
// pnpm --package=@playwright/test@1.66.1 dlx -c 'NODE_PATH="$(dirname "$(dirname "$(which playwright)")")" playwright test -c tests'
const { defineConfig } = require("@playwright/test");

const port = 43722;
const baseURL = `http://127.0.0.1:${port}`;

module.exports = defineConfig({
  webServer: {
    command: `pnpm exec next start -H 127.0.0.1 -p ${port}`,
    cwd: "..",
    url: baseURL,
  },
  use: { baseURL, colorScheme: "dark" },
  projects: ["chromium", "webkit"].map((browserName) => ({
    name: browserName,
    use: { browserName },
  })),
  outputDir: process.env.PLAYWRIGHT_OUTPUT_DIR ?? "../output/playwright",
});
