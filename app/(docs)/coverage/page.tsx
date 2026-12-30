import { DocPage } from "@/components/doc-page";
import { docMetadata } from "@/lib/metadata";

const description = "Use the coverage details on a run to see which checks had enough evidence to finish and what they could not verify.";
export const metadata = docMetadata("/coverage", description);

export default function Page() {
  return (
    <DocPage
      href="/coverage"
      title="Coverage"
      description={description}
      toc={[
        { id: "targets", title: "Supported projects" },
        { id: "checks", title: "What each check can show" },
        { id: "video", title: "Video checks" },
      ]}
    >
      <h2 id="targets">Supported projects</h2>
      <p>By default, Infiniview tries to start web apps, APIs and backend services in a sandbox, including on pull requests. If startup fails, code review can continue. Check the run’s coverage before treating an empty findings list as a successful runtime test.</p>
      <p>Command-line tools (CLIs) and terminal interfaces (TUIs) are eligible for review. Eligible CLI, TUI and package entries also get an isolated offline check. Infiniview can run a help command, open a terminal interface or load a library. It does not install missing dependencies for these checks. Look for the exit counts in the summary. An unavailable or incomplete check tells you nothing about whether the code works. In a mixed repository, check which project the run started. A running web app tells you little about a separate service that never started.</p>
      <p>Native mobile apps, desktop apps and device firmware are outside current coverage. When Infiniview recognizes an unsupported target up front, it stops before starting a sandbox. An ambiguous target can still fail during setup.</p>
      <h2 id="checks">What each check can show</h2>
      <p>Checks <a href="/workflow#context">share context</a> during a run. Look at the evidence for each reported issue to see which checks contributed.</p>
      <dl>
        <dt>Code review</dt><dd>Traces a change through related files and callers. A logic error can be clear from the source alone.</dd>
        <dt>Static security checks</dt><dd>Examine supported source files, dependencies, secret patterns, container files and infrastructure configuration. Coverage depends on the languages and files present.</dd>
        <dt>Runtime and API checks</dt><dd>Compare observed behavior with the expected result. A finding may include a request and response.</dd>
        <dt>Browser QA</dt><dd>Records steps and the resulting page state for interactions in a running web app.</dd>
        <dt>Active security and load checks</dt><dd>These are off by default. They require <a href="/configuration#active-testing">owner consent</a> for the repository and never run on forked pull request code. Load results can include response times and error rates.</dd>
        <dt>Quantum Readiness</dt><dd>Summarizes cryptography use in the files examined. See <a href="/quantum">how the score works</a>.</dd>
      </dl>
      <h2 id="video">Video checks</h2>
      <p>On eligible pull requests, video checks focus on visible changes by default. Eligible branch scans and pull request reviews requested with <a href="/github#commands"><code>--runtime</code></a> cover the web app’s main flows. Infiniview can send short, silent clips of sandbox interactions for analysis. It looks for freezes, delayed feedback, layout shifts and broken transitions. It can repeat an interaction to confirm a symptom. An uncertain observation alone cannot establish a finding.</p>
      <p>The app must start successfully. In Settings, the owner must opt the repository into <a href="/configuration#active-testing">active testing</a> and accept the current recording disclosure for that repository. If an existing opt-in shows <strong>Approve recording</strong>, review the disclosure, approve it and save the change. Consent must still be current when the check runs. Forked pull requests, private browsers and runs using saved repository secrets are excluded.</p>
      <p>Use synthetic data. Masking can miss sensitive fields, and ordinary page text and images can appear in clips. The report keeps findings, steps, timestamps and measurements. Infiniview deletes temporary clips when the run ends, even after failure or cancellation. Sharing clips for improvement requires <a href="/privacy#improvement">separate consent</a>.</p>
    </DocPage>
  );
}
