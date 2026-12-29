import { docMetadata } from "@/lib/metadata";
import Link from "next/link";
import {
  ArrowRight,
  FileCode2,
  GitBranch,
  Layers3,
  ShieldAlert,
} from "lucide-react";
import { DocPage } from "@/components/doc-page";
import { Callout } from "@/components/callout";

const surfaces = [
  {
    icon: FileCode2,
    title: "Reviews",
    body: "Default dashboard view for recent reviews, selected review detail, story insights, readiness, and reruns.",
  },
  {
    icon: ShieldAlert,
    title: "Findings",
    body: "Backlog across reviews with severity, source, exploitability, delta, category, suppression, and search filters.",
  },
  {
    icon: Layers3,
    title: "History",
    body: "Run timeline with phase durations, scanner coverage, compare counts, trust score, gaps, and recommendations.",
  },
  {
    icon: GitBranch,
    title: "Settings",
    body: "Manage GitHub automation, repository variables and your weekly scan allowance.",
  },
];

export const metadata = docMetadata(
  "/",
  "GitHub pull request reviews and scans",
  "Learn how to connect GitHub, run a scan, review findings and export evidence with Infiniview.",
);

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
        Infiniview reviews code changes and checks web apps, services, APIs and libraries. A review groups runs for the same target. Open a run to see what changed, which checks ran and what evidence supports each finding.
      </p>
      <p>
        Start from the dashboard or a GitHub pull request. Each run keeps a <Link href="/configuration">configuration snapshot</Link> so you can see which settings applied.
      </p>

      <Callout tone="info">
        Infiniview is in early access. See <Link href="/billing">Billing &amp; plans</Link> for the weekly scan allowance.
      </Callout>

      <h2 id="capabilities" className="anchor-target">
        What Infiniview ships
      </h2>
      <p>
        The target and available evidence determine which checks can run. Review the <Link href="/trust">coverage gaps</Link> before drawing conclusions.
      </p>
      <ul>
        <li>
          <strong>Code review</strong> checks changed code for correctness, maintainability, and security-sensitive logic.
        </li>
        <li>
          <strong>Security analysis</strong> combines static analysis, dependency audits, secret detection, and configuration review across 26 scanners.
        </li>
        <li>
          <strong>Runtime verification</strong> confirms high-confidence findings against the running application when a safe test target is available.
        </li>
        <li>
          <strong>Browser interaction testing</strong> exercises reachable user flows and records evidence for broken or risky behavior.
        </li>
        <li>
          <strong>Evidence packages</strong> collect reproducible context, affected locations, and remediation guidance for confirmed issues.
        </li>
      </ul>
      <p>
        A <Link href="/github#check">GitHub check</Link> can block a merge when required by repository rules. See <Link href="/safety">Agent &amp; sandbox safety</Link> for how runs handle untrusted content and customer secrets.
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
          <strong>Agent access</strong> covers <Link href="/auth">agent authentication</Link> and the <Link href="/agents">agent interfaces</Link> in development for early access.
        </li>
        <li>
          <strong>Reference</strong> contains the dashboard API contract and the operator FAQ.
        </li>
      </ul>

      <h2 id="product-surfaces" className="anchor-target">
        Product surfaces
      </h2>
      <p>
        Use <kbd>⌘K</kbd> to search the <Link href="/surfaces">workspace</Link>. Its four destinations are available in both light and dark themes.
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
          <Link href="/github">GitHub automation</Link> for PR triggers, debounce, and trusted bot commands.
        </li>
        <li>
          <Link href="/api">API reference</Link> if you&rsquo;re scripting around the dashboard.
        </li>
      </ul>
    </DocPage>
  );
}
