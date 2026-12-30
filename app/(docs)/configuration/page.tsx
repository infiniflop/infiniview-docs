import { DocPage } from "@/components/doc-page";
import { docMetadata } from "@/lib/metadata";

const description = "Set your defaults in Settings under Scanning. A repository can narrow those choices for its own reviews.";
export const metadata = docMetadata("/configuration", description);

export default function Page() {
  return (
    <DocPage
      href="/configuration"
      title="Repository settings"
      description={description}
      toc={[
        { id: "policy", title: "Choose the policy source" },
        { id: "active-testing", title: "Active testing" },
        { id: "filters", title: "Reporting and exclusions" },
        { id: "selection", title: "Scanner selection" },
        { id: "runtime", title: "Runtime settings" },
      ]}
    >
      <h2 id="policy">Choose the policy source</h2>
      <p>Put <code>.infiniview.yml</code> at the repository root. A branch review reads the selected revision. A pull request uses its base commit, so changing the file on a feature branch cannot authorize more checks for that pull request. An anonymously accessed public repository cannot set account policy.</p>
      <pre><code>{`version: 1
security:
  severity_threshold: medium
  exclude_paths:
    - "generated/**"
  active_testing:
    enabled: false
  runtime:
    max_plans: 10
    wall_clock_timeout: 480000
    per_agent_timeout: 180000
    evidence_detail: summary`}</code></pre>
      <p>The file must be a plain YAML mapping of at most 32 KiB. Use <code>version: 1</code>. Omit anchors, aliases, tags, directives and merge keys. Only <code>version</code> is required at the root. Infiniview ignores unknown keys with a warning, except inside <code>security.active_testing</code>, where they invalidate the file. The report lists up to 16 warnings. Invalid values can stop a review. Fix the file and start a new run to pick up changes.</p>
      <h2 id="active-testing">Active testing</h2>
      <p>Active testing starts off. Only the owner can grant consent in Settings for up to 100 repositories. If an installation or repository identity changes, check whether you need to renew consent. Video checks also require approval of the current recording disclosure. Setting <code>security.active_testing.enabled</code> to <code>false</code> disables active checks. Setting it to <code>true</code> grants no permission. This block accepts only the required Boolean <code>enabled</code>.</p>
      <h2 id="filters">Reporting and exclusions</h2>
      <p>All of these keys belong under <code>security</code>. Repository exclusions add to your saved exclusions. Each combined list must stay within 64 entries. They control reporting and checks, so keep private material out of the checkout even when its path is excluded.</p>
      <dl>
        <dt><code>severity_threshold</code></dt><dd>Choose <code>critical</code>, <code>high</code>, <code>medium</code>, <code>low</code> or <code>info</code>. The default is <code>low</code>. The stricter threshold wins.</dd>
        <dt><code>exclude_paths</code></dt><dd>Up to 64 repository-relative globs of at most 256 characters each. A plain path matches exactly. Use <code>generated/**</code> to exclude everything under that directory. Within a path segment, <code>*</code> matches any number of characters and <code>?</code> matches one. Use <code>**/</code> for zero or more directories. Quote patterns that start with an asterisk. The characters <code>{"[]{}!"}</code> are invalid.</dd>
        <dt><code>exclude_rules</code></dt><dd>Up to 64 rule IDs of at most 192 characters each. Copy the exact identifier from the finding. IDs must start with a letter or digit and can also contain <code>._:/@-</code>.</dd>
      </dl>
      <h2 id="selection">Scanner selection</h2>
      <p>Under <code>security.scanners</code>, <code>enabled</code> limits the owner’s selection to a list of known scanner IDs. <code>disabled</code> removes IDs after that intersection. Each list accepts up to 128 entries. Disabled IDs must be 1 to 64 characters long. Unknown IDs in this list have no effect. Omitting a list preserves the inherited selection. An empty allowlist selects none.</p>
      <p>Use the <a href="https://app.infiniview.dev/api/public/capability-manifest">capability manifest</a> for IDs and default availability. The host inventory ID <code>pqc-inventory</code> is valid only in the disabled list.</p>
      <p>The optional <code>security.scanners.semgrep</code> block has three fields.</p>
      <dl>
        <dt><code>enabled</code></dt><dd>Set to <code>false</code> to disable the scanner. Setting it to <code>true</code> still respects scanner selection.</dd>
        <dt><code>custom_rules</code></dt><dd>One repository-relative path or a list of 1 to 64 paths, each up to 256 characters. Use regular YAML files or directories without globs. Each path must match, with at most 64 distinct files in total. Pull request copies must match the trusted base.</dd>
        <dt><code>registry_rules</code></dt><dd>Up to 64 IDs. After <code>p/</code>, a pack name has 1 to 64 characters. After <code>r/</code>, a rule name has 1 to 192. Start with a lowercase letter or digit. The rest can also include underscores and hyphens, plus periods in rule names.</dd>
      </dl>
      <h2 id="runtime">Runtime settings</h2>
      <p>Use integer milliseconds for timeouts in <code>security.runtime</code>. Settings displays seconds. A smaller repository budget wins.</p>
      <table>
        <thead><tr><th>Key</th><th>Default</th><th>Accepted values</th></tr></thead>
        <tbody>
          <tr><td><code>max_plans</code></td><td>20</td><td>1 to 100</td></tr>
          <tr><td><code>wall_clock_timeout</code></td><td>600000</td><td>60000 to 3600000</td></tr>
          <tr><td><code>per_agent_timeout</code></td><td>300000</td><td>120000 to 600000, within the owner’s limit</td></tr>
          <tr><td><code>evidence_detail</code></td><td>summary</td><td>summary or full, subject to the owner’s choice</td></tr>
        </tbody>
      </table>
      <p>These four keys also work at the root for older files. If you set the same key at both levels, the values must agree. The optional <code>enabled_agents</code> list belongs only under <code>security.runtime</code>. It accepts up to 128 known IDs selected by the owner. When agent access is enabled, use <a href="/api#account">get_scan_settings</a> to find IDs in <code>scan_config.enabled_agents</code>. An ID that the owner has disabled makes the configuration invalid. An empty list selects no runtime agents. All agents start selected, subject to consent and applicability.</p>
    </DocPage>
  );
}
