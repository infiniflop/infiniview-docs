import type { NextConfig } from "next";
import { FLAT_NAV, markdownHref } from "./components/nav-config";

const mirrors = FLAT_NAV.map(item => markdownHref(item.href));
const resources = [...mirrors, "/llms.txt", "/llms-full.txt"];

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  async redirects() {
    const moved = {
      "/surfaces": "/workspace",
      "/scanners": "/coverage",
      "/trust": "/comparison",
      "/faq": "/troubleshooting",
      "/glossary": "/workspace",
    };
    return Object.entries(moved).flatMap(([from, to]) =>
      ["", ".md"].map(ext => ({ source: from + ext, destination: to + ext, permanent: true })),
    );
  },
  async rewrites() {
    return resources.map(source => ({ source, destination: "/_docs" + source }));
  },
  async headers() {
    const robots = process.env.VERCEL_ENV === "preview"
      ? [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }]
      : [];
    return [...robots, ...resources.map(source => ({
      source,
      headers: [{
        key: "Content-Type",
        value: (source.endsWith(".md") ? "text/markdown" : "text/plain") + "; charset=utf-8",
      }],
    }))];
  },
};

export default nextConfig;
