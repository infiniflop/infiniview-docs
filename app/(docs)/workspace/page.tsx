import { DocPage } from "@/components/doc-page";
import { docMetadata } from "@/lib/metadata";

const description = "A review groups work on a repository and branch. Each attempt is a run with its own revision, status, findings and evidence.";
export const metadata = docMetadata("/workspace", description);

export default function Page() {
  return (
    <DocPage
      href="/workspace"
      title="Workspace"
      description={description}
      toc={[
        { id: "reviews", title: "Find the right review" },
        { id: "shortcuts", title: "Commands and shortcuts" },
        { id: "history", title: "Return to an earlier run" },
        { id: "findings", title: "Work across reviews" },
        { id: "settings", title: "Change your defaults" },
      ]}
    >
      <h2 id="reviews">Find the right review</h2>
      <p>In <strong>Reviews</strong>, filter by Done, Running, Queued or Did not finish. Open a review to see its latest run. The summary counts findings from completed reviews. A queued item has a place in line. A running item shows progress as checks finish.</p>
      <h2 id="shortcuts">Commands and shortcuts</h2>
      <p>Press <kbd>Ctrl K</kbd> or <kbd>⌘ K</kbd> to search reviews and findings, switch sections, open docs or sign out. When available, <strong>New review</strong> opens the review form and <strong>Run this scan again</strong> takes you to the rerun control.</p>
      <p>Outside a field, menu or dialog, press <kbd>N</kbd> for a new review. To switch sections, press <kbd>G</kbd> and within a second press <kbd>R</kbd> for Reviews, <kbd>F</kbd> for Findings, <kbd>H</kbd> for History or <kbd>S</kbd> for Settings. On a phone, use the navigation menu.</p>
      <h2 id="history">Return to an earlier run</h2>
      <p>Open <strong>History</strong> to see individual attempts, including duration, start time and status. Open a run and check <strong>Revision</strong> under <strong>Scan details</strong> before using <a href="/comparison">Compare</a>.</p>
      <p>On the review, <strong>Run again</strong> can pick up a newer revision of the branch. After a failure, choose <strong>Scan latest commit</strong> for the current branch tip or, when available, <strong>Rerun this commit</strong> for the original revision.</p>
      <p>Archive a review to move it out of the active list. Find archived work in History. Archiving stops active work and keeps the findings and run history.</p>
      <h2 id="findings">Work across reviews</h2>
      <p>Use <strong>Findings</strong> for the backlog across repositories. Filter by severity, verification or text to focus on a specific group. Check <strong>Suppressed</strong> if an issue disappeared from the open list.</p>
      <p>With a finding row focused, use <kbd>J</kbd> or the down arrow to move forward and <kbd>K</kbd> or the up arrow to move back. <kbd>Home</kbd> and <kbd>End</kbd> jump to the first and last rows. Press <kbd>Enter</kbd> to open the selected finding.</p>
      <h2 id="settings">Change your defaults</h2>
      <ul>
        <li><a href="/github">Automation</a> controls which pull requests start reviews. Email on scan completion starts on by default.</li>
        <li><a href="/safety">Environment variables</a> stores repository values for manual scans.</li>
        <li><a href="/configuration">Scanning</a> controls coverage and runtime limits.</li>
        <li><a href="/agents">Agents</a> lets you manage connected clients and their permissions.</li>
        <li><a href="/privacy">Data and privacy</a> controls optional data use.</li>
        <li><a href="/billing">Account</a> shows your plan and usage. You can also review your sign-in email and delete the account here.</li>
      </ul>
    </DocPage>
  );
}
