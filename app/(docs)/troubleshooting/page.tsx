import type { Metadata } from "next";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { Callout } from "@/components/callout";

export const metadata: Metadata = {
  title: "Troubleshooting",
  description:
    "Common scan issues and the fastest way to resolve them. Diagnose triggers, degraded runs, missing findings, and rerun blockers.",
};

export default function TroubleshootingPage() {
  return (
    <DocPage
      href="/troubleshooting"
      title="Troubleshooting"
      description="A direct guide to the things that most often go wrong, with the exact knobs to turn. Symptoms come first — start at the section that matches what you&rsquo;re seeing."
      toc={[
        { id: "trigger", title: "Scan didn’t trigger", depth: 2 },
        { id: "queued", title: "Scan is stuck queued", depth: 2 },
        { id: "degraded", title: "Scan finished degraded", depth: 2 },
        { id: "blocked", title: "Scan finished blocked", depth: 2 },
        { id: "failed", title: "Scan failed", depth: 2 },
        { id: "missing-repos", title: "Repository not visible", depth: 2 },
        { id: "missing-findings", title: "Expected findings are missing", depth: 2 },
        { id: "rerun-disabled", title: "Rerun is disabled", depth: 2 },
        { id: "commands-ignored", title: "@infiniview commands are ignored", depth: 2 },
        { id: "secrets", title: "Secrets aren’t reaching the sandbox", depth: 2 },
        { id: "live", title: "Live progress stream stalls", depth: 2 },
        { id: "csv", title: "CSV download is unavailable", depth: 2 },
        { id: "still-stuck", title: "Still stuck", depth: 2 },
      ]}
    >
      <h2 id="trigger" className="anchor-target">
        Scan didn&rsquo;t trigger
      </h2>
      <p>Work through these in order. The first match is almost always the cause:</p>
      <ul>
        <li>
          <strong>Draft PR.</strong> Draft pull requests are skipped until they&rsquo;re marked ready for review. Switching draft → ready emits a <code>ready_for_review</code> event that triggers a scan.
        </li>
        <li>
          <strong>Outside the auto-review allowlist.</strong> In Settings → Automation → Repository auto-review, check the switch for this repository.
        </li>
        <li>
          <strong>Only pull requests I open.</strong> This Automation setting skips PRs opened by other authors.
        </li>
        <li>
          <strong>PR was ignored.</strong> <code>@infiniview ignore</code> stores a per-installation skip for that repo and PR number, and <code>@infiniview review</code> is skipped on that PR too. An ignore can&rsquo;t currently be undone — create a review for the branch from Reviews instead.
        </li>
        <li>
          <strong>Wait for pushes to stop before scanning.</strong> A <code>synchronize</code> event inside the configured debounce window is coalesced. Either wait for the window to elapse or kick a manual scan.
        </li>
        <li>
          <strong>GitHub App access.</strong> In Settings → Automation → GitHub App, check that the installation covers the repository. A suspended installation stops running scans and blocks new scans until you unsuspend it on GitHub.
        </li>
      </ul>

      <h2 id="queued" className="anchor-target">
        Scan is stuck queued
      </h2>
      <p>
        The Reviews list shows a <code>queued</code> status and the run never starts. Common causes:
      </p>
      <ul>
        <li>
          <strong>Concurrent scan limit reached.</strong> Each account can run a limited number of scans at once. Older runs finish or fail out before the queue advances.
        </li>
        <li>
          <strong>Brief platform queue.</strong> If the queue does not advance, use Settings → Account → Support and feedback and include the review ID.
        </li>
      </ul>
      <Callout tone="info">
        Manual scans launched from the dashboard are subject to the same 5/60s reviews-create rate limit as the API. Burst beyond that and the launcher returns an HTTP <code>429</code>.
      </Callout>

      <h2 id="degraded" className="anchor-target">
        Scan finished degraded
      </h2>
      <p>
        A <code>degraded</code> result means findings are valid but coverage was reduced. Choose History → Compare → Coverage for gaps and recommendations. The trust API can report the following reasons:
      </p>
      <ol>
        <li>
          <strong><code>scanner_skipped</code></strong> — a scanner exited early or wasn&rsquo;t applicable. Check that the scanner is enabled (Settings → Scanning → Scanners) and that the repo has files it can analyze.
        </li>
        <li>
          <strong><code>runtime_not_tested</code></strong> — runtime testing didn&rsquo;t reach this surface. Most commonly, the app didn&rsquo;t build, the entrypoint wasn&rsquo;t served, or a required credential wasn&rsquo;t set. See <Link href="/configuration#secrets">repo secrets</Link> for the current options.
        </li>
        <li>
          <strong><code>replay_unavailable</code></strong> — a runtime finding fired but the replay couldn&rsquo;t be persisted. Re-run with <code>evidence_detail: full</code> for richer artifacts.
        </li>
        <li>
          <strong><code>degraded</code></strong> — a generic coverage warning. Read Recommendations under Coverage, then open the review and choose Run again.
        </li>
      </ol>

      <h2 id="blocked" className="anchor-target">
        Scan finished blocked
      </h2>
      <p>
        A <code>blocked</code> run records why scanning could not proceed. Native-primary applications are outside v1 scope.
      </p>
      <ul>
        <li>Native-primary repositories (mobile, desktop, or game-engine apps) are blocked before a sandbox is allocated. This is expected in v1.</li>
        <li>APIs, backends, TUIs, CLIs, packages, and libraries are eligible without a browser UI.</li>
        <li>Build prerequisites missing: ensure standard manifests (<code>package.json</code>, <code>pyproject.toml</code>, <code>Gemfile</code>, etc.) are present at the expected paths.</li>
      </ul>

      <h2 id="failed" className="anchor-target">
        Scan failed
      </h2>
      <p>
        <code>failed</code> means the pipeline couldn&rsquo;t complete. Open the scan to read the failure message. Typical recoveries:
      </p>
      <ul>
        <li>
          <strong>GitHub access lost</strong> — the OAuth or App install was revoked mid-run. Restore repository access on GitHub, then rerun.
        </li>
        <li>
          <strong>Repository moved or deleted</strong> — fetch returns 404. Use New review to select the repository at its current location.
        </li>
        <li>
          <strong>Time budget exhausted</strong> — inspect the failed phase and last progress update. A running scan is stale after 60 minutes without progress. See <Link href="/workflow#duration">Scan duration</Link>.
        </li>
      </ul>

      <h2 id="missing-repos" className="anchor-target">
        Repository not visible in the launcher
      </h2>
      <ul>
        <li>
          <strong>You haven&rsquo;t connected GitHub.</strong> On the GitHub connection screen, use Connect GitHub or Connect a GitHub account instead. For installation access, choose Manage on GitHub under Settings → Automation → GitHub App.
        </li>
        <li>
          <strong>Repository access.</strong> Check that your GitHub account can see the repository and that the installation includes it.
        </li>
        <li>
          <strong>Pagination.</strong> <code>/api/github/repos</code> returns a page of results — search under New review or select Show more.
        </li>
      </ul>

      <h2 id="missing-findings" className="anchor-target">
        Expected findings are missing
      </h2>
      <ul>
        <li>
          <strong>Severity threshold.</strong> Anything below the configured threshold is dropped before persistence. Lower it temporarily to inspect.
        </li>
        <li>
          <strong>Exclude paths or rules.</strong> Check the active snapshot — the frozen merge of dashboard config and <code>.infiniview.yml</code>. Excluded paths and rules don&rsquo;t emit findings.
        </li>
        <li>
          <strong>Active suppressions.</strong> Findings matching an active fingerprint suppression are hidden. Findings → Suppressed lists the matching suppression rules; deleting a suppression restores presentation without touching history.
        </li>
        <li>
          <strong>Scanner skipped.</strong> If the relevant scanner appears as skipped in History → Compare, no rules from it ran on this surface.
        </li>
      </ul>

      <h2 id="rerun-disabled" className="anchor-target">
        Rerun is disabled
      </h2>
      <p>
        Choose Run again on the review to open the scan&rsquo;s Environment section. If the button reads Resolve blockers first, inspect the checks marked Blocking.
      </p>
      <ul>
        <li><strong>GitHub access</strong> — reconnect the GitHub OAuth, reinstall the GitHub App, or restore repo access.</li>
        <li><strong>Runtime readiness</strong> — a previous run flagged a missing variable; see <Link href="/configuration#secrets">repo secrets</Link> for the current options.</li>
        <li><strong>Scan scope</strong> — a path-scoped rerun repeats the previous scope. Start a new review to select different paths.</li>
        <li><strong>Replay metadata</strong> — inspect whether the setup can be repeated. A warning alone allows a rerun.</li>
      </ul>

      <h2 id="commands-ignored" className="anchor-target">
        <code>@infiniview</code> commands are ignored
      </h2>
      <p>
        GitHub must confirm that the commenter has <code>write</code>, <code>maintain</code>, or <code>admin</code> permission. Comments from anyone else are silently ignored.
      </p>
      <ul>
        <li>Repository association alone does not grant command access.</li>
        <li>Forked-PR comments require the commenter to have permission on the upstream repo, not the fork.</li>
        <li>Re-check that the comment body uses one of the documented commands exactly (<code>@infiniview review</code>, <code>@infiniview ignore</code>, <code>@infiniview help</code>). Anything else is treated as conversation.</li>
      </ul>

      <h2 id="secrets" className="anchor-target">
        Secrets aren&rsquo;t reaching the sandbox
      </h2>
      <p>In Settings → Environment variables, check that the variable is saved for the repository you are scanning. See <Link href="/configuration#secrets">Repo secrets</Link>.</p>
      <ul>
        <li>
          Secrets are scoped <strong>per repository</strong>. A value set against <code>org/foo</code> isn&rsquo;t visible to scans of <code>org/bar</code>.
        </li>
        <li>
          The listing endpoint returns only key names — verify the key string matches exactly what the app expects (case-sensitive).
        </li>
        <li>
          If a saved value is outdated, use Edit to replace it. Use staging credentials with limited permissions.
        </li>
      </ul>

      <h2 id="live" className="anchor-target">
        Live progress stream stalls
      </h2>
      <p>
        The run detail page connects to <code>/api/scan-runs/&#123;id&#125;/live</code> (Server-Sent Events). If the panel stops updating:
      </p>
      <ul>
        <li>Some corporate proxies buffer SSE — open the page in a network that allows long-lived connections.</li>
        <li>The dashboard falls back to <code>/api/scan-runs/&#123;id&#125;/progress</code> for one-shot polls if the stream drops.</li>
        <li>Closing the tab does not cancel the run. Reopen from Reviews to reattach.</li>
      </ul>

      <h2 id="csv" className="anchor-target">
        CSV download is unavailable
      </h2>
      <p>
        <code>GET /api/scan-runs/&#123;id&#125;/csv</code> is available from <strong>Export findings (CSV)</strong> when the scan shows results. CSV exports are rate-limited to 2 requests per 60 seconds (shared with the backlog export) and return <code>429</code> beyond that; exports over 100,000 rows return <code>422</code>. Use the backlog export at <code>/api/security-findings/export</code> if you need a cross-run dump instead.
      </p>

      <h2 id="still-stuck" className="anchor-target">
        Still stuck
      </h2>
      <ul>
        <li>
          Capture the review ID and scan run ID (visible at <code>/runs/&#123;id&#125;</code>).
        </li>
        <li>
          In History, choose Compare for the affected run. Include the reason shown under Coverage gaps.
        </li>
        <li>
          Choose Settings → Account → Support and feedback to send an email. Common questions also have short answers in the <Link href="/faq">Operator FAQ</Link>.
        </li>
      </ul>
    </DocPage>
  );
}
