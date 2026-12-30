import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getPager } from "./nav-config";

export function Pager({ href }: { href: string }) {
  const { prev, next } = getPager(href);
  if (!prev && !next) return null;
  return (
    <div className="mt-12 grid gap-3 sm:grid-cols-2">
      {prev ? (
        <Link
          href={prev.href}
          className="group flex flex-col gap-2 rounded-xl bg-bg-card p-4 transition-colors hover:bg-bg-elevated"
        >
          <span className="flex items-center gap-1.5 text-[13px] font-medium text-text-secondary">
            <ArrowLeft className="h-3 w-3" /> Previous
          </span>
          <span className="text-[15px] font-medium text-text transition-colors group-hover:text-accent">
            {prev.title}
          </span>
        </Link>
      ) : (
        <div className="bg-bg" />
      )}
      {next ? (
        <Link
          href={next.href}
          className="group flex flex-col items-end gap-2 rounded-xl bg-bg-card p-4 text-right transition-colors hover:bg-bg-elevated"
        >
          <span className="flex items-center gap-1.5 text-[13px] font-medium text-text-secondary">
            Next <ArrowRight className="h-3 w-3" />
          </span>
          <span className="text-[15px] font-medium text-text transition-colors group-hover:text-accent">
            {next.title}
          </span>
        </Link>
      ) : (
        <div className="bg-bg" />
      )}
    </div>
  );
}
