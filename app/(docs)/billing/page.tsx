import { DocPage } from "@/components/doc-page";
import { docMetadata } from "@/lib/metadata";

const description = "Early access is free by invitation. Open Settings and select Account to check remaining scans and your reset date.";
export const metadata = docMetadata("/billing", description);

export default function Page() {
  return (
    <DocPage
      href="/billing"
      title="Plans and billing"
      description={description}
      toc={[
        { id: "plans", title: "Weekly allowance" },
        { id: "stopping", title: "Stopping a scan" },
        { id: "pro", title: "What’s included" },
      ]}
    >
      <h2 id="plans">Weekly allowance</h2>
      <p>Early access includes five scans per person per week. The allowance resets on Monday at 00:00 UTC. Paid billing and checkout are off.</p>
      <p>Manual scans, automatic pull request reviews, <a href="/agents#limits">agent requests</a> and reruns all draw from the same allowance. By default, an account can run two scans at a time. Capacity can change that limit. If you run out, check the reset time and reduce unnecessary automatic runs with the <a href="/github#automation">push delay</a>.</p>
      <h2 id="stopping">Stopping a scan</h2>
      <p>A run reserves one scan when accepted. If it ends before analysis begins, the allowance can be returned. For runs replaced by newer pushes during setup, refunds are limited to five per account in a rolling 24 hours.</p>
      <p>After analysis starts, stopping a run does not restore the scan. Work completed before the stop counts. An in-flight model call at the time of the stop is excluded. Check the updated usage before starting another run.</p>
      <h2 id="pro">What’s included</h2>
      <p>Early access includes the full <a href="/quantum">Quantum Readiness</a> module. Opening an existing inventory or downloading a <a href="/exports#cbom">CBOM</a> uses no extra scans.</p>
    </DocPage>
  );
}
