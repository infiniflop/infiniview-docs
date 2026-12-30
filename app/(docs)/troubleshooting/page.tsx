import { docMetadata } from "@/lib/metadata";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { Callout } from "@/components/callout";

export const metadata = docMetadata(
  "/troubleshooting",
  "Diagnose missed triggers, incomplete runs and missing findings. Check what prevents a rerun and how to resolve it.",
);

export default function TroubleshootingPage() {
  return (
    <DocPage
      href="/troubleshooting"
      title="Troubleshooting"
      description="Diagnose missing PR checks, interrupted runs, gaps in coverage and export problems."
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
          <strong>Reopened PR or fork.</strong> Check whether the same commit already has a review. For automatic fork reviews both the PR author and the event sender need write access on the upstream repository.
        </li>
        <li>
          <strong>Draft PR.</strong> Leaving draft status emits a <code>ready_for_review</code> event. Check the auto-review rules in Settings.
        </li>
        <li>
          <strong>Outside the auto-review allowlist.</strong> Settings &gt; Repositories controls which repos auto-review runs against. If the list is non-empty and your repo isn&rsquo;t on it, the webhook is acknowledged but no scan starts.
        </li>
        <li>
          <strong>Own-PR-only is enabled.</strong> When that filter is on, PRs by authors other than your connected GitHub username are skipped.
        </li>
        <li>
          <strong>PR was ignored.</strong> <code>@infiniview ignore</code> stores a per-installation skip for that repo and PR number. Re-enable from the dashboard or trigger a manual scan from Reviews.
        </li>
        <li>
          <strong>Rapid pushes.</strong> Check the queued run’s commit before requesting another review. If the old run says Replaced, open the current commit.
        </li>
        <li>
          <strong>GitHub App not installed on the repo.</strong> The OAuth handshake from Settings only lets the dashboard list repos. PR scans also need the GitHub App installed on the repo or org.
        </li>
      </ul>

      <p>
        If Infiniview declined a review, check the response on GitHub and the account allowance. If the GitHub App lost repository access, restore access before requesting another review. A temporary GitHub outage can delay verification.
      </p>
      <p>
        For missing runtime results, check whether the request used <code>--no-runtime</code>, the project is a library or the app failed to start. For missing active tests, check the owner’s dashboard choice, enabled agents and the base commit’s <code>security.active_testing</code> setting.
      </p>

      <h2 id="queued" className="anchor-target">
        Scan is stuck queued
      </h2>
      <p>
        A queued run may be waiting for a worker or retrying a temporary dispatch failure. Infiniview makes up to nine attempts over about 40 minutes. Reopen the review to check for a status
        change before submitting another run. If the request was rejected before a run
        appeared, check the <Link href="/billing">weekly allowance</Link> in Settings.
        Automatic PR reviews count toward the same limit.
      </p>
      <Callout tone="info">
        Manual scans launched from the dashboard are subject to the same 5/60s reviews-create rate limit as the API. Burst beyond that and the launcher returns an HTTP <code>429</code>.
      </Callout>

      <h2 id="degraded" className="anchor-target">
        Scan finished degraded
      </h2>
      <p>
        A <code>degraded</code> result means coverage was reduced. The Trust panel attributes each gap to a typed reason. Work through them in this order:
      </p>
      <ol>
        <li>
          <strong><code>scanner_skipped</code></strong> means a scanner exited early or was inapplicable. Check that the scanner is enabled in the run configuration and that the repo has files it can analyze.
        </li>
        <li>
          <strong><code>runtime_not_tested</code></strong> means runtime testing did not reach this surface. Most commonly, the app didn&rsquo;t build, the entrypoint wasn&rsquo;t served, or a required credential wasn&rsquo;t set. Add missing values to <Link href="/configuration#secrets">repo secrets</Link>.
        </li>
        <li>
          <strong><code>replay_unavailable</code></strong> means the replay is missing. Re-run with <code>evidence_detail: full</code> for richer artifacts.
        </li>
        <li>
          <strong><code>degraded</code></strong> indicates reduced coverage. Skim recommendations in Trust, then rerun from review detail.
        </li>
      </ol>

      <h2 id="blocked" className="anchor-target">
        Scan finished blocked
      </h2>
      <p>
        Check the recorded reason. An unsupported target can stop a scan before sandbox setup.
        Web apps, APIs, services and libraries are eligible. For a mixed repository, check the
        selected project and its manifests against the <Link href="/github#unsupported">target limits</Link>.
      </p>

      <h2 id="failed" className="anchor-target">
        Scan failed
      </h2>
      <p>
        <code>failed</code> means the pipeline couldn&rsquo;t complete. The run records the error class in the timeline. Typical recoveries:
      </p>
      <ul>
        <li>
          <strong>GitHub access lost.</strong> Reconnect GitHub from Settings and verify the App installation.
        </li>
        <li>
          <strong>Repository moved or deleted.</strong> Verify the repository name and your access before opening a new review.
        </li>
        <li>
          <strong>Snapshot validation.</strong> Check the <Link href="/configuration#validation">repository configuration</Link> at the revision used by the scan.
        </li>
        <li>
          <strong>Time budget exhausted.</strong> Narrow the scan scope or reduce <code>max_plans</code>.
        </li>
      </ul>

      <h2 id="missing-repos" className="anchor-target">
        Repository not visible in the launcher
      </h2>
      <ul>
        <li>
          <strong>You haven&rsquo;t connected GitHub.</strong> Settings &gt; GitHub starts the OAuth handshake.
        </li>
        <li>
          <strong>The repo is in an org you don&rsquo;t have repo:read on.</strong> The dashboard shows what your token can list.
        </li>
        <li>
          <strong>Pagination.</strong> <code>/api/github/repos</code> returns a page of results. Use the <code>?q=</code> filter or scroll to load more.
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
          <strong>Exclude paths or rules.</strong> Check the active snapshot for exclusions. Excluded paths and rules don&rsquo;t emit findings.
        </li>
        <li>
          <strong>Active suppressions.</strong> Findings matching an active fingerprint suppression are hidden. Findings &gt; suppression filter surfaces them; deleting a suppression restores presentation without touching history.
        </li>
        <li>
          <strong>Scanner skipped.</strong> If the relevant scanner appears in the Trust panel as <code>scanner_skipped</code>, no rules from it ran on this surface.
        </li>
      </ul>

      <h2 id="rerun-disabled" className="anchor-target">
        Rerun is disabled
      </h2>
      <p>
        The rerun affordance only appears when readiness checks pass. The readiness panel calls out exactly what&rsquo;s blocking. Pick the matching cause:
      </p>
      <ul>
        <li><strong>GitHub access lost.</strong> Reconnect GitHub or restore repository access.</li>
        <li><strong>Missing variable.</strong> Check the <Link href="/configuration#secrets">repository settings</Link>.</li>
        <li><strong>Unsupported app type.</strong> Check the selected target before retrying.</li>
        <li><strong>Missing replay.</strong> Check whether the earlier run captured the required artifact.</li>
      </ul>

      <h2 id="commands-ignored" className="anchor-target">
        <code>@infiniview</code> commands are ignored
      </h2>
      <p>
        Check that GitHub reports <code>write</code>, <code>maintain</code>, or <code>admin</code> permission. Comments from anyone else are silently ignored.
      </p>
      <ul>
        <li>Bot accounts and outside drive-by reviewers won&rsquo;t pass the trust check.</li>
        <li>Forked-PR comments require the commenter to have permission on the upstream repo, not the fork.</li>
        <li>Re-check that the comment body uses one of the documented commands exactly (<code>@infiniview review</code>, <code>@infiniview ignore</code>, <code>@infiniview help</code>). Anything else is treated as conversation.</li>
      </ul>

      <h2 id="secrets" className="anchor-target">
        Secrets aren&rsquo;t reaching the sandbox
      </h2>
      <ul>
        <li>
          Secrets are scoped <strong>per repository</strong>. A value set against <code>org/foo</code> isn&rsquo;t visible to scans of <code>org/bar</code>.
        </li>
        <li>
          The listing endpoint returns names and metadata only. Verify the key string matches exactly what the app expects (case-sensitive).
        </li>
        <li>
          Sensitive values are withheld from the agent shell and PR runs. Review the <Link href="/safety#secrets">private runtime requirements</Link>.
        </li>
        <li>
          If any entry is sensitive, plain entries are also withheld from general setup. Keep credentials marked sensitive.
        </li>
      </ul>

      <h2 id="live" className="anchor-target">
        Live progress stream stalls
      </h2>
      <p>
        The run detail page connects to <code>/api/scan-runs/&#123;id&#125;/live</code> (Server-Sent Events). If the panel stops updating:
      </p>
      <ul>
        <li>Some corporate proxies buffer SSE. Open the page in a network that allows long-lived connections.</li>
        <li>The dashboard falls back to <code>/api/scan-runs/&#123;id&#125;/progress</code> for one-shot polls if the stream drops.</li>
        <li>Closing the tab does not cancel the run. Reopen from Reviews to reattach.</li>
      </ul>

      <h2 id="csv" className="anchor-target">
        CSV download is unavailable
      </h2>
      <p>
        <code>GET /api/scan-runs/&#123;id&#125;/csv</code> requires a terminal status (<code>completed</code>, <code>degraded</code>, <code>blocked</code>, or <code>failed</code>). Active runs return 409 Conflict. Use the backlog export at <code>/api/security-findings/export</code> if you need a cross-run dump instead.
      </p>

      <h2 id="still-stuck" className="anchor-target">
        Still stuck
      </h2>
      <ul>
        <li>
          Capture the review ID and scan run ID (visible at <code>/runs/&#123;id&#125;</code>).
        </li>
        <li>
          Open the Trust panel and Recommendations. Copy the typed gap codes into your support thread.
        </li>
        <li>
          Drop the question into the in-app feedback widget. Common questions also have short answers in the <Link href="/faq">Operator FAQ</Link>.
        </li>
      </ul>
    </DocPage>
  );
}
