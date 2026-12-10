import type { Metadata } from "next";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { Callout } from "@/components/callout";

export const metadata: Metadata = {
  title: "Scan workflow",
  description:
    "From trigger to proof bundle. Every scan run moves through the same pipeline whether it was launched from the dashboard or a pull request.",
};

const phases = [
  {
    id: "setup",
    label: "Setup",
    body: "Prepare environment and load configuration.",
  },
  {
    id: "graph-build",
    label: "Graph Build",
    body: "Parse the codebase and build the security knowledge graph.",
  },
  {
    id: "scanning",
    label: "Scanning",
    body: "Run security scanners against the codebase.",
  },
  {
    id: "analysis",
    label: "Analysis",
    body: "Analyze code changes and correlate findings.",
  },
  {
    id: "review",
    label: "Review",
    body: "Review code for quality and security issues.",
  },
  {
    id: "testing",
    label: "Testing",
    body: "Test application flows and interactions in a sandboxed browser when supported.",
  },
  {
    id: "reporting",
    label: "Report",
    body: "Generate the findings report and recommendations.",
  },
];

const statuses = [
  { id: "pending", label: "pending", body: "Waiting to enter the queue." },
  { id: "dispatched", label: "dispatched", body: "The background execution provider accepted the run." },
  { id: "cleanup-pending", label: "cleanup-pending", body: "Sandbox cleanup is in progress." },
  { id: "queued", label: "queued", body: "Scan run accepted; waiting for a worker." },
  { id: "running", label: "running", body: "Pipeline in progress; live events stream to the UI." },
  { id: "completed", label: "completed", body: "Pipeline completed. Inspect coverage for the scope and checks that ran." },
  {
    id: "degraded",
    label: "degraded",
    body: "Pipeline finished with reduced coverage. Findings still persist; trust drops and the run is annotated.",
  },
  {
    id: "blocked",
    label: "blocked",
    body: "Pipeline stopped before scanning. Most common cause: the repository isn’t a supported app type — for example, its primary target is a native mobile or desktop app.",
  },
  { id: "failed", label: "failed", body: "Pipeline could not complete, or the run was stopped by the user. The run records the error." },
];

export default function WorkflowPage() {
  return (
    <DocPage
      href="/workflow"
      title="Scan workflow"
      description="From trigger to proof bundle. Every scan run moves through the same pipeline whether it was launched from the dashboard or a pull request."
      toc={[
        { id: "trigger", title: "Triggering a scan run", depth: 2 },
        { id: "phases", title: "Pipeline phases", depth: 2 },
        { id: "snapshot", title: "Snapshot rules", depth: 2 },
        { id: "duration", title: "Scan duration", depth: 2 },
        { id: "live", title: "Live progress", depth: 2 },
        { id: "statuses", title: "Run statuses", depth: 2 },
        { id: "stop", title: "Stopping a scan and billing", depth: 2 },
        { id: "rerun", title: "Reruns", depth: 2 },
      ]}
    >
      <h2 id="trigger" className="anchor-target">
        Triggering a scan run
      </h2>
      <p>You have four ways to start a scan run:</p>
      <ul>
        <li>
          <strong>Dashboard</strong> — choose <strong>New review</strong>, select a repository and branch, then choose <strong>Start scan</strong>.
        </li>
        <li>
          <strong>Pull request</strong> — open a PR or move it from draft to ready. The auto-review rules in Settings decide whether Infiniview runs — see <Link href="/github">GitHub automation</Link>.
        </li>
        <li>
          <strong>PR comment</strong> — post <code>@infiniview review</code> on a PR you’re trusted on.
        </li>
        <li>
          <strong>Rerun</strong> — choose <strong>Run again</strong> on the review to open the scan&rsquo;s rerun controls.
        </li>
      </ul>

      <h2 id="phases" className="anchor-target">
        Pipeline phases
      </h2>
      <p>
        The dashboard timeline labels each phase. Most scans pass through every phase; runtime testing is skipped when the sandbox can’t build and run the repository.
      </p>

      <div className="not-prose mt-6 grid gap-px border border-border bg-border">
        {phases.map((p, i) => (
          <div key={p.id} className="grid bg-bg md:grid-cols-[110px_180px_1fr]">
            <div className="border-b border-border p-5 md:border-b-0 md:border-r">
              <div className="font-mono text-[10.5px] text-text-muted">[{String(i + 1).padStart(2, "0")}]</div>
            </div>
            <div className="border-b border-border p-5 md:border-b-0 md:border-r">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-lime">{p.label}</div>
            </div>
            <p className="p-5 text-[13.5px] leading-relaxed text-text-secondary">{p.body}</p>
          </div>
        ))}
      </div>

      <h2 id="snapshot" className="anchor-target">
        Snapshot rules
      </h2>
      <p>
        When capturing a new configuration snapshot, Infiniview merges your dashboard configuration with the repo’s <code>.infiniview.yml</code> and freezes the merged result onto the run. Repo config wins for overlapping fields. Once the snapshot is taken:
      </p>
      <ul>
        <li>Editing dashboard settings affects future scans, not the active run.</li>
        <li>A new review of the updated branch picks up changes to <code>.infiniview.yml</code>.</li>
        <li>Unknown or stale scanner IDs in your snapshot are auto-reconciled against the current scanner manifest.</li>
      </ul>

      <h2 id="duration" className="anchor-target">Scan duration</h2>
      <p>
        The scan pipeline sets no fixed deadline from start to finish. A running scan is considered stale after 60 minutes without a progress update. Phase B, which runs analysis and testing, has a separate maximum wall-clock budget of 9 minutes (540,000 ms). Setup, finalization, and retries also contribute to elapsed time.
      </p>

      <h2 id="live" className="anchor-target">
        Live progress
      </h2>
      <p>
        While a scan is in progress, the run detail page streams updates over Server-Sent Events. The stream emits an initial snapshot, incremental events, and a final snapshot when the run reaches a terminal status.
      </p>
      <pre><code>{`GET /api/scan-runs/{id}/live      # text/event-stream
GET /api/scan-runs/{id}/progress  # one-shot status poll`}</code></pre>

      <h2 id="statuses" className="anchor-target">
        Run statuses
      </h2>
      <table>
        <thead>
          <tr>
            <th>Status</th>
            <th>Meaning</th>
          </tr>
        </thead>
        <tbody>
          {statuses.map((s) => (
            <tr key={s.id}>
              <td>
                <code>{s.label}</code>
              </td>
              <td>{s.body}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Callout tone="warn" title="Unsupported apps">
        Infiniview v1 supports web applications, terminal user interfaces (TUIs), APIs, backend services, CLIs, packages, and libraries. A native-primary mobile or desktop target is blocked during preflight. The run records the reason. See <Link href="/github#unsupported">GitHub automation</Link>.
      </Callout>

      <h2 id="stop" className="anchor-target">Stopping a scan and billing</h2>
      <p>
        On a live scan, choose <strong>Stop scan</strong> and confirm. Billing ends when Infiniview receives the stop request. Only model calls completed before that instant are billable. Calls still in flight at the cutoff incur no customer charge, even if they finish while the sandbox is shutting down.
      </p>

      <h2 id="rerun" className="anchor-target">
        Reruns
      </h2>
      <p>
        Choose <strong>Run again</strong> on the review, then inspect <strong>Environment</strong> on the scan for GitHub access, scanner coverage, and replay readiness — see <Link href="/trust">Trust &amp; readiness</Link>.
      </p>
    </DocPage>
  );
}
