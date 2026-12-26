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

export const metadata: Metadata = {
  title: {
    default: "Infiniview Docs",
    template: "%s | Infiniview Docs",
  },
  description:
    "Current product documentation for launching scans, configuring GitHub automation, reviewing findings, and exporting proof from Infiniview.",
  metadataBase: new URL("https://docs.infiniview.dev"),
  openGraph: {
    type: "website",
    siteName: "Infiniview Docs",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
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
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
