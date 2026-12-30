import { docMetadata } from "@/lib/metadata";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";

export const metadata = docMetadata(
  "/billing",
  "See how Early Access moves to Free, how manual and automatic scans share an allowance and where to check your balance.",
);

export default function BillingPage() {
  return (
    <DocPage
      href="/billing"
      title="Billing & plans"
      description="Check your plan and remaining scans in Settings."
      toc={[
        { id: "plans", title: "Account plans", depth: 2 },
        { id: "allowance", title: "Weekly scans", depth: 2 },
      ]}
    >
      <h2 id="plans" className="anchor-target">Account plans</h2>
      <p>
        Accounts that join during early access start on <strong>Early Access</strong>.
        When pricing launches, Early Access accounts move automatically to <strong>Free</strong>.
        Both plans cost $0. The change requires no payment details.
      </p>
      <h2 id="allowance" className="anchor-target">Weekly scans</h2>
      <p>
        Both plans include five scans per week, resetting on Monday at 00:00 UTC. Manual scans and
        <Link href="/github"> automatic pull request scans</Link> share the same account allowance.
        For example, after two automatic scans and one manual scan, you have two of the five left.
      </p>
      <p>
        If a newer commit replaces a running PR scan before analysis begins, Infiniview can return its allowance up to five times per account in a rolling 24 hours. Check the latest commit before starting another scan.
      </p>
      <p>
        Check the remaining allowance before starting another run. If automatic scans use most
        of your allowance, narrow the repository list or enable push debounce in Settings.
        The dashboard reads your balance from <code>GET /api/scan-allowance</code>.
      </p>
    </DocPage>
  );
}
