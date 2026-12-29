import { docMetadata } from "@/lib/metadata";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";

export const metadata = docMetadata(
  "/safety",
  "Agent safety and sandbox controls",
  "Learn how Infiniview handles untrusted instructions, outbound sandbox traffic, repository secrets and setup hints.",
);

export default function SafetyPage() {
  return (
    <DocPage
      href="/safety"
      title="Agent & sandbox safety"
      description="How Infiniview handles untrusted instructions, outbound traffic and repository secrets."
      toc={[
        { id: "instructions", title: "Agent-Trap check", depth: 2 },
        { id: "egress", title: "Daytona sandbox limits", depth: 2 },
        { id: "secrets", title: "Repositories with secrets", depth: 2 },
        { id: "hints", title: "Encrypted setup hints", depth: 2 },
      ]}
    >
      <h2 id="instructions" className="anchor-target">Agent-Trap check</h2>
      <p>
        Treat instructions in repository files and web responses as untrusted input.
        The Agent-Trap check looks for potential prompt injection in agent-facing documents
        such as <code>AGENTS.md</code>, <code>SKILL.md</code> and <code>llms.txt</code>.
        It checks directives in prose and code blocks without running them.
      </p>
      <p>
        A match identifies the suspicious line and the action it requests. The finding carries <code>not_tested</code> because the text alone cannot establish that an agent acted on it
        or that data left the sandbox. Inspect the surrounding instructions before dismissing a warning.
        The check can miss unfamiliar wording.
      </p>

      <h2 id="egress" className="anchor-target">Daytona sandbox limits</h2>
      <p>
        The sandbox time to live (TTL) is bounded by the time left in the run, up to one hour.
        Creating a replacement sandbox does not restart that clock.
      </p>
      <p>
        Outbound mail traffic on ports 25, 465 and 587 is blocked. If local rules cannot be
        applied, setup requires a confirmed upstream block to proceed.
        Traffic logging samples aggregate outbound byte and packet counts.
        These counters do not identify individual requests or their contents.
      </p>

      <h2 id="secrets" className="anchor-target">Repositories with secrets</h2>
      <p>
        Store values in <Link href="/configuration#secrets">repository settings</Link>.
        Sensitive values stay out of the agent shell. If a repository mixes sensitive and
        plain entries, the plain entries are also withheld from general setup.
        A pull request or webhook cannot authorize release of customer secrets.
      </p>
      <p>
        For an eligible manual scan, the private application runtime checks the selected repository
        against the checkout. Access is limited to the selected keys, run, revision and sandbox
        and expires with the grant. A different clone source cannot reuse that selection.
        If a flow depends on missing configuration, check its coverage before interpreting the result.
      </p>

      <h2 id="hints" className="anchor-target">Encrypted setup hints</h2>
      <p>
        After a validated web setup, a manual scan can remember the package manager and
        lifecycle script labels for the next scan. The encrypted recipe hint contains no
        commands, environment values or model output. Repositories with any configured
        variables, including plain ones, are excluded.
      </p>
      <p>
        Reuse requires the same owner, repository and identical file tree within seven days.
        A changed lockfile, expired hint or failed lookup sends the scan through normal setup.
        A hint helps the agent choose what to try. The run still has to validate the result.
      </p>
    </DocPage>
  );
}
