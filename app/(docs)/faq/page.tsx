import { docMetadata } from "@/lib/metadata";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";

export const metadata = docMetadata(
  "/faq",
  "Find answers about verified findings, severity levels, merge decisions and scan coverage.",
);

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
        Web applications, backend services, APIs and libraries. Browser interaction tests need a reachable UI. See <Link href="/github#unsupported">target limits</Link>.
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
        Use <Link href="/configuration#secrets">repository variables in Settings</Link>. Sensitive values are restricted to eligible private application runs.
      </>
    ),
  },
  {
    q: "Can I use repo config instead of dashboard config?",
    a: (
      <>
        Yes. Use <code>.infiniview.yml</code> to adjust supported settings. Only the account owner can authorize <Link href="/configuration#active-testing">active testing</Link> in the dashboard. The file can turn it off.
      </>
    ),
  },
  {
    q: "Which configuration applies to a PR?",
    a: (
      <>
        Infiniview reads the file from the base commit. A change to the file in the PR cannot change the policy for that review.
      </>
    ),
  },
  {
    q: "Does a pull request review run my app?",
    a: (
      <>
        Yes, when the project has a supported app or service. Infiniview tries to start it in a sandbox by default. Libraries get source analysis. Use <code>@infiniview review --no-runtime</code> for source only. If startup fails, check coverage to see what the review could verify.
      </>
    ),
  },
  {
    q: "Why didn’t Infiniview scan my pull request?",
    a: (
      <>
        Check draft status, repository access, auto-review filters and ignored PRs. A push may update an existing queued run. Reopening a reviewed commit skips another review. On forks, both the author and event sender need upstream write access for automatic review. See <Link href="/github">GitHub automation</Link>.
      </>
    ),
  },
  {
    q: "Who can run @infiniview commands?",
    a: (
      <>
        Users with <code>write</code>, <code>maintain</code>, or <code>admin</code> permission. Comments from anyone else are ignored.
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
        Scan duration depends on setup, scope and runtime testing. The maximum run lifetime is one hour.
      </>
    ),
  },
  {
    q: "Can I run Infiniview on private repositories?",
    a: (
      <>
        Yes. Grant the GitHub App access to the private repositories you want it to review.
      </>
    ),
  },
  {
    q: "How are repo secrets stored?",
    a: (
      <>
        Infiniview encrypts values at rest with AES-256-GCM. The listing returns names and metadata. See <Link href="/safety#secrets">how access works</Link>.
      </>
    ),
  },
  {
    q: "Does Infiniview support monorepos?",
    a: (
      <>
        Yes. Select files or directories to limit which findings are reported. Shared code outside those paths can still supply context. See <Link href="/trust#scope">partial scope</Link>.
      </>
    ),
  },
  {
    q: "Do I need the GitHub App?",
    a: (
      <>
        For automatic PR reviews, install the GitHub App. For a manual review, connect GitHub and select a repository you can access in Reviews. For agent integrations in development, see <Link href="/auth">agent authentication</Link> and <Link href="/agents#reviews">public-repository scans</Link>.
      </>
    ),
  },
  {
    q: "What happens when pricing launches?",
    a: (
      <>
        Early Access accounts move to Free automatically. Both <Link href="/billing">plans</Link> include five scans per week.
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
