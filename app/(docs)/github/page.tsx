import { DocPage } from "@/components/doc-page";
import { docMetadata } from "@/lib/metadata";

const description = "Choose which pull requests get reviewed automatically. Use a comment to review a specific revision or skip a pull request.";
export const metadata = docMetadata("/github", description);

export default function Page() {
  return (
    <DocPage
      href="/github"
      title="GitHub automation"
      description={description}
      toc={[
        { id: "automation", title: "Choose repositories" },
        { id: "commands", title: "Request a review in a comment" },
        { id: "forks", title: "Review a fork" },
        { id: "result", title: "Find the current result" },
      ]}
    >
      <h2 id="automation">Choose repositories</h2>
      <p>Install the GitHub App on the repositories you want to review and link the installation to your Infiniview account. An organization owner may need to approve the installation. Signing in with GitHub alone doesn’t enable pull request reviews.</p>
      <p>Open <strong>Settings</strong>, select <strong>Automation</strong> and check each switch under <strong>Repository auto-review</strong>. With no saved selection, all installed repositories are eligible. Older accounts with an empty list also allow all installed repositories. To disable automatic reviews everywhere, turn off every repository in the full list.</p>
      <p>Opening or reopening a pull request, marking it ready for review or pushing a commit can start a scan. Automatic reviews skip drafts and count toward your scan allowance.</p>
      <p>Both of these options are off by default. <strong>Only pull requests I open</strong> limits reviews to the linked owner’s pull requests. <strong>Wait for pushes to stop before scanning</strong> groups pushes so Infiniview reviews the latest commit. Choose 1 to 120 minutes. The initial value is 10 minutes.</p>
      <h2 id="commands">Request a review in a comment</h2>
      <p>Post a new comment in the pull request conversation. All commands require Write, Maintain or Admin access to the base repository. Editing an existing comment won’t trigger a review. Put the command on the first nonempty, unquoted line. Commands and flags ignore capitalization. Only that first line counts, so put any explanation on the next line.</p>
      <dl>
        <dt><code>@infiniview review</code></dt><dd>Review the current commit and try to start the app. Use either flag below to change runtime coverage.</dd>
        <dt><code>@infiniview review --no-runtime</code></dt><dd>Use source review only for this revision.</dd>
        <dt><code>@infiniview review --runtime</code></dt><dd>Request all permitted runtime checks for this revision. Owner consent and repository restrictions still apply.</dd>
        <dt><code>@infiniview ignore</code></dt><dd>Skip automatic reviews for this pull request.</dd>
        <dt><code>@infiniview help</code></dt><dd>Show the available commands on GitHub.</dd>
      </dl>
      <p>All three forms of the review command follow the repository and author filters. An eligible request also ends an earlier ignore, so later pushes can start reviews again. For a runtime option, copy the entire command as shown. Combining flags or adding text on that line makes the review use its default runtime settings.</p>
      <h2 id="forks">Review a fork</h2>
      <p>For automatic reviews of a fork, both the pull request author and the person who triggered the event need write access to the base repository. Otherwise, a maintainer with write access can inspect the latest commit and post a review command.</p>
      <p>Infiniview checks that the fork’s last push predates the comment and the command is at most a minute old when processed. If the fork changes or delivery takes too long, check the latest commit and post a fresh comment.</p>
      <p>Pull requests use the base revision’s policy and never receive saved environment values. Forks cannot run checks that require <a href="/configuration#active-testing">active testing consent</a>.</p>
      <h2 id="result">Find the current result</h2>
      <p>Match the commit SHA on the GitHub check to the latest commit on the pull request before relying on the review comment. A later push can supersede a run. If a check is missing, verify that the installation is active and the repository and author pass the filters. Suspending the installation interrupts reviews.</p>
    </DocPage>
  );
}
