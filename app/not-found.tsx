import { docMetadata } from "@/lib/metadata";
import { Mark } from "@/components/mark";
import Link from "next/link";

export const metadata = docMetadata(
  "/404",
  "This guide is missing. Infiniview reviews pull requests and tests supported apps in a sandbox. Browse the docs to configure scans and interpret findings.",
);

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4">
      <Mark />
      <h1 className="mt-6 text-[clamp(48px,6vw,72px)] font-extrabold leading-none tracking-[-0.04em]">
        404
      </h1>
      <p className="mt-3 text-[15px] text-text-secondary">
        This page doesn&rsquo;t exist in the docs.
      </p>
      <Link
        href="/"
        className="primary mt-8"
      >
        Back to docs
      </Link>
    </main>
  );
}
