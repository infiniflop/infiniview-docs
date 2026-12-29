import { description, icons, logo, origin } from "@/lib/metadata";
import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import { cn } from "@/lib/utils";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600"],
});

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf6" },
    { media: "(prefers-color-scheme: dark)", color: "#07080b" },
  ],
};
export const metadata: Metadata = { metadataBase: new URL(origin), icons };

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

const themeInitScript = `(function(){
  var theme;
  try {
    var cookie = document.cookie.match(/(?:^|; *)theme=(light|dark)(?:;|$)/);
    if (cookie) theme = cookie[1];
  } catch {}
  try {
    if (!theme) theme = localStorage.getItem('theme');
  } catch {}
  if (theme !== 'light' && theme !== 'dark') {
    theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  if (theme === 'light') document.documentElement.classList.add('light');
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn(interTight.variable, jetbrains.variable)} suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
