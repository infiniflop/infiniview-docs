import { DocsShell } from "@/components/docs-shell";
import { description, logo, origin } from "@/lib/metadata";

const product = "https://infiniview.dev";
const publisher = { "@id": product + "/#organization" };
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", ...publisher, name: "Infiniview", url: product, logo },
    { "@type": "WebSite", name: "Infiniview Docs", url: origin, publisher, description },
    {
      "@type": "SoftwareApplication", name: "Infiniview", url: product, publisher,
      applicationCategory: "DeveloperApplication", operatingSystem: "Web",
    },
  ],
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <DocsShell>{children}</DocsShell>
    </>
  );
}
