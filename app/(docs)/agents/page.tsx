import { docMetadata } from "@/lib/metadata";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";

export const metadata = docMetadata(
  "/agents",
  "Agent interfaces, approvals and limits",
  "Compare MCP, REST and WebMCP access, request a public repository review and learn which actions require human approval.",
);

export default function AgentsPage() {
  return (
    <DocPage
      href="/agents"
      title="Agent interfaces"
      description="Discover the app’s agent interfaces, request a public repository review, and understand when a person must approve an action."
      toc={[
        { id: "discovery", title: "Find an interface", depth: 2 },
        { id: "reviews", title: "Public repositories and Quantum scores", depth: 2 },
        { id: "approvals", title: "Approvals and limits", depth: 2 },
      ]}
    >
      <p>These product interfaces are in development for early access. Start with <Link href="/auth">agent authentication</Link> to have an invited user claim the agent. For a machine-readable guide to the docs themselves, read <a href="/llms.txt">the page index</a> or <a href="/llms-full.txt">the complete documentation</a>.</p>
      <h2 id="discovery" className="anchor-target">Find an interface</h2>
      <p>The intended product origin is <code>https://app.infiniview.dev</code>. Use the app’s <code>/.well-known/api-catalog</code> to discover its published interfaces. See <a href="https://www.rfc-editor.org/rfc/rfc9727.html">RFC 9727</a>.</p>
      <ul>
        <li><strong>Remote MCP.</strong> Connect an MCP client to <code>/mcp</code> and use tool discovery to get the available names and input schemas.</li>
        <li><strong>REST.</strong> The versioned API uses <code>/api/v1</code>. Follow the catalog to the OpenAPI description for operation paths, methods, and request bodies.</li>
        <li><strong>WebMCP.</strong> In the dashboard, feature-detect browser support and discover the tools registered by the current page. A client without WebMCP can use the remote interfaces.</li>
      </ul>
      <h2 id="reviews" className="anchor-target">Public repositories and Quantum scores</h2>
      <p>To request a scan of a public repository you are authorized to review, choose the public-repository scan operation from the advertised tools or OpenAPI description and supply the repository URL. Use the returned identifiers to follow the review. The claiming user’s permissions and the grant’s scan limits also apply to public repositories.</p>
      <p>For a free Quantum Readiness score, select the score or summary operation for the scan. The score summarizes cryptographic exposure found in the scanned files. A scan without scorable observations can have no score. The free summary includes aggregate inputs. Asset details and exports require a separate entitlement. The corresponding dashboard-session route is <code>GET /api/scan-runs/{`{id}`}/crypto-inventory</code>.</p>
      <h2 id="approvals" className="anchor-target">Approvals and limits</h2>
      <p>An agent can read billing information with the appropriate scope. Billing changes require a person. Requests involving billing changes, deletes, invitations, or the first fix pull request for a repository are designated for the approval queue. A person reviews the requested action before it can proceed. If a request is pending, wait for the decision before submitting it again.</p>
      <p>The current grant defaults are 10 scans per day and 2 concurrent scans. These provisional agent limits do not increase the account’s <Link href="/billing#allowance">weekly scan allowance</Link>. A scan over its cap requires human approval. The grant also supports an optional spend cap, unset by default. Per-agent spend metering is still in development. Repository opt-in still applies to draft fixes, and a person decides whether to merge.</p>
    </DocPage>
  );
}
