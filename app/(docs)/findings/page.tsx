import { DocPage } from "@/components/doc-page";
import { docMetadata } from "@/lib/metadata";

const description = "Open a finding to see what changed, where it happened and whether Infiniview reproduced the problem.";
export const metadata = docMetadata("/findings", description);

export default function Page() {
  return (
    <DocPage
      href="/findings"
      title="Findings"
      description={description}
      toc={[
        { id: "evidence", title: "Read the evidence first" },
        { id: "fix", title: "Work on a fix" },
        { id: "suppressions", title: "Suppress a recurring result" },
      ]}
    >
      <h2 id="evidence">Read the evidence first</h2>
      <p>Severity describes potential impact. Verification tells you what the run demonstrated. Start with the affected file and lines when available, then compare the expected behavior with the observations.</p>
      <dl>
        <dt>Reproduced</dt><dd>The sandbox observed the reported behavior. Check whether the recorded conditions match your use case.</dd>
        <dt>Not reproduced</dt><dd>A test ran without reproducing the issue. Other inputs or application states may give different results.</dd>
        <dt>Not confirmed</dt><dd>The run left the claim unresolved. It may have observed a symptom without testing the specific issue.</dd>
        <dt>Not runtime-tested</dt><dd>The sandbox did not test the claim. Source evidence alone may still justify a fix.</dd>
      </dl>
      <p>Check coverage for setup failures and skipped checks. A replay can show a sequence of actions and observations without a video file.</p>
      <h2 id="fix">Work on a fix</h2>
      <p>Open the available <strong>Evidence</strong>, <strong>Steps</strong>, <strong>Code</strong> and <strong>Fix</strong> tabs. Some findings show <strong>Attack path</strong> in place of <strong>Steps</strong>. You can copy a fix prompt into your editor or <a href="/exports">download the evidence bundle</a>. Check the proposed change against the affected code and run a regression test.</p>
      <p>Draft fix pull requests require a completed branch scan, a validated fix and regression test, repository opt-in and GitHub write permissions. For a finding from a pull request review, scan the branch first. If you request a draft, Infiniview creates a new branch and leaves the merge to you.</p>
      <h2 id="suppressions">Suppress a recurring result</h2>
      <p>Suppression hides matching results from the open list and leaves the code unchanged. It requires a stable finding fingerprint. Choose the repository or the whole account and give a reason in up to 1,000 characters. An account-wide rule can also hide matches in other repositories.</p>
      <p>In <strong>Findings</strong>, open <strong>Suppressed</strong> to check the reason and who added the rule, including an agent when applicable. Remove the suppression to allow matches back into open results.</p>
    </DocPage>
  );
}
