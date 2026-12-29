import { topics } from "./topics";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import type { Metadata } from "next";
export const origin = "https://docs.infiniview.dev";

// Evaluate once per server module, including at prerender time for the manifest.
function asset(file: string) {
  const bytes = readFileSync(`public/${file}`);
  const version = createHash("sha256").update(bytes).digest("hex").slice(0, 16);
  return `${origin}/${file}?v=${version}`;
}

export const icons: Metadata["icons"] = {
  icon: [
    { url: asset("favicon.ico"), sizes: "16x16 32x32 48x48", type: "image/x-icon" },
    { url: asset("icon.svg"), sizes: "any", type: "image/svg+xml" },
    { url: asset("icon1.png"), sizes: "96x96", type: "image/png" },
  ],
  apple: { url: asset("apple-icon.png"), sizes: "180x180", type: "image/png" },
};
export const logo = asset("icon-512.png");
export const smallIcon = asset("icon-192.png");
export const maskable = asset("icon-maskable-512.png");
export const description = "Guides for reviewing GitHub pull requests, configuring scans and inspecting findings with Infiniview.";


export function docMetadata(path: keyof typeof topics, description: string): Metadata {
  const topic = topics[path];
  const image = asset(`share/${path.slice(1) || "home"}.jpg`);
  const url = origin + path;
  const text = { title: `${topic} | Infiniview Docs`, description };
  const alt = `Infiniview Docs: ${topic} against a sunlit sky and waves.`;
  return {
    ...text,
    alternates: path === "/404" ? null : { canonical: url },
    robots: { index: path !== "/404" && process.env.VERCEL_ENV !== "preview", follow: true },
    openGraph: {
      ...text, type: path === "/404" ? "website" : "article", siteName: "Infiniview Docs", locale: "en_US", url,
      images: [{ url: image, width: 1200, height: 630, type: "image/jpeg", alt }],
    },
    twitter: { ...text, card: "summary_large_image", images: [{ url: image, alt }] },
  };
}
