import { DocPage } from "@/components/doc-page";
import { docMetadata } from "@/lib/metadata";

const description = "Review data, product analytics and optional improvement packages have different controls and retention periods.";
export const metadata = docMetadata("/privacy", description);

export default function Page() {
  return (
    <DocPage
      href="/privacy"
      title="Data and privacy"
      description={description}
      toc={[
        { id: "settings", title: "Check your choices" },
        { id: "improvement", title: "Improvement packages" },
        { id: "retention", title: "Retention schedule" },
        { id: "delete", title: "Delete an account" },
      ]}
    >
      <h2 id="settings">Check your choices</h2>
      <p>Open <strong>Settings</strong> and select <strong>Data and privacy</strong>. Usage analytics and improvement sharing are separate choices. Usage analytics starts on by default. Check its delivery status to see whether events are being sent. Turning off analytics does not remove the operational records needed to run reviews.</p>
      <p>A shared cookie connects visits on the site, docs and app to your account after sign-in. Analytics can include your account and organization IDs, plan, feature use, timings, scan costs, error categories and counts. Click capture and session replay mask text, inputs and page attributes. Events exclude source, repository and file names, page content, finding text and saved values. Global Privacy Control and Do Not Track disable browser events.</p>
      <p>Only a sign-in hint travels between the public site and app for navigation. The app checks your session and eligibility independently. Disconnecting GitHub changes repository access. It does not erase existing reviews.</p>
      <h2 id="improvement">Improvement packages</h2>
      <p>The improvement program is opt-in only. Review the choice during setup or in Data and privacy. Where collection is available, choosing to share can save source and scan artifacts from eligible personally owned repositories for quality checks, research and training Infiniview’s own models. This covers eligible manual and automatic scans. Forks and organization repositories are excluded. A paused collection status means no packages are being saved.</p>
      <p>Choose <strong>Keep private</strong> to stop future sharing. Saving <a href="/coverage#video">browser clips</a> needs separate consent. Page content may be sensitive even with masking. Check how many packages are saved and review the consent history in Settings.</p>
      <p><strong>Send feedback and share scan data</strong> applies to one scan. Submitting it shares your rating, comment, results, diagnostics and any source still available for that revision. It leaves the general preference unchanged. Redaction is best effort. Keep credentials out of the comment.</p>
      <p>Packages have no automatic expiry and can survive account closure. Request verified deletion separately to remove accessible copies. Backups may expire later. Deletion cannot reverse improvements or training already completed.</p>
      <h2 id="retention">Retention schedule</h2>
      <p>Review results stay with the account unless deleted. Archived reviews remain stored. The table shows approved retention periods. Where the policy is active, scheduled cleanup removes eligible operational records in batches. A record can remain past its cutoff until cleanup processes it. Routine cleanup still removes temporary sandboxes and live frames at the end of a run. The periods for analytics, support and service logs depend on external settings that Infiniview cannot verify.</p>
      <table>
        <thead><tr><th>Record</th><th>Retention</th></tr></thead>
        <tbody>
          <tr><td>Progress events and telemetry</td><td>180 days</td></tr>
          <tr><td>Code graph cache</td><td>90 days since last use</td></tr>
          <tr><td>GitHub webhook deliveries</td><td>30 days</td></tr>
          <tr><td>Scan allowance records</td><td>13 months</td></tr>
          <tr><td>Closed invitations</td><td>12 months</td></tr>
          <tr><td>Usage analytics</td><td>12 months</td></tr>
          <tr><td>Support messages</td><td>90 days after closure</td></tr>
          <tr><td>Hosting, workflow and email logs</td><td>At most 30 days</td></tr>
          <tr><td>Live frames and sandboxes</td><td>Run only</td></tr>
          <tr><td>Operator audit events</td><td>3 years</td></tr>
          <tr><td>Data request receipts</td><td>7 years after closure</td></tr>
        </tbody>
      </table>
      <h2 id="delete">Delete an account</h2>
      <p>Export anything you need before using the account deletion control in Settings. Deletion starts immediately with no grace period. Some limited audit and request records remain under their own retention schedules. Use <a href="https://app.infiniview.dev/data-deletion">the closed-account request page</a> to request separate deletion of improvement packages after losing access.</p>
    </DocPage>
  );
}
