import type { Metadata } from "next";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";

export const metadata: Metadata = {
  title: "Product surfaces",
  description:
    "The dashboard is split into a small number of named surfaces. Most operator tasks happen in one of these.",
};

export default function SurfacesPage() {
  return (
    <DocPage
      href="/surfaces"
      title="Product surfaces"
      description="The dashboard is split into a small number of named surfaces. Most operator tasks happen in one of these."
      toc={[
        { id: "reviews", title: "Reviews", depth: 2 },
        { id: "findings", title: "Findings", depth: 2 },
        { id: "security", title: "Settings → Scanning", depth: 2 },
        { id: "settings", title: "Settings", depth: 2 },
        { id: "scan-history", title: "Scan history", depth: 2 },
        { id: "run-detail", title: "Scan run detail", depth: 2 },
        { id: "command-palette", title: "Search", depth: 2 },
      ]}
    >
      <h2 id="reviews" className="anchor-target">
        Reviews
      </h2>
      <p>
        The default landing surface at <code>/</code>. Open a review to see its <strong>Scans</strong>. Choose <strong>Open latest scan</strong> for results or <strong>Run again</strong> for rerun options. Active runs poll for status every few seconds while you watch.
      </p>

      <h2 id="findings" className="anchor-target">
        Findings
      </h2>
      <p>
        At <code>/findings</code>. The cross-review backlog. The <strong>Open</strong> tab has Search, Severity, Verification, Since earlier scans, and Sort controls. The <strong>Suppressed</strong> tab lists active suppressions. Selecting a finding opens identity, location, evidence, replay, and bundle access.
      </p>

      <h2 id="security" className="anchor-target">
        Settings → Scanning
      </h2>
      <p>
        At <code>/settings#scanning</code>. Under <strong>Scan configuration</strong>, choose scanners and attack agents. <strong>Scan policy</strong> controls the severity threshold, exclusions, per-agent timeout, and evidence detail. Saved values become dashboard defaults at scan launch — see <Link href="/configuration">Configuration</Link>.
      </p>

      <h2 id="settings" className="anchor-target">
        Settings
      </h2>
      <p>At <code>/settings</code>. Connection state and automation preferences:</p>
      <ul>
        <li>Automation → Repository auto-review controls which installed repositories get automatic scans.</li>
        <li>Only pull requests I open — restricts auto-review to PRs authored by your connected GitHub account.</li>
        <li>Wait for pushes to stop before scanning — collapses bursts of <code>synchronize</code> events. Range 1–120 minutes.</li>
        <li>Environment variables — save and manage values for a repository. See <Link href="/configuration#secrets">Repo secrets</Link>.</li>
        <li>Email on scan completion.</li>
        <li>Data and privacy — manage usage analytics and product improvement preferences.</li>
        <li>Account — view your weekly scan allowance, use Support and feedback, or manage account deletion.</li>
      </ul>

      <h2 id="scan-history" className="anchor-target">
        Scan history
      </h2>
      <p>
        Choose <strong>History</strong> to open <code>/scan-history</code>. Choose <strong>Compare</strong> on a run to see phase durations, scanners, baseline changes, coverage gaps, and recommendations. Useful when triaging a degraded scan or deciding whether to rerun.
      </p>

      <h2 id="run-detail" className="anchor-target">
        Scan run detail
      </h2>
      <p>
        At <code>/runs/&#123;id&#125;</code>. The scan shows its status, source branch and revision, timestamps, and live progress while running. Once results are available, inspect findings and choose Export findings (CSV). Eligible runs also show <strong>Overview</strong>, <strong>Environment</strong>, and <Link href="/scanners#quantum-readiness">Quantum Readiness</Link>.
      </p>

      <h2 id="command-palette" className="anchor-target">
        Search
      </h2>
      <p>
        Choose <strong>Search</strong> or press <kbd>Cmd</kbd> <kbd>K</kbd> (or <kbd>Ctrl</kbd> <kbd>K</kbd>) to open <strong>Search Infiniview</strong>. Search for a review, a finding, or one of the workspace pages: Reviews, Findings, History, and Settings.
      </p>
    </DocPage>
  );
}
