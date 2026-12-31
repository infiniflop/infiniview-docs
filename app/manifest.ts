import { description, logo, maskable, smallIcon } from "@/lib/metadata";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Infiniview Docs",
    short_name: "Infiniview Docs",
    description,
    start_url: "/",
    lang: "en",
    id: "/",
    scope: "/",
    display: "browser",
    background_color: "#fcfdfb",
    theme_color: "#fcfdfb",
    icons: [
      { src: smallIcon, sizes: "192x192", type: "image/png", purpose: "any" },
      { src: logo, sizes: "512x512", type: "image/png", purpose: "any" },
      { src: maskable, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
