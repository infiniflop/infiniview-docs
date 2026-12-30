import { DocPage } from "@/components/doc-page";
import { docMetadata } from "@/lib/metadata";

const description = "Follow the revision from the queue to the report. A review can return useful code findings even when the app cannot start.";
export const metadata = docMetadata("/workflow", description);

export default function Page() {
  return (
    <DocPage
      href="/workflow"
      title="How reviews run"
      description={description}
      toc={[
        { id: "revision", title: "Queue and checkout" },
        { id: "setup", title: "Start the project" },
        { id: "context", title: "Share context between checks" },
        { id: "finish", title: "Finish or stop" },
      ]}
    >
      <h2 id="revision">Queue and checkout</h2>
      <p>A request identifies a repository and branch or pull request. Infiniview checks access, reserves a scan and records the effective configuration. When a slot opens, it checks out the chosen revision. Pull request reviews also use the base revision to identify the change.</p>
      <h2 id="setup">Start the project</h2>
      <p>Infiniview reads the project structure and attempts setup for a <a href="/coverage">supported target</a>. It checks that the app actually starts before treating it as available for runtime work. A build alone does not establish this.</p>
      <p>Where prepared apps are enabled, an eligible run can reuse installed dependencies from the same owner, GitHub installation and repository. The sandbox image and setup inputs must match. A default branch scan can prepare a copy for later runs. Forked pull requests cannot create one. Changing a lockfile or database migration can trigger fresh setup. Check the current revision’s startup result even when setup was reused.</p>
      <p>If startup fails, code review can still finish. The run and GitHub summary explain the missing coverage. For a planned source-only pass, use <code>@infiniview review --no-runtime</code>.</p>
      <h2 id="context">Share context between checks</h2>
      <p>While checks run in parallel, they share a map of the files, routes and services involved in the change. Each check can add evidence as it finishes.</p>
      <p>For example, a browser check might show that a filter responds slowly. A load check on the same route can help distinguish a slow response from a problem rendering the results. Read both observations before choosing a fix.</p>
      <p>When public research is available, reviewers can use Exa to look up public documentation with a short, generic query. Keep source, private URLs, logs, credentials and customer data out of queries. Use a citation to check the documented behavior, then look for evidence in the reviewed revision or run.</p>
      <h2 id="finish">Finish or stop</h2>
      <p>As results arrive, the run records progress. After analysis, Infiniview releases sandbox resources and publishes findings and coverage details. Results may be readable while cleanup finishes.</p>
      <p>Use <strong>Stop scan</strong> on active work to request cancellation. Wait for a final status before trying again. See <a href="/billing#stopping">how stopping affects your allowance</a>.</p>
    </DocPage>
  );
}
