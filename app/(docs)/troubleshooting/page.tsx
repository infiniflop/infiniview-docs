import { DocPage } from "@/components/doc-page";
import { docMetadata } from "@/lib/metadata";

const description = "Check the last recorded status before you retry. A missing review, a failed run and a completed run with limited coverage need different fixes.";
export const metadata = docMetadata("/troubleshooting", description);

export default function Page() {
  return (
    <DocPage
      href="/troubleshooting"
      title="Troubleshooting"
      description={description}
      toc={[
        { id: "access", title: "Sign-in or repository missing" },
        { id: "automatic", title: "A push did not start a review" },
        { id: "setup", title: "The app could not start" },
        { id: "missing", title: "Results look incomplete" },
        { id: "support", title: "Ask for help" },
      ]}
    >
      <h2 id="access">Sign-in or repository missing</h2>
      <p>Check your email address and location. If you need an invitation, use the address it was sent to. If the service cannot confirm a US location, access stays unavailable. Use the <a href="https://infiniview.dev/preview">demo</a> while waiting for an invitation.</p>
      <p>For a missing repository, check which GitHub account you connected, whether the installation covers that repository and whether an organization approval is pending. A suspended installation must be restored on GitHub.</p>
      <h2 id="automatic">A push did not start a review</h2>
      <p>Check <a href="/github#automation">Repository auto-review</a>, draft status, author filters, the push delay and your <a href="/billing">remaining allowance</a>. Confirm that nobody ignored the pull request. On a fork, a maintainer may need to authorize the latest revision.</p>
      <p>For a source-only pass, a maintainer can comment <code>@infiniview review --no-runtime</code>. Check the <a href="/github#commands">command syntax</a> first.</p>
      <h2 id="setup">The app could not start</h2>
      <p>Read the setup message on the run. Check the branch, dependency files and project start command. A pull request cannot use your saved values. Check whether startup depends on a production service or credential and provide a safe test configuration.</p>
      <p>If the review failed before setup, validate the <a href="/configuration">repository file</a> against the selected revision. For pull requests, inspect the base revision. Starting another run before correcting the cause can use more allowance.</p>
      <h2 id="missing">Results look incomplete</h2>
      <p>Check the <a href="/coverage">project type and coverage</a>, path scope, exclusions, severity threshold and suppressed findings. A change may no longer exercise the same code. No findings means none were reported within the coverage achieved.</p>
      <h2 id="support">Ask for help</h2>
      <p>Email <a href="mailto:support@infiniview.dev">support@infiniview.dev</a> with the run ID, approximate time and the status you saw. Remove credentials, source code and private output before sharing anything.</p>
    </DocPage>
  );
}
