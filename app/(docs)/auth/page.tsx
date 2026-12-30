import { DocPage } from "@/components/doc-page";
import { docMetadata } from "@/lib/metadata";

const description = "Connect a client with a scoped token. Each connection belongs to a person who controls its permissions and limits.";
export const metadata = docMetadata("/auth", description);

export default function Page() {
  return (
    <DocPage
      href="/auth"
      title="Authentication"
      description={description}
      toc={[
        { id: "availability", title: "Check availability" },
        { id: "mcp", title: "Connect a remote MCP client" },
        { id: "rest", title: "Use REST from a terminal" },
        { id: "headless", title: "Connect without a local browser" },
      ]}
    >
      <h2 id="availability">Check availability</h2>
      <p>Early access is by invitation for adults 18 and older in the United States. Sign in to Infiniview, accept your invitation and confirm eligibility before connecting a client. An agent cannot create an account for you.</p>
      <p>Open <strong>Settings</strong> and look for <strong>Agents</strong>. Agent access is off by default. When it’s off, this section is hidden and the discovery files, REST API and MCP server return HTTP 404.</p>
      <h2 id="mcp">Connect a remote MCP client</h2>
      <p>Copy the server address from Agents into a client that supports Streamable HTTP. Sign in through the browser and inspect the requested scopes before granting access.</p>
      <pre><code>https://app.infiniview.dev/mcp</code></pre>
      <p>The client follows the authentication challenge to discover the authorization server and uses OAuth with PKCE. For read access, request <code>infiniview:read</code> and <code>infiniview:findings:read</code>. Set <code>resource</code> to the server URL exactly. MCP and REST require separate tokens.</p>
      <h2 id="rest">Use REST from a terminal</h2>
      <p>Set the OAuth <code>resource</code> to <code>https://app.infiniview.dev/api/v1</code> and request <code>infiniview:read</code>. Keep the resulting token in your local secret store. If your shell already exposes it as <code>INFINIVIEW_TOKEN</code>, this read-only request checks the connected account and scopes.</p>
      <pre><code>{`curl --fail-with-body --silent --show-error \\
  --header "Authorization: Bearer $INFINIVIEW_TOKEN" \\
  https://app.infiniview.dev/api/v1/me`}</code></pre>
      <p>Check the returned <code>user</code>, <code>scopes</code> and <code>caps</code> before running a job. Keep tokens out of shared commands, repositories and logs. For available calls see the <a href="/api">API reference</a>.</p>
      <h2 id="headless">Connect without a local browser</h2>
      <p>Check <a href="https://app.infiniview.dev/auth.md">auth.md</a> before starting. Headless registration has a separate switch and is off by default. If it’s disabled, use browser sign-in.</p>
      <p>When <code>service_auth</code> is available, the client shows a claim link and a six-digit code. Open the link yourself, sign in to Infiniview, check the client name and enter the code on the claim page. The client waits for approval. If the code expires, start registration again. Never paste a token into chat.</p>
      <p>Review <a href="/agents#approvals">permissions and approvals</a> before delegating changes.</p>
    </DocPage>
  );
}
