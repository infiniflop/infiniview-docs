import type { Metadata } from "next";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { Callout } from "@/components/callout";

export const metadata: Metadata = {
  title: "GitHub automation",
  description:
    "PR scans obey repo access and operator intent. When Infiniview triggers, debounces, or skips.",
};

export default function GithubPage() {
  return (
    <DocPage
      href="/github"
      title="GitHub automation"
      description="PR scans obey repo access and operator intent. These rules describe exactly when Infiniview triggers, debounces, or skips."
      toc={[
        { id: "events", title: "Events that can trigger", depth: 2 },
        { id: "scope", title: "Auto-review scope", depth: 2 },
        { id: "own-prs", title: "Own PRs only", depth: 2 },
        { id: "debounce", title: "Push debounce", depth: 2 },
        { id: "ignored", title: "Ignored PRs", depth: 2 },
        { id: "commands", title: "Trusted commands", depth: 2 },
        { id: "suspension", title: "Suspending the GitHub App", depth: 2 },
        { id: "fix-prs", title: "Draft fix pull requests", depth: 2 },
        { id: "check", title: "Merge-blocking check", depth: 2 },
        { id: "unsupported", title: "Unsupported apps", depth: 2 },
      ]}
    >
      <h2 id="events" className="anchor-target">
        Events that can trigger
      </h2>
      <p>
        Infiniview listens for <code>opened</code>, <code>synchronize</code>, and <code>ready_for_review</code> pull request events. Draft PRs are skipped until they’re marked ready for review. Comment commands are read from <code>issue_comment</code> events on PRs.
      </p>
      <pre><code>{`POST /api/github/webhook   # GitHub-signed webhook receiver`}</code></pre>
      <Callout tone="info">
        The webhook receiver verifies the <code>X-Hub-Signature-256</code> HMAC signature and rejects unsigned requests. Deliveries are idempotent by <code>X-GitHub-Delivery</code>.
      </Callout>

      <h2 id="scope" className="anchor-target">
        Auto-review scope
      </h2>
      <p>
        In <strong>Settings → Automation → Repository auto-review</strong>, turn on each installed repository you want reviewed. Turning off the last enabled repository stops automatic reviews for that selection.
      </p>

      <Callout tone="info">
        The repository switches are saved per account. Use <strong>GitHub App</strong> in the same section to manage installation access.
      </Callout>

      <h2 id="own-prs" className="anchor-target">
        Own PRs only
      </h2>
      <p>
        With <strong>Only pull requests I open</strong> enabled, Infiniview checks whether your connected GitHub account authored the pull request and skips PRs by other authors. Useful for solo developers who only want to review their own work.
      </p>

      <h2 id="debounce" className="anchor-target">
        Push debounce
      </h2>
      <p>
        Under <strong>Rapid pushes</strong>, turn on <strong>Wait for pushes to stop before scanning</strong> to limit repeat scans on the same PR. A push can update queued work, and a push during a running scan can start a follow-up. Debounce is off by default, with a 10-minute default window when enabled. The window can be set to any value between 1 and 120 minutes.
      </p>

      <h2 id="ignored" className="anchor-target">
        Ignored PRs
      </h2>
      <p>
        <code>@infiniview ignore</code> stores an installation-level skip for that repo and pull request number. From then on, pull request events and <code>@infiniview review</code> comments on that PR no longer start a scan. There is currently no command or dashboard control to undo an ignore — to scan the branch anyway, create a review from the dashboard.
      </p>

      <h2 id="commands" className="anchor-target">
        Trusted commands
      </h2>
      <p>
        Infiniview checks the commenter’s current repository permission on GitHub. These commands require <code>write</code>, <code>maintain</code>, or <code>admin</code> permission.
      </p>

      <table>
        <thead>
          <tr>
            <th>Command</th>
            <th>Effect</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>@infiniview review</code>
            </td>
            <td>Starts a trusted manual PR scan. Still subject to the auto-review scope, own-PR filter, and ignored-PR rules above.</td>
          </tr>
          <tr>
            <td>
              <code>@infiniview ignore</code>
            </td>
            <td>Skips future scans for that repo + PR number. Cannot currently be undone.</td>
          </tr>
          <tr>
            <td>
              <code>@infiniview help</code>
            </td>
            <td>Replies with the current command list.</td>
          </tr>
        </tbody>
      </table>

      <h2 id="suspension" className="anchor-target">Suspending the GitHub App</h2>
      <p>
        Suspending the installation on GitHub stops its running scans and blocks new scans for the affected repositories, including manual scans and reruns. Unsuspend the installation on GitHub to start scans again.
      </p>

      <h2 id="fix-prs" className="anchor-target">Draft fix pull requests</h2>
      <p>
        Fix pull requests are opt-in per repository. On a code-review finding with a validated fix from a completed or degraded branch scan, open <strong>Draft fix pull request</strong>, enable <strong>Allow draft fix pull requests for</strong> the repository, and choose <strong>Open draft fix pull request</strong>. The GitHub App needs access to the repository.
      </p>
      <p>
        The draft targets the scanned branch and contains the proposed change, a regression test, and a rollback note. Infiniview does not run the test or auto-merge the PR. Review the patch and run the test in CI before merging.
      </p>

      <h2 id="check" className="anchor-target">
        Merge-blocking check
      </h2>
      <p>
        For a PR scan, the check fails when the report contains a blocking <code>critical</code> or <code>high</code> finding after verification or sufficiently confident triage confirmation. Unconfirmed severe findings are capped at medium on the PR. A required failing check blocks merge. <code>medium</code>, <code>low</code>, and <code>info</code> findings are reported but non-blocking.
      </p>

      <h2 id="unsupported" className="anchor-target">
        Unsupported apps
      </h2>
      <p>
        Infiniview v1 supports web applications, terminal user interfaces (TUIs), APIs, backend services, CLIs, packages, and libraries. Native-primary mobile and desktop targets stop in preflight with a <code>blocked</code> run and a recorded reason. A PR check reported as <strong>Unsupported App</strong> has a neutral conclusion when there are no blocking findings. Coverage gaps from skipped runtime testing are tracked in <Link href="/trust">Trust &amp; readiness</Link>.
      </p>
    </DocPage>
  );
}
