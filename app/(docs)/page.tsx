import Link from "next/link";
import {
  ArrowRight,
  FileCode2,
  GitBranch,
  Layers3,
  Search,
  Shield,
  ShieldAlert,
} from "lucide-react";
import { DocPage } from "@/components/doc-page";
import { Callout } from "@/components/callout";

const surfaces = [
  {
    icon: FileCode2,
    title: "Reviews",
    body: "Open a review to see its scans. Open latest scan leads to the findings and run details.",
  },
  {
    icon: ShieldAlert,
    title: "Findings",
    body: "Search open findings by title, file, or rule. Filter by Severity, Verification, or Since earlier scans, or open the Suppressed tab.",
  },
  {
    icon: Shield,
    title: "Settings → Scanning",
    body: "Choose scanners and attack agents, set a severity threshold and exclusions, and configure runtime policy.",
  },
  {
    icon: GitBranch,
    title: "Settings",
    body: "GitHub auto-review repos, own-PR filtering, push debounce, encrypted repo secrets, and completion emails.",
  },
  {
    icon: Layers3,
    title: "History",
    body: "Choose Compare on a run to see phase durations, changes from its baseline, coverage gaps, and recommendations.",
  },
  {
    icon: Search,
    title: "Search",
    body: "Press Cmd+K or Ctrl+K to find a review, finding, or workspace page.",
  },
];

export default function IntroPage() {
  return (
    <DocPage
      href="/"
      title="Infiniview docs"
      description="Launch scans, connect GitHub, configure scanners, review forensic findings, and export proof."
      toc={[
        { id: "what-is-infiniview", title: "What is Infiniview", depth: 2 },
        { id: "capabilities", title: "What Infiniview ships", depth: 2 },
        { id: "how-the-docs-are-organized", title: "How the docs are organized", depth: 2 },
        { id: "product-surfaces", title: "Product surfaces", depth: 2 },
        { id: "next", title: "What to read next", depth: 2 },
      ]}
      actions={
        <>
          <Link
            href="/quickstart"
            className="btn-lime gap-1.5 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em]"
          >
            Quickstart <ArrowRight className="h-3 w-3" />
          </Link>
          <Link
            href="/api"
            className="btn-ghost gap-1.5 px-4 py-2.5"
          >
            API reference
          </Link>
        </>
      }
    >

      <h2 id="what-is-infiniview" className="anchor-target">
        What is Infiniview
      </h2>
      <p>
        Infiniview is a security review platform that takes a repository, builds and runs it in a sandbox, and combines static analysis, dependency audits, secret detection, IaC scanning, and runtime agents into one stream of evidence. Each review can accumulate multiple scan runs; each run persists severity, fingerprints, locations, replay artifacts, delta state, and suppression memory so you can decide what to fix without re-deriving context.
      </p>
      <p>
        Use the dashboard or a GitHub pull request to start a review. For programmatic access in development, see <Link href="/agents">agent interfaces</Link>. Settings can live in the dashboard, the repo&rsquo;s <code>.infiniview.yml</code>, or both — repo config wins for overlapping fields, and every scan run freezes the merged settings into a snapshot so changing settings mid-run never affects the active run.
      </p>

      <Callout tone="info">
        These docs cover scan triggers, GitHub automation, scanner and agent configuration, findings, evidence, exports, and the API contract. Infiniview is currently in <strong>early access</strong>. v1 covers web applications, terminal user interfaces (TUIs), APIs, backend services, CLIs, packages, and libraries. Firmware receives source review. Native GUI applications, including mobile, desktop, and game-engine apps, are outside v1 scope.
      </Callout>

      <h2 id="capabilities" className="anchor-target">
        What Infiniview ships
      </h2>
      <p>
        Five capabilities make up a scan. The target determines which checks apply. Each run reports its coverage.
      </p>
      <ul>
        <li>
          <strong>Code review</strong> — reviews changed code for correctness, maintainability, and security-sensitive logic.
        </li>
        <li>
          <strong>Security analysis</strong> — combines static analysis, dependency audits, secret detection, and configuration review across 26 scanners.
        </li>
        <li>
          <strong>Runtime verification</strong> — confirms high-confidence findings against the running application when a safe test target is available.
        </li>
        <li>
          <strong>Browser interaction testing</strong> — exercises reachable user flows and records evidence for broken or risky behavior.
        </li>
        <li>
          <strong>Evidence packages</strong> — collects reproducible context, affected locations, and remediation guidance for confirmed issues.
        </li>
      </ul>
      <p>
        On pull requests, a runtime-verified or triage-confirmed critical or high finding can fail the GitHub check. Repository rules determine whether that check blocks merge. See <Link href="/findings#severity">Severity &amp; merge blocking</Link>.
      </p>

      <h2 id="how-the-docs-are-organized" className="anchor-target">
        How the docs are organized
      </h2>
      <ul>
        <li>
          <strong>Get started</strong> walks first-time operators from sign-in to a proof bundle.
        </li>
        <li>
          <strong>Operate</strong> covers the scan lifecycle, GitHub automation rules, and the configuration model.
        </li>
        <li>
          <strong>Tooling</strong> lists the available scanners and runtime agents.
        </li>
        <li>
          <strong>Findings &amp; proof</strong> explains evidence shape, trust scoring, readiness, and exports.
        </li>
        <li>
          <strong>Reference</strong> contains the API reference, troubleshooting guide, glossary, and operator FAQ.
        </li>
      </ul>

      <h2 id="product-surfaces" className="anchor-target">
        Product surfaces
      </h2>
      <p>
        The dashboard is split into a small number of named surfaces. Most operator tasks happen in one of these — the rest of the docs assume you&rsquo;ve seen them.
      </p>
      <div className="not-prose grid gap-px border border-border bg-border sm:grid-cols-2">
        {surfaces.map((s) => (
          <div key={s.title} className="bg-bg-card p-5">
            <s.icon className="mb-3 h-3.5 w-3.5 text-lime" />
            <div className="text-[14px] font-bold tracking-[-0.02em]">{s.title}</div>
            <p className="mt-1.5 text-[13px] leading-relaxed text-text-secondary">{s.body}</p>
          </div>
        ))}
      </div>

      <h2 id="next" className="anchor-target">
        What to read next
      </h2>
      <ul>
        <li>
          <Link href="/quickstart">Quickstart</Link> if you haven&rsquo;t connected GitHub or run your first scan yet.
        </li>
        <li>
          <Link href="/workflow">Scan workflow</Link> for the trigger-to-proof lifecycle and what the snapshot freezes.
        </li>
        <li>
          <Link href="/github">GitHub automation</Link> for PR triggers, installation suspension, and opt-in draft fix pull requests.
        </li>
        <li>
          <Link href="/scanners#quantum-readiness">Quantum Readiness</Link> for cryptographic exposure, and <Link href="/workflow#stop">Stopping a scan and billing</Link> for the model-call cutoff.
        </li>
      </ul>
    </DocPage>
  );
}
