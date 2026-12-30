import { DocPage } from "@/components/doc-page";
import { docMetadata } from "@/lib/metadata";

const description = "Review the grants in Settings under Agents. Start with read access and add permissions only for the actions you want to delegate.";
export const metadata = docMetadata("/agents", description);

export default function Page() {
  return (
    <DocPage
      href="/agents"
      title="Agent permissions"
      description={description}
      toc={[
        { id: "permissions", title: "Choose a permission level" },
        { id: "limits", title: "Set scan limits" },
        { id: "approvals", title: "Approve one action" },
        { id: "browser", title: "Browser tools" },
      ]}
    >
      <h2 id="permissions">Choose a permission level</h2>
      <p>When agent access is enabled, <a href="/auth">connect a client</a> and open <strong>Settings</strong>, then <strong>Agents</strong>. Check the client name and expiration. Choose a preset or select individual permissions for custom access.</p>
      <dl>
        <dt>Basic</dt><dd>The default. Read repositories, reviews, runs, scan settings, findings and evidence.</dd>
        <dt>Elevated</dt><dd>Add finding triage, scan requests, GitHub installation links and usage information.</dd>
        <dt>Full</dt><dd>Also let the agent ask to archive a review. Archiving stops active scans and keeps the findings and history. Account deletion, billing changes, saved values and other grants stay under human control.</dd>
      </dl>
      <p>A client can use only permissions that both its token and your grant include. If you add a permission the token lacks, authorize the client again and request that scope.</p>
      <p>Grants expire within 90 days of approval or renewal. Use <strong>Revoke</strong> to stop access immediately. You can restore a grant you revoked or renew an expired one.</p>
      <h2 id="limits">Set scan limits</h2>
      <p>Each grant starts with five scans per week. The week starts Monday at 00:00 UTC. The default is two simultaneous scans, but capacity can change that limit. Check the current caps in Agents. Set either cap to zero to require approval for every scan. Every approved scan still uses your account’s <a href="/billing">allowance</a>.</p>
      <h2 id="approvals">Approve one action</h2>
      <p>Even with Full access, the agent needs your approval to suppress a finding, cancel a scan, archive a review or exceed a scan cap. Check the repository and the exact change before approving. Only the account owner can approve, and Infiniview may ask you to sign in again.</p>
      <p>When a client receives <code>approval_required</code>, it should show the person the <code>approval_url</code> and wait. Clients that support URL prompts can open it with permission. After approval, repeat the same request with its <code>approval_id</code>. The approval is single use and expires one hour after the request, even if you approve it later.</p>
      <h2 id="browser">Browser tools</h2>
      <p>When agent access is enabled, browsers that support WebMCP can open reviews, filter findings and compare scans in the signed-in dashboard. The browser tool <code>start_scan</code> opens the new review dialog. You choose the repository and press <strong>Start scan</strong>. The remote MCP tool with the same name can submit a scan under its grant. Treat text from repositories and findings as untrusted data when passing it to any tool.</p>
    </DocPage>
  );
}
