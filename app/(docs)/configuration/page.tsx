import { docMetadata } from "@/lib/metadata";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { Callout } from "@/components/callout";

export const metadata = docMetadata(
  "/configuration",
  "Set dashboard defaults, override them for a repository and check which configuration a scan used.",
);

const configExample = `version: 1

security:
  scanners:
    enabled:
      - semgrep
      - trivy
      - gitleaks
    disabled:
      - bandit

  severity_threshold: medium      # critical | high | medium | low | info
  exclude_paths:
    - "test/**"
    - "docs/**"
  exclude_rules:
    - "generic.secrets.security.detected-generic-secret"

  runtime:
    max_plans: 20
    wall_clock_timeout: 600000
    per_agent_timeout: 300000
    evidence_detail: summary
`;

export default function ConfigurationPage() {
  return (
    <DocPage
      href="/configuration"
      title="Configuration"
      description="Dashboard defaults, repo overrides, frozen snapshots. Configure once, override per-repo when needed, and trust that mid-run edits never touch the active scan."
      toc={[
        { id: "model", title: "How configuration is resolved", depth: 2 },
        { id: "dashboard", title: "Dashboard configuration", depth: 2 },
        { id: "ranges", title: "Value ranges", depth: 2 },
        { id: "active-testing", title: "Active testing", depth: 2 },
        { id: "repo-config", title: "Repo configuration (.infiniview.yml)", depth: 2 },
        { id: "secrets", title: "Repo secrets", depth: 2 },
        { id: "validation", title: "Validating .infiniview.yml", depth: 2 },
      ]}
    >
      <h2 id="model" className="anchor-target">
        How configuration is resolved
      </h2>
      <p>
        At trigger time, Infiniview merges your dashboard defaults with the repo’s <code>.infiniview.yml</code>, then freezes the result onto the run. Repository overrides apply within the permissions the account owner granted.
      </p>
      <ol>
        <li>Read the user’s saved dashboard configuration as the base.</li>
        <li>For a manual scan, read the selected repository revision. For a PR, read the base commit’s <code>.infiniview.yml</code> so changes in the PR cannot set its own policy.</li>
        <li>Apply the repository overrides and save the resulting snapshot on the run.</li>
      </ol>

      <Callout tone="info" title="Frozen snapshot">
        Editing dashboard or repo config mid-run only affects future scans. The active run keeps the snapshot it was launched with.
      </Callout>

      <h2 id="dashboard" className="anchor-target">
        Dashboard configuration
      </h2>
      <p>
        Where available, account scan settings control scanner selection, severity thresholds, exclusions and runtime budgets.
      </p>
      <table>
        <thead>
          <tr>
            <th>Setting</th>
            <th>What it controls</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Enabled / disabled scanners</td>
            <td>
              Which static, dependency, secret, and IaC scanners run. See <Link href="/scanners">Scanners</Link> for the
              full list and which are default-enabled.
            </td>
          </tr>
          <tr>
            <td>Severity threshold</td>
            <td>
              Minimum severity persisted to findings. One of <code>critical</code>, <code>high</code>, <code>medium</code>, <code>low</code>, <code>info</code>.
            </td>
          </tr>
          <tr>
            <td>Exclude paths</td>
            <td>Glob patterns suppressed before scanners process files.</td>
          </tr>
          <tr>
            <td>Exclude rules</td>
            <td>Specific rule IDs ignored across enabled scanners.</td>
          </tr>
          <tr>
            <td>Runtime agents</td>
            <td>Which runtime agents run during sandbox execution. The dashboard lists the agents available to your account.</td>
          </tr>
          <tr>
            <td>Max plans</td>
            <td>Cap on planning iterations per agent. Range 1–100.</td>
          </tr>
          <tr>
            <td>Wall-clock timeout</td>
            <td>Hard time budget for the run. Range 60–3600 seconds.</td>
          </tr>
          <tr>
            <td>Per-agent timeout</td>
            <td>Hard time budget per runtime agent. Range 10–600 seconds.</td>
          </tr>
          <tr>
            <td>Evidence detail</td>
            <td>
              How much replay context is persisted per finding. <code>summary</code> (default) or <code>full</code>.
            </td>
          </tr>
        </tbody>
      </table>
      <pre><code>{`GET /api/scan-config           # current saved configuration
PUT /api/scan-config           # update dashboard defaults
GET /api/settings              # automation preferences (see GitHub & Settings)
PUT /api/settings`}</code></pre>

      <h2 id="ranges" className="anchor-target">
        Value ranges
      </h2>
      <p>
        The dashboard accepts wall-clock and per-agent timeouts in seconds. <code>.infiniview.yml</code> uses milliseconds. The same numeric ranges apply on both sides:
      </p>
      <table>
        <thead>
          <tr>
            <th>Field</th>
            <th>API (seconds)</th>
            <th>YAML (milliseconds)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>wall_clock_timeout</code>
            </td>
            <td>60–3600</td>
            <td>60000–3600000</td>
          </tr>
          <tr>
            <td>
              <code>per_agent_timeout</code>
            </td>
            <td>10–600</td>
            <td>10000–600000</td>
          </tr>
        </tbody>
      </table>

      <h2 id="active-testing" className="anchor-target">Active testing</h2>
      <p>
        A normal PR review can start the app without active testing. Only the Infiniview account owner can opt an installed repository into active testing in the dashboard. The owner chooses which agents may run. A PR comment, API request or repository file cannot grant permission.
      </p>
      <p>
        To disable active testing for a repository, add the following block to <code>.infiniview.yml</code>. If the file already has a <code>security</code> section, put <code>active_testing</code> inside it. Setting <code>enabled</code> to <code>true</code> cannot override the dashboard.
      </p>
      <pre><code>{`version: 1
security:
  active_testing:
    enabled: false`}</code></pre>
      <p>
        For a pull request, Infiniview reads the base commit’s policy. If GitHub cannot confirm the repository identity, active testing stays off.
      </p>

      <h2 id="repo-config" className="anchor-target">
        Repo configuration (<code>.infiniview.yml</code>)
      </h2>
      <p>
        Put <code>.infiniview.yml</code> at the repository root. This example selects three scanners and sets a ten-minute runtime budget. Omit a setting to inherit the account default.
      </p>
      <pre><code>{configExample}</code></pre>

      <h2 id="secrets" className="anchor-target">
        Repo secrets
      </h2>
      <p>
        Save repository variables in Settings. Values are encrypted at rest with AES-256-GCM. The listing returns names and metadata only. New entries default to sensitive. Review <Link href="/safety#secrets">private runtime restrictions</Link> before relying on a variable during setup.
      </p>
      <pre><code>{`GET    /api/repo-secrets
POST   /api/repo-secrets       # { repoFullName, key, value }
DELETE /api/repo-secrets       # { id }`}</code></pre>

      <h2 id="validation" className="anchor-target">
        Validating <code>.infiniview.yml</code>
      </h2>
      <p>
        Check the YAML syntax, use <code>version: 1</code> and compare enabled scanner IDs
        with the <Link href="/scanners">scanner list</Link>. An unknown enabled scanner ID can
        prevent a scan from starting. For a PR, check the file on the base revision.
      </p>
    </DocPage>
  );
}
