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
        { id: "waitlist", title: "Join through an agent" },
        { id: "mcp", title: "Connect a remote MCP client" },
        { id: "rest", title: "Use REST from a terminal" },
        { id: "headless", title: "Connect without a local browser" },
      ]}
    >
      <h2 id="availability">Set up agent access</h2>
      <p>Early access is by invitation for adults 18 and older in the United States. Use your invited address to <a href="https://app.infiniview.dev/agents/setup?signup=1">sign up</a> or <a href="https://app.infiniview.dev/agents/setup">sign in</a>. Sign-in at <a href="https://infiniview.authkit.app">infiniview.authkit.app</a> is passwordless. Use GitHub, Google, a passkey or an email code.</p>
      <p>If your client receives <code>needs_human</code> with <code>complete_setup</code>, open <code>setup_url</code> and confirm eligibility before retrying. An agent cannot create an account for you.</p>
      <p>Agent access is on. Open <strong>Settings</strong> and select <strong>Agents</strong> to manage connections. Check <a href="https://app.infiniview.dev/auth.md">auth.md</a> for the methods offered by the app.</p>
      <h2 id="waitlist">Join through an agent</h2>
      <p>If you sign in through WorkOS without an Infiniview account, the client can receive <code>invite_required</code>. With separate waitlist consent from a US resident, an agent can send a JSON POST to <code>https://infiniview.dev/api/waitlist</code> with <code>email</code>, <code>country</code> set to <code>US</code> and <code>consent</code> set to true. An agent cannot grant itself an invitation. Look for <code>waitlist_api</code> in the invitation response, or follow <code>waitlist_url</code> to <a href="https://infiniview.dev/#waitlist">join manually</a>.</p>
      <h2 id="mcp">Connect a remote MCP client</h2>
      <p>Copy the server address from Agents into a client that supports Streamable HTTP. Sign in through the browser and inspect the requested scopes before granting access.</p>
      <pre><code>https://app.infiniview.dev/mcp</code></pre>
      <p>The client follows the authentication challenge to discover the authorization server and uses OAuth with PKCE. Request <code>openid</code>. Your grant in Settings controls access. Explicit Infiniview scopes can only narrow it. Set <code>resource</code> to the server URL exactly. MCP and REST require separate tokens.</p>
      <h2 id="rest">Use REST from a terminal</h2>
      <p>Set the OAuth <code>resource</code> to <code>https://app.infiniview.dev/api/v1</code> and request <code>openid</code>. Keep the resulting token in your local secret store. If your shell already exposes it as <code>INFINIVIEW_TOKEN</code>, this read-only request checks the connected account and scopes.</p>
      <pre><code>{`curl --fail-with-body --silent --show-error \\
  --header "Authorization: Bearer $INFINIVIEW_TOKEN" \\
  https://app.infiniview.dev/api/v1/me`}</code></pre>
      <p>Check the returned <code>user</code>, <code>scopes</code> and <code>caps</code> before running a job. Keep tokens out of shared commands, repositories and logs. For available calls see the <a href="/api">API reference</a>.</p>
      <h2 id="headless">Connect without a local browser</h2>
      <p>Give your client <code>https://app.infiniview.dev/auth.md</code>. Use browser sign-in if the listed methods exclude headless registration.</p>
      <p>When <code>service_auth</code> is available, open the client’s claim link yourself and sign in. Check the account, client name and permissions before selecting <strong>Allow access</strong>. Give the displayed code only to the client you asked to connect. If the code expires, start registration again. Never paste a token into chat.</p>
      <p>Review <a href="/agents#approvals">permissions and approvals</a> before delegating changes.</p>
    </DocPage>
  );
}
