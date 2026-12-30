import { docMetadata } from "@/lib/metadata";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { Callout } from "@/components/callout";

export const metadata = docMetadata(
  "/workflow",
  "Follow a scan from the initial trigger through code analysis, sandbox testing and evidence review.",
);

const phases = [
  {
    id: "setup",
    label: "Setup",
    body: "Prepare environment and load configuration.",
  },
  {
    id: "graph-build",
    label: "Graph build",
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
  { id: "pending", label: "pending", body: "The run has been created." },
  { id: "dispatched", label: "dispatched", body: "The run has been sent for processing." },
  { id: "queued", label: "queued", body: "Scan run accepted; waiting for a worker." },
  { id: "running", label: "running", body: "Pipeline in progress; live events stream to the UI." },
  { id: "completed", label: "completed", body: "The run finished. Check the scope and tool results for actual coverage." },
  {
    id: "degraded",
    label: "degraded",
    body: "Pipeline finished with reduced coverage. Findings still persist; trust drops and the run is annotated.",
  },
  {
    id: "blocked",
    label: "blocked",
    body: "A prerequisite or target check prevented the scan from proceeding.",
  },
  { id: "failed", label: "failed", body: "Pipeline could not complete. The run records the error." },
];

export default function WorkflowPage() {
  return (
    <DocPage
      href="/workflow"
      title="Scan workflow"
      description="Follow a scan from its trigger through code analysis, sandbox testing and evidence review."
      toc={[
        { id: "trigger", title: "Triggering a scan run", depth: 2 },
        { id: "phases", title: "Pipeline phases", depth: 2 },
        { id: "index", title: "Tree-sitter and the semantic graph", depth: 2 },
        { id: "diff", title: "Pull request review", depth: 2 },
        { id: "verification", title: "Batched evidence verification", depth: 2 },
        { id: "snapshot", title: "Snapshot rules", depth: 2 },
        { id: "live", title: "Live progress", depth: 2 },
        { id: "statuses", title: "Run statuses", depth: 2 },
        { id: "rerun", title: "Reruns", depth: 2 },
      ]}
    >
      <h2 id="trigger" className="anchor-target">
        Triggering a scan run
      </h2>
      <p>You have four ways to start a scan run:</p>
      <ul>
        <li>
          From the <strong>dashboard</strong>, choose a repo and branch from Reviews to create a review and start its first run.
        </li>
        <li>
          Open a <strong>pull request</strong>, push a change, take it out of draft or reopen it with an unreviewed head commit. The auto-review rules in <Link href="/github">Settings</Link> decide whether Infiniview runs.
        </li>
        <li>
          Post <code>@infiniview review</code> in a <strong>PR comment</strong> if you have permission.
        </li>
        <li>
          Choose <strong>Rerun</strong> in review detail when the prerequisites are met.
        </li>
      </ul>

      <h2 id="phases" className="anchor-target">
        Pipeline phases
      </h2>
      <p>
        The timeline groups work by phase. Some checks can run in parallel. A service can receive API tests without a browser, and library analysis does not require a running website.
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

      <h2 id="index" className="anchor-target">Tree-sitter and the semantic graph</h2>
      <p>
        Tree-sitter builds an abstract syntax tree (AST) for each supported source file.
        The index uses 14 parser families. JavaScript and TypeScript share one, including JSX
        and TSX. The others cover Python, Java, Go, C, C++, C#, Rust, PHP, Ruby, Swift, Kotlin,
        Scala and Dart.
      </p>
      <p>
        The semantic graph connects definitions, imports and calls. Where a framework is
        recognized, the graph can also connect a route to its handler. For example, a change
        to a shared helper can lead the reviewer to a caller in another file. The reviewer
        still needs source evidence before reporting a finding.
      </p>
      <p>
        Dynamic dispatch, unresolved imports, parse failures and indexing limits can leave
        gaps. A missing edge does not prove that a function has no callers. Language support
        for indexing is separate from <Link href="/github#unsupported">runtime target support</Link>.
      </p>

      <h2 id="diff" className="anchor-target">Pull request review</h2>
      <p>
        By default Infiniview also tries to start supported web apps, APIs and services in a sandbox. Libraries receive source analysis without an app launch. If the app fails to start, code review can still finish. Read the coverage details before relying on the result.
      </p>
      <p>
        Use <code>@infiniview review --no-runtime</code> for a source-only review. Neither the default run nor <code>@infiniview review --runtime</code> authorizes <Link href="/configuration#active-testing">active testing</Link>.
      </p>
      <p>
        Infiniview focuses its code review on the diff. It uses
        changed files and lines from the patch, then reads surrounding code as needed.
        Large patches may be shortened in the initial context, and protected files such as
        credential files have their contents withheld.
      </p>
      <p>
        This focus applies to code review. Other checks may still inspect shared dependencies
        or the wider repository. A clean PR result covers the work reported for that run.
      </p>

      <h2 id="verification" className="anchor-target">Batched evidence verification</h2>
      <p>
        Runtime verification groups executable test plans into batches. Depending on the
        run policy, it can expand beyond the first batch when tests produce new evidence.
        An unhealthy app, a time limit or a batch that yields no new evidence can stop expansion.
      </p>
      <p>
        Check each <Link href="/findings#verified">finding’s verification status</Link>.
        A completed batch does not confirm every candidate. For browser evidence, see
        <Link href="/scanners#interaction"> interaction QA and visual checks</Link>.
      </p>

      <h2 id="snapshot" className="anchor-target">
        Snapshot rules
      </h2>
      <p>
        At trigger time, Infiniview merges your dashboard configuration with the repo’s <code>.infiniview.yml</code> and freezes the merged result onto the run. The account owner controls active testing for each repository. Once the snapshot is taken:
      </p>
      <ul>
        <li>Editing dashboard settings affects future scans, not the active run.</li>
        <li>PR configuration comes from the base revision. Changing the file in the PR does not change its own review policy.</li>
        <li><Link href="/safety#secrets">Repository secrets</Link> have separate access checks.</li>
        <li>Check enabled scanner IDs against the <Link href="/scanners">scanner list</Link>.</li>
      </ul>

      <Callout tone="info" title="Adaptive analysis">
        The run has a maximum lifetime of one hour. Check the <Link href="/safety#egress">sandbox limits</Link> when diagnosing an interrupted test.
      </Callout>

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
        A target outside the supported scope can be blocked before a sandbox starts. See <Link href="/github#unsupported">Unsupported apps</Link>.
      </Callout>

      <h2 id="rerun" className="anchor-target">
        Reruns
      </h2>
      <p>
        Rerun is offered from review detail when readiness says the repo is runnable. Readiness checks GitHub access, missing env-var signals, scanner gaps, and replay prerequisites. See <Link href="/trust">Trust &amp; readiness</Link>.
      </p>
    </DocPage>
  );
}
