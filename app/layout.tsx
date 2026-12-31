import { ProductAnalytics } from "./product-analytics";
import { description, icons, logo, origin } from "@/lib/metadata";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const viewport = { themeColor: "#fcfdfb", colorScheme: "light" };
export const metadata: Metadata = { applicationName: "Infiniview Docs", metadataBase: new URL(origin), icons };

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={[GeistSans.variable, GeistMono.variable].join(" ")}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      </head>
      <body>
        {children}
        <Analytics />
        <ProductAnalytics />
      </body>
    </html>
  );
}
