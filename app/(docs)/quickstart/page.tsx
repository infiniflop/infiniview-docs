import type { Metadata } from "next";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { Callout } from "@/components/callout";

export const metadata: Metadata = {
  title: "Quickstart",
  description:
    "Five steps from sign-in to your first scan results. Connect Infiniview to a repository and read its findings.",
};

export default function QuickstartPage() {
  return (
    <DocPage
      href="/quickstart"
      title="Quickstart"
      description="Five steps from sign-in to your first scan results. None of these require code changes — they just connect Infiniview to a repository and read its findings."
      toc={[
        { id: "before-you-start", title: "Before you start", depth: 2 },
        { id: "1-sign-in", title: "1. Sign in", depth: 2 },
        { id: "2-connect-github", title: "2. Connect GitHub", depth: 2 },
        { id: "3-install-app", title: "3. Install the GitHub App", depth: 2 },
        { id: "4-run-scan", title: "4. Create your first review", depth: 2 },
        { id: "5-decide", title: "5. Decide from findings", depth: 2 },
        { id: "next", title: "Where to go next", depth: 2 },
      ]}
    >
      <h2 id="before-you-start" className="anchor-target">
        Before you start
      </h2>
      <p>
        You need an early access account and GitHub access to a repository you can review. Public and private repositories both work. Infiniview v1 reviews web applications, terminal user interfaces (TUIs), APIs, backend services, CLIs, packages, and libraries — native mobile and desktop apps aren&rsquo;t supported. Draft pull requests are skipped automatically until they&rsquo;re marked ready for review.
      </p>

      <Callout tone="info">
        Trusted commands (<code>@infiniview review</code>, <code>@infiniview ignore</code>, <code>@infiniview help</code>) require effective <code>write</code>, <code>maintain</code>, or <code>admin</code> permission on the repository. Comments from other roles are ignored.
      </Callout>

      <h2 id="1-sign-in" className="anchor-target">
        1. Sign in to the dashboard
      </h2>
      <p>
        Open <a href="https://app.infiniview.dev">app.infiniview.dev</a> and sign in. Once your account is set up, <strong>Reviews</strong> lists your reviews.
      </p>

      <h2 id="2-connect-github" className="anchor-target">
        2. Connect GitHub
      </h2>
      <p>
        On the GitHub connection screen, choose <strong>Install on GitHub</strong> to grant access to selected repositories. For an OAuth connection, choose <strong>Connect a GitHub account instead</strong>, or <strong>Connect GitHub</strong> when installation is unavailable.
      </p>
      <pre><code>{`GET    /api/github/connect      # start OAuth
GET    /api/github/callback     # OAuth callback (handled by Infiniview)
DELETE /api/github/disconnect   # remove the connection`}</code></pre>

      <h2 id="3-install-app" className="anchor-target">
        3. Install the Infiniview GitHub App
      </h2>
      <p>
        For pull request scans, install the app on the repositories you want reviewed. Manage the installation in <strong>Settings → Automation → GitHub App</strong> and turn on the repositories under <strong>Repository auto-review</strong>. See <Link href="/github#scope">GitHub automation</Link>.
      </p>

      <h2 id="4-run-scan" className="anchor-target">
        4. Create your first review
      </h2>
      <p>You have three ways to create a review or start a new scan run:</p>
      <ol>
        <li>
          <strong>Dashboard:</strong> choose <strong>New review</strong>, select a repository and branch, then choose <strong>Start scan</strong>.
        </li>
        <li>
          <strong>Pull request:</strong> open a PR (or move it from draft to ready). The auto-review rules in Settings decide whether Infiniview runs — see <Link href="/github">GitHub automation</Link>.
        </li>
        <li>
          <strong>Comment:</strong> post <code>@infiniview review</code> on a PR you&rsquo;re trusted on to create or rerun the PR review.
        </li>
      </ol>

      <h2 id="5-decide" className="anchor-target">
        5. Decide from findings
      </h2>
      <p>
        From the review, choose <strong>Open latest scan</strong> for results. Use these controls to investigate a finding or decide whether to rerun:
      </p>
      <ul>
        <li>
          <strong>Findings</strong> — search across reviews or filter by Severity, Verification, and Since earlier scans.
        </li>
        <li>
          <strong>History → Compare</strong> — shows what changed against the prior scan: new, regressed, fixed, recurring, suppressed.
        </li>
        <li>
          <strong>Coverage</strong> — in the expanded History row, inspect gaps and recommendations.
        </li>
        <li>
          <strong>Environment</strong> — on the scan, inspect readiness checks and rerun options.
        </li>
      </ul>

      <Callout tone="ok" title="Done">
        On a finding, choose <strong>Download proof bundle</strong> for a verified issue or <strong>Download evidence bundle</strong> for other findings.
      </Callout>

      <h2 id="next" className="anchor-target">
        Where to go next
      </h2>
      <ul>
        <li>
          <Link href="/configuration">Configuration</Link> — tune scanners, severity threshold, exclusions, and runtime agents.
        </li>
        <li>
          <Link href="/github">GitHub automation</Link> — limit auto-review scope, debounce pushes, control who can trigger.
        </li>
        <li>
          <Link href="/findings">Findings &amp; evidence</Link> — what each finding carries and how suppressions work.
        </li>
      </ul>
    </DocPage>
  );
}
