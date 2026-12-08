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
        <code>critical</code> and <code>high</code> findings cause the PR check to fail. <code>medium</code>, <code>low</code>, and <code>info</code> are reported but non-blocking. See <Link href="/findings#severity">Severity &amp; merge blocking</Link>.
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
        Web applications, APIs, and backend services. Native mobile and desktop apps are out of scope for v1. Scans against unsupported repositories finish in a <strong>blocked</strong> state with an <strong>Unsupported App</strong> message — the PR check completes neutrally instead of returning a misleading pass.
      </>
    ),
  },
  {
    q: "How do suppressions work?",
    a: (
      <>
        Suppressions are fingerprint-based. <strong>Repo</strong> scope hides the finding only for that repository. <strong>User</strong> scope applies across that user’s matching findings, regardless of repo. When multiple suppressions match the same fingerprint, the most recent one wins. Deleting the suppression restores the finding presentation without touching history.
      </>
    ),
  },
  {
    q: "Where should I configure secrets?",
    a: (
      <>
        Repo secrets live under <strong>Settings &gt; Environment Secrets</strong>. Storage is currently limited: new secrets can’t be saved and existing entries are not used by scans, so use non-secret test defaults for runtime coverage for now. See <Link href="/configuration#secrets">Repo secrets</Link>.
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
    q: "Can I validate .infiniview.yml in CI?",
    a: (
      <>
        Yes. <code>POST /api/validate-infiniview-yml</code> is unauthenticated. POST <code>{`{ "yaml": "..." }`}</code> and you’ll get <code>{`{ valid, errors }`}</code> back.
      </>
    ),
  },
  {
    q: "Why didn’t Infiniview scan my pull request?",
    a: (
      <>
        Most common reasons: the PR is still in draft, the repo isn’t in the auto-review allowlist, own-PR-only is enabled and the PR was opened by another author, the PR was previously ignored with <code>@infiniview ignore</code>, or the synchronize event landed inside the push debounce window.
      </>
    ),
  },
  {
    q: "Who can run @infiniview commands?",
    a: (
      <>
        Owners, members, or collaborators on the repository, or users with <code>write</code>, <code>maintain</code>, or <code>admin</code> permission. Comments from anyone else are ignored.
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
    q: "How long do scans take?",
    a: (
      <>
        Budgets adapt to the size and complexity of the repo. The wall-clock cap is one hour; smaller repositories typically finish well under that. The configured wall-clock setting acts as a floor.
      </>
    ),
  },
  {
    q: "Can I run Infiniview on private repositories?",
    a: (
      <>
        Yes. The GitHub App only has access to the repositories you explicitly install it on. Private and public repositories work identically.
      </>
    ),
  },
  {
    q: "How are repo secrets stored?",
    a: (
      <>
        Encrypted at rest with AES-256-GCM. Listing endpoints return key names and metadata only — values are never returned. Existing entries are not currently used by scans, and new secrets can’t be saved until isolated runtime injection is available. Sandboxes are ephemeral and torn down at the end of each run.
      </>
    ),
  },
  {
    q: "Does Infiniview support monorepos?",
    a: (
      <>
        Yes. Scope a scan to a subpath via <code>exclude_paths</code> in <code>.infiniview.yml</code>, or rely on default scanners to walk the tree. For very large monorepos, lower <code>max_plans</code> and tighten exclusions to stay within the wall-clock cap.
      </>
    ),
  },
  {
    q: "Can I run Infiniview from CI without the GitHub App?",
    a: (
      <>
        Validation is available without the App — <code>POST /api/validate-infiniview-yml</code> is unauthenticated and safe to call from CI. Triggering a full scan still requires the GitHub App on the target repo or a manual scan launched from the dashboard.
      </>
    ),
  },
  {
    q: "What happens to data after I cancel?",
    a: (
      <>
        Reviews, runs, findings, and proof bundles remain readable through the retention window listed on your plan. New scans can&rsquo;t be launched after cancellation takes effect. See <Link href="/billing">Billing &amp; plans</Link>.
      </>
    ),
  },
  {
    q: "Can I see the full list of changes between two scans?",
    a: (
      <>
        Yes. <code>GET /api/scan-runs/{`{id}`}/compare</code> returns baseline counts plus delta movement (new, recurring, regressed, fixed, suppressed) for the run versus the previous successful scan on the same target. The dashboard&rsquo;s Compare panel renders the same data.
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
