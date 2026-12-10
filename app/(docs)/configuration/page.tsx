import type { Metadata } from "next";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { Callout } from "@/components/callout";

export const metadata: Metadata = {
  title: "Configuration",
  description:
    "Dashboard defaults, repo overrides, frozen snapshots. Configure once, override per-repo when needed.",
};

const configExample = `version: 1

security:
  scanners:
    enabled:
      - semgrep
      - trivy
      - gitleaks
    disabled:
      - bandit
    semgrep:
      custom_rules: "security/rules.yml"

  severity_threshold: medium      # critical | high | medium | low | info
  exclude_paths:
    - "test/**"
    - "docs/**"
  exclude_rules:
    - "generic.secrets.security.detected-generic-secret"

  runtime:
    enabled_agents: [api-fuzzer]  # API Fuzzer in the dashboard
    max_plans: 20                 # runtime plan limit, 1–100
    wall_clock_timeout: 600000    # runtime setting in ms, 60000–3600000
    per_agent_timeout: 300000     # ms; equivalent to 300s. Range: 10000–600000
    evidence_detail: summary      # summary | full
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
        { id: "repo-config", title: "Repo configuration (.infiniview.yml)", depth: 2 },
        { id: "secrets", title: "Repo secrets", depth: 2 },
      ]}
    >
      <h2 id="model" className="anchor-target">
        How configuration is resolved
      </h2>
      <p>
        At trigger time, Infiniview merges your dashboard defaults with the repo’s <code>.infiniview.yml</code>, then freezes the result onto the run. Repo config wins for overlapping fields.
      </p>
      <ol>
        <li>Read the user’s saved dashboard configuration as the base.</li>
        <li>For a branch scan, load the root <code>.infiniview.yml</code> from the selected revision. For a pull request, load it from the base commit. Validate the file against the version 1 schema before applying its overrides.</li>
        <li>Persist the merged snapshot on the scan run — that snapshot governs the active scan.</li>
      </ol>

      <Callout tone="info" title="Frozen snapshot">
        Editing dashboard or repo config mid-run only affects future scans. The active run keeps the snapshot it was launched with.
      </Callout>

      <h2 id="dashboard" className="anchor-target">
        Dashboard configuration
      </h2>
      <p>
        Open <strong>Settings → Scanning</strong> and edit <strong>Scan configuration</strong>. These settings are available to signed-in users in early access. Your changes apply to your account and scans still require access to the target repository. Choose <strong>Save</strong> to keep your changes.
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
            <td>Scanners</td>
            <td>
              Which static, dependency, secret, and IaC scanners run. See <Link href="/scanners">Scanners</Link> for the
              full list and which are default-enabled.
            </td>
          </tr>
          <tr>
            <td>Threshold</td>
            <td>
              Minimum severity persisted to findings. One of <code>critical</code>, <code>high</code>, <code>medium</code>, <code>low</code>, <code>info</code>.
            </td>
          </tr>
          <tr>
            <td>Ignore findings in these paths</td>
            <td>Repository-relative globs for paths whose findings should be ignored.</td>
          </tr>
          <tr>
            <td>Ignore these rules</td>
            <td>Specific rule IDs ignored across enabled scanners.</td>
          </tr>
          <tr>
            <td>Attack agents</td>
            <td>Which runtime agents run during sandbox execution. The dashboard lists the agents available to your account.</td>
          </tr>
          <tr>
            <td>Per-agent timeout (seconds)</td>
            <td>Requested timeout per runtime agent, from 10 to 600 seconds. Execution remains bounded by the remaining phase budget.</td>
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
GET /api/settings              # automation preferences (Settings → Automation)
PUT /api/settings`}</code></pre>

      <h2 id="ranges" className="anchor-target">
        Value ranges
      </h2>
      <p>
        The scan-config API uses seconds and YAML uses milliseconds. In YAML, <code>max_plans</code> limits runtime plans (1–100) and <code>wall_clock_timeout</code> can shorten Phase B. The platform caps Phase B at 9 minutes even if the file requests more. See <Link href="/workflow#duration">Scan duration</Link> for the whole-run behavior.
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

      <h2 id="repo-config" className="anchor-target">
        Repo configuration (<code>.infiniview.yml</code>)
      </h2>
      <p>
        Add <code>.infiniview.yml</code> at the repo root for scanner, threshold, exclusion, runtime-agent, timeout, plan, and evidence-detail overrides. Plan, timeout, and evidence-detail keys live under <code>security.runtime</code>. Repository settings override dashboard defaults within the owner’s allowed limits. The file can select owner-enabled agents and request a per-agent timeout up to the owner’s configured budget. Use scanner IDs from the current catalog. For Semgrep custom rules, specify a repository-relative YAML file, such as the one in the example.
      </p>
      <pre><code>{configExample}</code></pre>
      <p>If the file is absent, dashboard defaults apply. Invalid configuration prevents the scan from starting. For this example, commit the custom Semgrep rule file and enable API Fuzzer in the owner’s scan settings.</p>

      <h2 id="secrets" className="anchor-target">
        Repo secrets
      </h2>
      <p>
        In <strong>Settings → Environment variables</strong>, choose <strong>Add Environment Variable</strong> to save a value for a repository. Use limited-permission staging credentials. Values are encrypted at rest with AES-256-GCM. Listing endpoints return key names and metadata only — values are never returned.
      </p>
      <pre><code>{`GET    /api/repo-secrets
POST   /api/repo-secrets       # { repoFullName, key, value }
DELETE /api/repo-secrets       # { id }`}</code></pre>
    </DocPage>
  );
}
