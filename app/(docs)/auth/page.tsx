import { docMetadata } from "@/lib/metadata";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";

export const metadata = docMetadata(
  "/auth",
  "Authenticate and authorize an agent",
  "Find the authorization server, claim a registered agent and choose what it can do on your behalf.",
);

export default function AuthPage() {
  return (
    <DocPage
      href="/auth"
      title="Agent authentication"
      description="How an invited Infiniview user claims an agent and authorizes it to act on their behalf."
      toc={[
        { id: "discovery", title: "Discover the authorization server", depth: 2 },
        { id: "claim", title: "Claim an agent", depth: 2 },
      ]}
    >
      <p>The agent interfaces described here are in development for early access. Read the app origin’s <code>/auth.md</code> for registration availability. Agent sign-in requires a configured WorkOS AuthKit issuer. The docs site’s Markdown mirrors can be read without signing in.</p>
      <h2 id="discovery" className="anchor-target">Discover the authorization server</h2>
      <p>On the app origin (<code>https://app.infiniview.dev</code>), a protected resource can identify its OAuth metadata in the <code>resource_metadata</code> parameter of a <code>WWW-Authenticate</code> challenge. Follow that URL for the resource-specific document. The resource-specific paths are <code>/.well-known/oauth-protected-resource/mcp</code> for remote MCP and <code>/.well-known/oauth-protected-resource/api/v1</code> for REST. Use the document’s <code>authorization_servers</code> list to discover the issuer. The issuer’s metadata identifies the WorkOS Agent Registration endpoint. See <a href="https://www.rfc-editor.org/rfc/rfc9728.html">RFC 9728</a>.</p>
      <h2 id="claim" className="anchor-target">Claim an agent</h2>
      <ol>
        <li>Request the user-claimed identity type (<code>service_auth</code>) in WorkOS Agent Registration. Anonymous registration is disabled for Infiniview.</li>
        <li>Give the user the verification URI returned for this claim attempt. The user opens the claim page, signs in, and confirms the agent. The person must already have an Infiniview account with early access. Agent registration cannot obtain an invitation for its owner.</li>
        <li>Complete the claim using the instructions for that attempt. Use the resulting authorization for the advertised resource and act within the claiming user’s permissions.</li>
      </ol>
      <p>Claiming an agent does not approve individual requests for billing changes or other sensitive actions. See <Link href="/agents#approvals">approvals and limits</Link> and the <a href="https://workos.com/docs/authkit/agent-registration">WorkOS registration flow</a>.</p>
    </DocPage>
  );
}
