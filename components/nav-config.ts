export type NavItem = {
  title: string;
  href: string;
  description?: string;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

export const MARKETING_URL = "https://infiniview.dev";

export const NAV: NavGroup[] = [
  {
    label: "Get started",
    items: [
      { title: "Overview", href: "/", description: "Start with a GitHub review, try the demo or open the Markdown guides." },
      { title: "Quickstart", href: "/quickstart", description: "Join the waitlist, sign in and run a first scan on a branch." },
      { title: "Workspace", href: "/workspace", description: "Navigate Reviews, Findings, History and Settings with keyboard shortcuts." },
    ],
  },
  {
    label: "Review code",
    items: [
      { title: "GitHub automation", href: "/github", description: "Install the GitHub App, filter PRs and use review commands and flags." },
      { title: "How reviews run", href: "/workflow", description: "Follow shared context, sandbox setup, code review and cleanup." },
      { title: "Coverage", href: "/coverage", description: "Check supported targets, browser QA, video, load tests and runtime coverage." },
      { title: "Repository settings", href: "/configuration", description: "Read the .infiniview.yml schema, defaults, scanner options and consent rules." },
      { title: "Environment variables", href: "/safety", description: "Import a .env file and handle saved repository secrets." },
    ],
  },
  {
    label: "Use the results",
    items: [
      { title: "Findings", href: "/findings", description: "Interpret severity, replay evidence, fix pull requests and suppressions." },
      { title: "Compare runs", href: "/comparison", description: "Select a baseline and check fixed, new or recurring results." },
      { title: "Quantum Readiness", href: "/quantum", description: "Read a cryptography score, migration suggestions and TLS coverage." },
      { title: "Exports", href: "/exports", description: "Download CSV, JSON, SARIF, proof bundles and CycloneDX CBOM files." },
    ],
  },
  {
    label: "Integrations",
    items: [
      { title: "Authentication", href: "/auth", description: "Connect with OAuth from MCP, a REST client or the command line." },
      { title: "Agent permissions", href: "/agents", description: "Review scopes, WebMCP, access limits and approval links." },
      { title: "API reference", href: "/api", description: "Look up REST endpoints, MCP tools, pagination and errors." },
    ],
  },
  {
    label: "Account",
    items: [
      { title: "Plans and billing", href: "/billing", description: "Check your plan, scan quota and reset date." },
      { title: "Data and privacy", href: "/privacy", description: "Manage analytics, improvement packages, feedback and account deletion." },
      { title: "Troubleshooting", href: "/troubleshooting", description: "Resolve missing reviews, failed setup or incomplete results and contact support." },
    ],
  },
];

export const FLAT_NAV: NavItem[] = NAV.flatMap((g) => g.items);

export function markdownHref(href: string) {
  return `${href === "/" ? "/index" : href}.md`;
}

export function getPager(href: string) {
  const i = FLAT_NAV.findIndex((it) => it.href === href);
  return {
    prev: i > 0 ? FLAT_NAV[i - 1] : null,
    next: i >= 0 && i < FLAT_NAV.length - 1 ? FLAT_NAV[i + 1] : null,
  };
}
