import { DocPage } from "@/components/doc-page";
import { docMetadata } from "@/lib/metadata";

const description = "Connect a client through WorkOS with a scoped OAuth token for REST or MCP. Each connection needs the account owner’s approval.";
export const metadata = docMetadata("/auth", description);

export default function Page() {
  return (
    <DocPage
      href="/auth"
      title="Authentication"
      description={description}
      toc={[
        { id: "availability", title: "Set up agent access" },
        { id: "waitlist", title: "Join the waitlist through an agent" },
        { id: "mcp", title: "Connect a remote MCP client" },
        { id: "rest", title: "Use REST from a terminal" },
        { id: "headless", title: "Connect without a local browser" },
      ]}
    >
      <h2 id="availability">Set up agent access</h2>
      <p>Check <a href="https://infiniview.dev/home#waitlist">signup availability</a> on the public site. People 18 or older in the United States can <a href="https://app.infiniview.dev/agents/setup?signup=1">sign up</a> when signup is open or with an invitation sent to their email address. If you already have an account, <a href="https://app.infiniview.dev/agents/setup">sign in</a>. Sign-in at <a href="https://infiniview.authkit.app">infiniview.authkit.app</a> is passwordless. Use GitHub, Google, a passkey or an email code.</p>
      <p>If your client receives <code>needs_human</code> with <code>complete_setup</code>, open <code>setup_url</code> and confirm eligibility before retrying. An agent cannot create an account for you.</p>
      <p>Agent access is on. Open <strong>Settings</strong> and select <strong>Agents</strong> to manage connections. Check <a href="https://app.infiniview.dev/auth.md">auth.md</a> for the methods offered by the app.</p>
      <h2 id="waitlist">Join the waitlist through an agent</h2>
      <p>When an invitation is required and you sign in through WorkOS without an Infiniview account, the client can receive <code>invite_required</code>. With separate waitlist consent from a US resident, an agent can send a JSON POST to <code>https://infiniview.dev/api/waitlist</code> with <code>email</code>, <code>country</code> set to <code>US</code> and <code>consent</code> set to true. An agent cannot grant itself an invitation. Joining the waitlist does not create an account or enroll you in a paid plan. Look for <code>waitlist_api</code> in the invitation response, or follow <code>waitlist_url</code> to <a href="https://infiniview.dev/home#waitlist">join manually</a>.</p>
      <h2 id="mcp">Connect a remote MCP client</h2>
      <p>Use a client that supports Streamable HTTP, such as Claude Code, Cursor or Codex. Add this remote MCP server.</p>
      <pre><code>https://app.infiniview.dev/mcp</code></pre>
      <p>Check the requested permissions when you sign in, then approve the connection in your browser. Your client discovers AuthKit, registers automatically and handles OAuth 2.1 with PKCE. There is no code to copy.</p>
      <p>New connections start with read-only Basic access. To let a client start scans, open Settings → Agents and choose Elevated or Full. Your account limits and approval requirements still apply.</p>
      <h2 id="rest">Use REST from a terminal</h2>
      <p>Set the OAuth <code>resource</code> to <code>https://app.infiniview.dev/api/v1</code> and request <code>openid</code>. MCP and REST require separate tokens. Keep the resulting token in your local secret store. If your shell already exposes it as <code>INFINIVIEW_TOKEN</code>, this read-only request checks the connected account and scopes.</p>
      <pre><code>{`curl --fail-with-body --silent --show-error \\
  --header "Authorization: Bearer $INFINIVIEW_TOKEN" \\
  https://app.infiniview.dev/api/v1/me`}</code></pre>
      <p>Check the returned <code>user</code>, <code>scopes</code> and <code>caps</code> before running a job. Keep tokens out of shared commands, repositories and logs. For available calls see the <a href="/api">API reference</a>.</p>
      <h2 id="headless">Connect without a local browser</h2>
      <p>If your client runs over SSH, forward its loopback callback port to your computer before opening the authorization URL. Approve in the browser on that computer. The browser returns directly to your client.</p>
      <p>For client configuration, see <a href="https://app.infiniview.dev/auth.md">auth.md</a>. Request <code>openid</code> and, for token refresh, <code>offline_access</code>. Set <code>resource</code> to the exact MCP URL.</p>
      <p>Review <a href="/agents#approvals">permissions and approvals</a> before delegating changes.</p>
    </DocPage>
  );
}
