import type { Metadata } from "next";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";

export const metadata: Metadata = {
  title: "Operator FAQ",
  description: "Short answers for real scan decisions.",
};

const faqs = [
  {
    q: "What does verified mean?",
    a: (
      <>
        The issue was confirmed through runtime or interaction testing. It’s stronger than an unverified static hit, but you should still inspect the evidence and trust context before prioritizing work. See <Link href="/findings#verified">Findings &amp; evidence</Link>.
      </>
    ),
  },
  {
    q: "Which severities block merge?",
    a: (
      <>
        Critical and high findings can fail the PR check after runtime verification or sufficiently confident triage confirmation. Required checks can block merge. <code>medium</code>, <code>low</code>, and <code>info</code> are reported but non-blocking. See <Link href="/findings#severity">Severity &amp; merge blocking</Link>.
      </>
    ),
  },
  {
    q: "What is a degraded scan?",
    a: (
      <>
        A scan that completed with limited coverage. Findings still persist, but trust drops and the run should be reviewed for skipped scanners, coverage gaps, missing secrets, or sandbox limitations. See <Link href="/trust#degraded">Trust &amp; readiness</Link>.
      </>
    ),
  },
  {
    q: "What apps does Infiniview support?",
    a: (
      <>
        Web applications, terminal user interfaces (TUIs), APIs, backend services, CLIs, packages, and libraries. Native-primary mobile and desktop apps are blocked during preflight. Browser interaction testing requires a browser-accessible surface.
      </>
    ),
  },
  {
    q: "How do suppressions work?",
    a: (
      <>
        Suppressions are fingerprint-based. <strong>Repo</strong> scope hides the finding only for that repository. <strong>User</strong> scope applies across that user’s matching findings, regardless of repo. An observation-specific match takes precedence over a fingerprint-only rule. Deleting a rule preserves finding history.
      </>
    ),
  },
  {
    q: "Where should I configure secrets?",
    a: (
      <>
        Open <strong>Settings → Environment variables</strong> and choose <strong>Add Environment Variable</strong>. Select the repository and use a limited-permission staging credential. See <Link href="/configuration#secrets">Repo secrets</Link>.
      </>
    ),
  },
  {
    q: "Can I use repo config instead of dashboard config?",
    a: (
      <>
        Yes. Add <code>.infiniview.yml</code> at the repo root for scanner, threshold, exclusion, runtime-agent, timeout, plan, and evidence-detail overrides. Repo config wins for overlapping fields. See <Link href="/configuration">Configuration</Link>.
      </>
    ),
  },
  {
    q: "Why didn’t Infiniview scan my pull request?",
    a: (
      <>
        Most common reasons: the PR is still in draft, the GitHub App is suspended or the repository is switched off in Automation, Only pull requests I open is enabled and the PR was opened by another author, the PR was previously ignored with <code>@infiniview ignore</code>, or the synchronize event landed inside the push debounce window.
      </>
    ),
  },
  {
    q: "Who can run @infiniview commands?",
    a: (
      <>
        GitHub users with effective <code>write</code>, <code>maintain</code>, or <code>admin</code> permission. Comments from anyone else are ignored.
      </>
    ),
  },
  {
    q: "How do I watch a scan in progress?",
    a: (
      <>
        Open the run from review detail. The page streams updates over Server-Sent Events at <code>/api/scan-runs/{`{id}`}/live</code>. For one-shot polling there’s also <code>/api/scan-runs/{`{id}`}/progress</code>.
      </>
    ),
  },
  {
    q: "When does billing stop?",
    a: <>Billing ends when the stop request arrives. Only model calls completed before that point are billable. Calls still in flight are excluded. See <Link href="/workflow#stop">Stopping a scan and billing</Link>.</>,
  },
  {
    q: "Can a scan open a fix pull request?",
    a: <>Enable draft fix pull requests for the repository and request one from an eligible finding. The draft includes a regression test and rollback instructions. You decide whether to merge. See <Link href="/github#fix-prs">Draft fix pull requests</Link>.</>,
  },
  {
    q: "How long do scans take?",
    a: (
      <>
        There is no fixed end-to-end scan timeout. A running scan becomes stale after 60 minutes without progress. Phase B has a 9-minute budget. See <Link href="/workflow#duration">Scan workflow</Link> for how these limits apply.
      </>
    ),
  },
  {
    q: "Can I run Infiniview on private repositories?",
    a: (
      <>
        Yes. Grant the GitHub App access to the private repository when you install or manage it on GitHub.
      </>
    ),
  },
  {
    q: "How are repo secrets stored?",
    a: (
      <>
        Encrypted at rest with AES-256-GCM. Listing endpoints return key names and metadata only — values are never returned. Saved variables are scoped to the repository. Sandboxes are ephemeral and torn down at the end of each run.
      </>
    ),
  },
  {
    q: "Does Infiniview support monorepos?",
    a: (
      <>
        Yes. When starting a review, open <strong>Options → Scan only these paths</strong> to limit reported findings to specific paths. Leave the field empty for a full repository scan.
      </>
    ),
  },
  {
    q: "Can I run Infiniview from CI without the GitHub App?",
    a: (
      <>
        GitHub pull request events and commands require the GitHub App. The dashboard review API uses a signed-in session. For agent integrations in development, see <Link href="/auth">agent authentication</Link> and <Link href="/agents#reviews">public-repository scans</Link>.
      </>
    ),
  },
  {
    q: "Can I see the full list of changes between two scans?",
    a: (
      <>
        Yes. <code>GET /api/scan-runs/{`{id}`}/compare</code> returns baseline counts plus delta movement (new, recurring, regressed, fixed, suppressed) for the run versus the previous successful scan on the same target. In <strong>History</strong>, choose <strong>Compare</strong> on a run to open <strong>Compared with its baseline run</strong>.
      </>
    ),
  },
  {
    q: "How do I bulk-export everything?",
    a: (
      <>
        Use <code>GET /api/security-findings/export?scope=all</code>. The backlog export streams CSV across active and archived runs. For per-run dumps, <code>GET /api/scan-runs/{`{id}`}/csv</code> is available once the run reaches a terminal status. See <Link href="/exports">Exports &amp; bundles</Link>.
      </>
    ),
  },
];

export default function FaqPage() {
  return (
    <DocPage
      href="/faq"
      title="Operator FAQ"
      description="Short answers for real scan decisions."
      toc={[]}
    >
      {faqs.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </DocPage>
  );
}
