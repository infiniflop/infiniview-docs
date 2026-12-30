import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { OnThisPage, MobileToc, type TocItem } from "./on-this-page";
import { Pager } from "./pager";
import { FLAT_NAV, markdownHref, NAV } from "./nav-config";

export function DocPage({
  href,
  title,
  description,
  toc = [],
  children,
}: {
  href: string;
  title: string;
  description?: string;
  toc?: TocItem[];
  children: React.ReactNode;
}) {
  const group = NAV.find((g) => g.items.some((it) => it.href === href));
  const item = FLAT_NAV.find((it) => it.href === href);
  const breadcrumb = group?.label ?? "";
  const editPath =
    href === "/"
      ? "app/(docs)/page.tsx"
      : `app/(docs)${href}/page.tsx`;

  return (
    <div className="grid grid-cols-1 gap-12 xl:grid-cols-[minmax(0,1fr)_220px]">
      <article className="min-w-0">
        <div className="mb-5 flex items-center gap-2 text-sm text-text-muted">
          <Link href="/" className="hover:text-accent">
            Docs
          </Link>
          {breadcrumb && (
            <>
              <ChevronRight className="h-3 w-3 text-text-muted" />
              <span>{breadcrumb}</span>
            </>
          )}
          {item && (
            <>
              <ChevronRight className="h-3 w-3 text-text-muted" />
              <span className="text-text-secondary">{item.title}</span>
            </>
          )}
        </div>

        <header className="mb-6">
          <h1 className="text-[clamp(30px,4vw,42px)] font-semibold leading-[1.1] tracking-[-0.045em]">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-text-secondary">
              {description}
            </p>
          )}
        </header>

        {toc.length > 0 && (
          <div className="xl:hidden mb-8">
            <MobileToc items={toc} />
          </div>
        )}

        <div className="prose max-w-3xl">{children}</div>

        <Pager href={href} />

        <div className="mt-6 flex flex-wrap gap-2 text-sm text-text-muted">
          <a href={markdownHref(href)} rel="alternate" type="text/markdown" className="mr-5 hover:text-accent">
            Markdown
          </a>
          <a
            href={`https://github.com/infiniflop/infiniview-docs/edit/main/${editPath}`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            Edit on GitHub
          </a>
        </div>
      </article>

      <aside className="hidden xl:block">
        <div className="sticky top-[calc(var(--topbar-h)+24px)]">
          <OnThisPage items={toc} />
        </div>
      </aside>
    </div>
  );
}
