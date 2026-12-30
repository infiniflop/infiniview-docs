import { DocPage } from "@/components/doc-page";
import { docMetadata } from "@/lib/metadata";

const description = "Use a previous run as a baseline to separate new findings from issues that appeared before the change.";
export const metadata = docMetadata("/comparison", description);

export default function Page() {
  return (
    <DocPage
      href="/comparison"
      title="Compare runs"
      description={description}
      toc={[
        { id: "runtime", title: "Compare a pull request with its base" },
        { id: "baseline", title: "Choose a baseline" },
        { id: "changes", title: "Interpret changes" },
        { id: "gaps", title: "Account for coverage gaps" },
      ]}
    >
      <h2 id="runtime">Compare a pull request with its base</h2>
      <p>Leave runtime checks on for a pull request with a runnable app. Where side-by-side comparison is enabled, Infiniview can run the same requests against the proposed revision and its merge base. Check the two revisions and the observed difference, such as a changed response or a missing page control.</p>
      <p>Both versions need to start and the comparison needs time to finish. Check <a href="/coverage">coverage</a> before concluding that behavior stayed the same. The History view below compares findings from saved runs.</p>
      <h2 id="baseline">Choose a baseline</h2>
      <p>In <strong>History</strong>, open <strong>Compare</strong> for a finished run. Start with the recorded baseline or use <strong>Compare with</strong> to select another finished run from the same repository. The menu lists only runs already loaded in History.</p>
      <p>When <a href="/auth">agent access</a> is enabled, a client can pass <code>base_scan_run_id</code> to <a href="/api#reviews">compare_scan_runs</a>. The baseline may be older or newer, but it must be a different finished run of the same repository.</p>
      <p>Open each run and check <strong>Revision</strong> under <strong>Scan details</strong>. Compare the branch and scope on both sides. The baseline is the starting point. Reversing the order can change which findings appear new. A partial scan cannot stand in for a full scan.</p>
      <h2 id="changes">Interpret changes</h2>
      <dl>
        <dt>New</dt><dd>The selected run reports a finding without a matching baseline result.</dd>
        <dt>Recurring</dt><dd>The same issue appears again.</dd>
        <dt>Regressed</dt><dd>A previously resolved issue has returned.</dd>
        <dt>Fixed</dt><dd>The earlier finding is absent and the two runs have comparable coverage.</dd>
        <dt>Not observed</dt><dd>A gap in either run’s coverage prevents a reliable comparison.</dd>
        <dt>Unknown</dt><dd>Infiniview could not tell whether coverage was comparable or whether two findings matched.</dd>
        <dt>Suppressed</dt><dd>A suppression applies. Review its scope and reason separately.</dd>
      </dl>
      <h2 id="gaps">Account for coverage gaps</h2>
      <p>Compare the checks that finished on both runs. A failed setup, changed scope or skipped scanner can explain a lower count. Use any trust summary as a guide to coverage. A passing check cannot tell you what an untested path would do.</p>
    </DocPage>
  );
}
