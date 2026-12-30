import { DocPage } from "@/components/doc-page";
import { docMetadata } from "@/lib/metadata";

const description = "Use the score to prioritize a closer look at cryptography in the files examined. It measures exposure in that sample.";
export const metadata = docMetadata("/quantum", description);

export default function Page() {
  return (
    <DocPage
      href="/quantum"
      title="Quantum Readiness"
      description={description}
      toc={[
        { id: "score", title: "Read the free score" },
        { id: "method", title: "How the score is calculated" },
        { id: "inventory", title: "Paid inventory reference" },
      ]}
    >
      <h2 id="score">Read the free score</h2>
      <p>Open <strong>Quantum Readiness</strong> on a completed run. The score is free, including during early access, and uses no additional scan allowance. The review that produces the inventory still counts toward your scan limit.</p>
      <p>Read the file counts alongside the score. Check how many files the run examined or skipped and how many assets it scored. A pull request score can include unchanged files even when the findings focus on the diff.</p>
      <p><strong>No cryptography inventory</strong> means the run has no inventory to display. <strong>No score</strong> means the inventory contains no eligible assets. Neither result counts as 100.</p>
      <h2 id="method">How the score is calculated</h2>
      <p>Open <strong>Score details</strong> to see the breakdown. A higher score means less weighted exposure among the assets scored. Library declarations alone cannot establish which algorithms the app uses. The calculation excludes them, protocol-only records and uses whose exposure remains undetermined.</p>
      <p>Each classically weak use or exposed key exchange or encryption adds one penalty point. Exposed signatures and exposed uses of unknown purpose add 0.75 each. AES-128 and AES-192 add 0.25 each. Infiniview divides the total penalty by the number of scored assets, subtracts that fraction from one and rounds to a percentage.</p>
      <p>For example, one penalty point across four scored assets gives 75 out of 100. The explicitly unconfirmed scenario for 256-bit elliptic curves does not affect the score.</p>
      <h2 id="inventory">Paid inventory reference</h2>
      <p>Early Access and Free include the summary. Paid upgrades are off during early access. An active paid plan adds per-asset findings, inventory detail, standards mapping, fix proposals and <a href="/exports#cbom">CycloneDX export</a>. Review each use in context before changing it. Hybrid ML-KEM proposals depend on separate repository approval.</p>
      <p>Where configured, paid TLS checks distinguish verified domains you control from declared vendor hosts. A vendor result describes only the connection observed. Certificate findings can flag Chrome trust changes affecting P-256 certificate authorities. Domain verification, vendor declarations and hybrid proposals may require configuration outside the dashboard. No score or report certifies a deployment.</p>
    </DocPage>
  );
}
