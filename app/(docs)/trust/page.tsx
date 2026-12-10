import type { Metadata } from "next";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { Callout } from "@/components/callout";

export const metadata: Metadata = {
  title: "Compare, trust & readiness",
  description:
    "Find baseline changes and coverage in History, and check rerun readiness on the scan.",
};

export default function TrustPage() {
  return (
    <DocPage
      href="/trust"
      title="Compare, trust & readiness"
      description="Find baseline changes and coverage in History, and check rerun readiness on the scan."
      toc={[
        { id: "compare", title: "Compare", depth: 2 },
        { id: "trust", title: "Trust", depth: 2 },
        { id: "labels", title: "Trust labels", depth: 2 },
        { id: "readiness", title: "Readiness", depth: 2 },
        { id: "degraded", title: "Degraded scans", depth: 2 },
      ]}
    >
      <h2 id="compare" className="anchor-target">
        Compare
      </h2>
      <p>
        In <strong>History</strong>, choose <strong>Compare</strong> on a run. <strong>Compared with its baseline run</strong> shows changes since the prior comparable scan. It surfaces baseline counts plus delta movement (<code>new</code>, <code>recurring</code>, <code>regressed</code>, <code>fixed</code>, <code>suppressed</code>) so you can read churn at a glance.
      </p>
      <pre><code>{`GET /api/scan-runs/{id}/compare`}</code></pre>

      <h2 id="trust" className="anchor-target">
        Trust
      </h2>
      <p>In the expanded History row, <strong>Coverage</strong> shows gaps and recommendations. The trust API also returns:</p>
      <ul>
        <li>Score (0–100) and label.</li>
        <li>Verification mix — verified, unverified, and untested findings.</li>
        <li>Skipped scanners and the reason each was skipped.</li>
        <li>Replay readiness for runtime-discovered issues.</li>
        <li>Coverage gaps (missing credentials, sandbox limits, build failures).</li>
        <li>Recommended follow-up actions.</li>
      </ul>
      <pre><code>{`GET /api/scan-runs/{id}/trust`}</code></pre>

      <h2 id="labels" className="anchor-target">
        Trust labels
      </h2>
      <table>
        <thead>
          <tr>
            <th>Label</th>
            <th>Score</th>
            <th>What it means</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>strong</code>
            </td>
            <td>≥ 80</td>
            <td>Highest score band for a run without a degraded label.</td>
          </tr>
          <tr>
            <td>
              <code>moderate</code>
            </td>
            <td>55–79</td>
            <td>Inspect the verification mix and reported gaps to interpret this score.</td>
          </tr>
          <tr>
            <td>
              <code>limited</code>
            </td>
            <td>&lt; 55</td>
            <td>Lowest score band for a run without a degraded label.</td>
          </tr>
          <tr>
            <td>
              <code>degraded</code>
            </td>
            <td>—</td>
            <td>Limited coverage takes precedence over the numeric score band.</td>
          </tr>
        </tbody>
      </table>

      <Callout tone="info">
        The trust API reports gap types including <code>partial_scope</code>, <code>scanner_skipped</code>, <code>runtime_not_tested</code>, <code>replay_unavailable</code>, and <code>degraded</code>. Each gap names the affected tool or capability so you know what to fix before rerunning.
      </Callout>

      <h2 id="readiness" className="anchor-target">
        Readiness
      </h2>
      <p>
        Readiness answers <em>can I rerun</em>. Choose <strong>Run again</strong> on the review to reach <strong>Environment</strong> on the scan. It lists readiness checks beside the rerun controls. While readiness is blocked — or Infiniview has no GitHub access to the repo — the button is disabled and reads <strong>Resolve blockers first</strong>. Warnings don&rsquo;t disable it. Checks cover GitHub access, scanner coverage, runtime readiness, code review coverage, interaction testing, and replay metadata.
      </p>
      <pre><code>{`GET  /api/reviews/{id}/readiness   # readiness checks for the review
POST /api/reviews/{id}/rerun       # start a new scan run`}</code></pre>

      <h2 id="degraded" className="anchor-target">
        Degraded scans
      </h2>
      <p>
        A scan completes <strong>degraded</strong> when it ran with limited coverage. Findings still persist, but trust drops and the run should be reviewed for skipped scanners, coverage gaps, missing secrets, or sandbox limitations. See <Link href="/configuration#secrets">repo secrets</Link> for the current options when a run is missing credentials.
      </p>
    </DocPage>
  );
}
