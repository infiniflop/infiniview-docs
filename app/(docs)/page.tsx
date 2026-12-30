import { DocPage } from "@/components/doc-page";
import { docMetadata } from "@/lib/metadata";

const description = "Connect a repository, review a change and decide what to fix from the evidence in each run.";
export const metadata = docMetadata("/", description);

export default function Page() {
  return (
    <DocPage
      href="/"
      title="Infiniview documentation"
      description={description}
      toc={[
        { id: "pull-requests", title: "Review a pull request" },
        { id: "report", title: "Decide what to fix" },
        { id: "integrate", title: "Integration reference" },
      ]}
    >
      <div className="start">
        <a className="primary" href="/quickstart">Start a review</a>
        <a href="https://infiniview.dev/preview">Try the interactive demo</a>
      </div>
      <h2 id="pull-requests">Review a pull request</h2>
      <p>Infiniview reads the change and tries to run the app in an isolated sandbox. A GitHub check and comment summarize what happened. Open the run to see the code, browser steps or measurements behind each finding.</p>
      <ul>
        <li><a href="/github">Set up GitHub automation</a> for selected repositories or request one review in a comment.</li>
        <li><a href="/coverage">Check coverage</a> for your project type and learn when Infiniview can test a running app.</li>
        <li><a href="/configuration">Configure repository policy</a> with <code>.infiniview.yml</code>.</li>
      </ul>
      <h2 id="report">Decide what to fix</h2>
      <p>Start with the highest impact <a href="/findings">findings</a>. Check what was reproduced, then <a href="/comparison">compare runs</a> after your fix. For cryptography changes, read the <a href="/quantum">Quantum Readiness score</a>.</p>
      <h2 id="integrate">Integration reference</h2>
      <p>If you have an invitation, <a href="/auth">connect an agent through WorkOS</a>. Start with read access and use the <a href="/api">REST and MCP reference</a> to find the permissions each operation needs.</p>
      <p>Read <a href="/llms.txt">the Markdown index</a> or download <a href="/llms-full.txt">all guides as one file</a>.</p>
    </DocPage>
  );
}
