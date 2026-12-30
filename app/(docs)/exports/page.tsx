import { DocPage } from "@/components/doc-page";
import { docMetadata } from "@/lib/metadata";

const description = "Choose an export by what you need to preserve, from a list of findings to the evidence behind a single result.";
export const metadata = docMetadata("/exports", description);

export default function Page() {
  return (
    <DocPage
      href="/exports"
      title="Exports"
      description={description}
      toc={[
        { id: "findings", title: "Download findings" },
        { id: "bundle", title: "Share one finding" },
        { id: "cbom", title: "Export a cryptography inventory" },
      ]}
    >
      <h2 id="findings">Download findings</h2>
      <p>Open a run and choose <strong>Export findings (CSV)</strong> for that attempt. When agent access is enabled, a connected client can request a filtered list across runs or repositories with the <a href="/api#findings">agent export</a>. It returns the full set of matching findings within the export limits.</p>
      <ul>
        <li><strong>CSV</strong> includes review and run IDs, severity, verification, title, description, primary location and suppression status.</li>
        <li><strong>JSON</strong> includes the schema version, generation time, filters and findings with affected files.</li>
        <li><strong>SARIF 2.1.0</strong> maps categories to rules and includes messages, severity levels and available file locations for code scanning tools.</li>
      </ul>
      <p>JSON and SARIF include up to 50 files per finding. Dashboard findings downloads allow 100,000 findings and 128 MiB. Agent exports allow 2,000 findings and 4 MiB. Narrow the filters if either limit is exceeded. Only one export can run at a time per account.</p>
      <h2 id="bundle">Share one finding</h2>
      <p>Open the finding and choose <strong>Download evidence bundle</strong> or <strong>Download proof bundle</strong>, depending on the finding. The JSON file includes the finding ID, location and notes. Depending on the evidence available, it can include a replay, recorded interactions, expected behavior before and after a fix, and a fix prompt.</p>
      <p>Read the notes for missing evidence. Review the bundle for private repository and request details before sharing it.</p>
      <h2 id="cbom">Export a cryptography inventory</h2>
      <p>CBOM export requires paid access. Upgrades are off during early access. With an active paid plan, open <a href="/quantum">Quantum Readiness</a> on a run with an inventory and choose <strong>Export CBOM</strong>. The cryptography bill of materials uses CycloneDX 1.7 JSON. Download the standards mapping separately in JSON or Markdown. Both describe the revision examined by that run.</p>
    </DocPage>
  );
}
