import { DocPage } from "@/components/doc-page";
import { docMetadata } from "@/lib/metadata";

const description = "Decide which values the app can use during setup and what the reviewer may see when it runs.";
export const metadata = docMetadata("/safety", description);

export default function Page() {
  return (
    <DocPage
      href="/safety"
      title="Environment variables"
      description={description}
      toc={[
        { id: "scope", title: "Use a test environment" },
        { id: "values", title: "Manage saved values" },
        { id: "boundaries", title: "Understand what runs can access" },
      ]}
    >
      <h2 id="scope">Use a test environment</h2>
      <p>Prepare a staging account with the minimum permissions needed to start your app. Use disposable test data. Keep production credentials and personal information out of the repository, configuration file, terminal output and browser pages.</p>
      <h2 id="values">Manage saved values</h2>
      <p>Open <strong>Settings</strong>, choose <strong>Environment variables</strong> and select the repository. Add each name and value there or during manual scan setup. Values entered during setup are saved before the scan starts and can be used again on future manual scans.</p>
      <p>Paste or upload a <code>.env</code> file to import several entries. Names can contain up to 128 letters, digits and underscores and cannot begin with a digit. Quotes preserve spaces and literal hash signs. Variable references and shell substitutions stay literal. If a file repeats a name, the final assignment wins.</p>
      <p>Each repository can store up to 64 entries and 64 KiB in total, counting names, values and separators. Saved values are encrypted and cannot be revealed in Settings. Saving the same name again replaces the old value permanently. Use <strong>Edit</strong> to replace a value or <strong>Delete</strong> to remove it. If you see <strong>Upgrade encryption</strong>, use it to update an older entry.</p>
      <h2 id="boundaries">Understand what runs can access</h2>
      <p>Leave <strong>Secret</strong> checked for sensitive values. If every variable is marked as plain configuration, those values can reach the review agents and sandbox and appear in evidence. A port number is a typical plain setting.</p>
      <p>Pull request code does not receive saved values, even for branches in the same repository. A setup that succeeds in a manual scan can therefore fail on a pull request. Give the project a safe test mode that works without privileged access.</p>
      <p>A sandbox limits where the app runs. The app can still display or log data you provide. Review <a href="/exports">exported evidence</a> before sharing it. If a credential appears in output, revoke it at its source and replace the stored value.</p>
    </DocPage>
  );
}
