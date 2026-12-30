import { docMetadata } from "@/lib/metadata";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { Callout } from "@/components/callout";

export const metadata = docMetadata(
  "/github",
  "Learn which GitHub events start a scan, when Infiniview skips a pull request and how to group rapid pushes.",
);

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
        { id: "check", title: "Merge-blocking check", depth: 2 },
        { id: "unsupported", title: "Unsupported apps", depth: 2 },
      ]}
    >
      <h2 id="events" className="anchor-target">
        Events that can trigger
      </h2>
      <p>
        Infiniview checks non-draft pull requests when you open them, push a commit, mark them ready for review or reopen them. Reopening a PR skips a commit that already has a review.
      </p>
      <p>
        For a fork, both the PR author and the person who triggered the event need write access to the upstream repository for automatic review. A maintainer can request a review with a <Link href="#commands">trusted comment</Link>.
      </p>
      <p>
        By default, a review checks the diff and tries to run supported apps in an isolated sandbox. Libraries receive source checks. If setup fails, check the report for what ran and which runtime checks were skipped.
      </p>
      <pre><code>{`POST /api/github/webhook   # GitHub-signed webhook receiver`}</code></pre>
      <Callout tone="info">
        The webhook receiver verifies the <code>X-Hub-Signature-256</code> HMAC signature and rejects unsigned requests. Deliveries are idempotent by <code>X-GitHub-Delivery</code>. Infiniview retries interrupted deliveries and checks the current commit before acting on a delayed event.
      </Callout>

      <h2 id="scope" className="anchor-target">
        Auto-review scope
      </h2>
      <p>
        Settings can limit automation to specific repositories. Leaving the repo list empty means the installation can run with default settings against any installed repo.
      </p>

      <Callout tone="info">
        Settings &gt; Repositories controls the auto-review allowlist. The list is per-installation, so different orgs see different scopes.
      </Callout>

      <h2 id="own-prs" className="anchor-target">
        Own PRs only
      </h2>
      <p>
        When enabled, Infiniview compares the pull request author to your connected GitHub username and skips PRs by other authors. Useful for solo developers who only want to review their own work.
      </p>

      <h2 id="debounce" className="anchor-target">
        Push debounce
      </h2>
      <p>
        <code>synchronize</code> events that land inside the configured debounce window are coalesced, so a burst of commits doesn’t start redundant scans. The window applies per PR. Defaults: debounce off, 10-minute window when enabled. The window can be set to any value between 1 and 120 minutes.
      </p>

      <p>
        A new push can update a queued scan or replace an older run. Check the commit SHA in the review. <strong>Replaced</strong> means a newer commit took its place. If two queued revisions conflict, Infiniview asks GitHub which one is current before dispatch.
      </p>

      <h2 id="ignored" className="anchor-target">
        Ignored PRs
      </h2>
      <p>
        <code>@infiniview ignore</code> stores an installation-level skip for that repo and pull request number. Future synchronize events on that PR will not trigger auto-review until the suppression is cleared.
      </p>

      <h2 id="commands" className="anchor-target">
        Trusted commands
      </h2>
      <p>
        These commands require effective repository access of <code>write</code>, <code>maintain</code>, or <code>admin</code> permission. Comments from anyone else are ignored.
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
            <td>Reviews the current PR and tries to run the app.</td>
          </tr>
          <tr>
            <td><code>@infiniview review --no-runtime</code></td>
            <td>Reviews source only for this request.</td>
          </tr>
          <tr>
            <td><code>@infiniview review --runtime</code></td>
            <td>Requests runtime checks for this review. The owner’s <Link href="/configuration#active-testing">active testing</Link> permissions still apply.</td>
          </tr>
          <tr>
            <td>
              <code>@infiniview ignore</code>
            </td>
            <td>Skips future auto-reviews for that repo + PR number.</td>
          </tr>
          <tr>
            <td>
              <code>@infiniview help</code>
            </td>
            <td>Replies with the current command list.</td>
          </tr>
        </tbody>
      </table>

      <h2 id="check" className="anchor-target">
        Merge-blocking check
      </h2>
      <p>
        A <code>critical</code> or <code>high</code> finding fails the PR check. GitHub enforces the result when the repository requires that check. See <Link href="/workflow#diff">PR review</Link> for how the diff guides analysis.
      </p>

      <h2 id="unsupported" className="anchor-target">
        Unsupported apps
      </h2>
      <p>
        Web apps, APIs, backend services and libraries are eligible. Preflight can block native desktop and mobile apps, firmware and CLI-only projects. A supported web or service component in a mixed repository may still qualify. Check <Link href="/trust">coverage</Link> to see which runtime tests ran.
      </p>
    </DocPage>
  );
}
