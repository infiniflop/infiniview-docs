import { DocPage } from "@/components/doc-page";
import { docMetadata } from "@/lib/metadata";

const description = "Early access is free by invitation. Check your plan and remaining scans in Settings under Account.";
export const metadata = docMetadata("/billing", description);

export default function Page() {
  return (
    <DocPage
      href="/billing"
      title="Plans and billing"
      description={description}
      toc={[
        { id: "plans", title: "Early Access and Free" },
        { id: "stopping", title: "Stopping a scan" },
        { id: "pro", title: "Paid plan reference" },
      ]}
    >
      <h2 id="plans">Early Access and Free</h2>
      <p>Early Access includes five scans per person per week. When pricing launches, Early Access accounts move to Free automatically. The current Free configuration also allows five scans a week. Check your account for the limit when pricing launches. Both reset on Monday at 00:00 UTC. Neither requires a subscription.</p>
      <p>Manual scans, automatic pull request reviews and reruns all draw from the same allowance. By default, an account can run two scans at a time. Capacity can change that limit. If you run out, check the reset time and reduce unnecessary automatic runs with the <a href="/github#automation">push delay</a>.</p>
      <h2 id="stopping">Stopping a scan</h2>
      <p>A run reserves one scan when accepted. If it ends before analysis begins, the allowance can be returned. For runs replaced by newer pushes during setup, refunds are limited to five per account in a rolling 24 hours.</p>
      <p>After analysis starts, stopping a run does not restore the scan. Work completed before the stop counts. An in-flight model call at the time of the stop is excluded. Check the updated usage before starting another run.</p>
      <h2 id="pro">Paid plan reference</h2>
      <p>Paid upgrades and checkout are off during early access. Pro has a flat monthly charge for one person and a scan cap per billing period. There are no seats or trial period. The account screen shows the included scans. Check the price, applicable tax and renewal terms at checkout.</p>
      <p>When enabled, checkout requires agreement to the Terms of Service and acknowledgment of the Privacy Notice. Subscribers can use <strong>Manage billing</strong> to change an existing subscription. Read the <a href="https://infiniview.dev/pricing">pricing page</a> for current availability.</p>
      <p>The <a href="/quantum">Quantum Readiness score</a> is free to read outside the scan quota. Detailed inventory and CBOM export require paid access.</p>
    </DocPage>
  );
}
