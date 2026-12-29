import { docMetadata } from "@/lib/metadata";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";

export const metadata = docMetadata(
  "/surfaces",
  "Find reviews and manage your workspace",
  "Find reviews, filter findings, compare past runs and change repository settings from the Infiniview dashboard.",
);

export default function SurfacesPage() {
  return (
    <DocPage
      href="/surfaces"
      title="Workspace"
      description="Start a review, triage a finding, or look up an earlier run from the same workspace."
      toc={[
        { id: "destinations", title: "Four destinations", depth: 2 },
        { id: "palette", title: "Keyboard shortcuts", depth: 2 },
        { id: "theme", title: "Appearance", depth: 2 },
      ]}
    >
      <h2 id="destinations" className="anchor-target">Four destinations</h2>
      <table>
        <thead><tr><th>Destination</th><th>What to do here</th><th>Keys</th></tr></thead>
        <tbody>
          <tr><td>Reviews</td><td>Start a review or open one to inspect its runs and rerun options.</td><td><kbd>G R</kbd></td></tr>
          <tr><td>Findings</td><td>Filter issues across reviews and inspect the <Link href="/findings">evidence</Link> for a finding.</td><td><kbd>G F</kbd></td></tr>
          <tr><td>History</td><td>Find an earlier run and check its status and coverage.</td><td><kbd>G H</kbd></td></tr>
          <tr><td>Settings</td><td>Manage GitHub automation, repository variables and your <Link href="/billing">scan allowance</Link>.</td><td><kbd>G S</kbd></td></tr>
        </tbody>
      </table>
      <h2 id="palette" className="anchor-target">Keyboard shortcuts</h2>
      <p>
        Press <kbd>⌘K</kbd> or <kbd>Ctrl+K</kbd> to open the command palette.
        Search for a review or finding, or jump to a destination.
        Press <kbd>N</kbd> to start a new review when that action is available.
      </p>
      <p>
        For the two-key shortcuts, press <kbd>G</kbd>, then the second letter within one second.
        These sequences and <kbd>N</kbd> pause while you type or have a menu, dialog or palette open.
      </p>
      <h2 id="theme" className="anchor-target">Appearance</h2>
      <p>Choose a light or dark theme, or use the system setting to follow your device.</p>
    </DocPage>
  );
}
