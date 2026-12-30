"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

export type TocItem = { id: string; title: string; depth?: 2 | 3 };

export function MobileToc({ items }: { items: TocItem[] }) {
  if (items.length === 0) return null;

  return (
    <details className="group rounded-lg bg-bg-card">
      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-[13px] font-medium text-text-muted [&::-webkit-details-marker]:hidden">
        On this page
        <ChevronDown className="h-3.5 w-3.5 group-open:rotate-180" />
      </summary>
      <ul className="space-y-1.5 px-4 pb-3">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
              className="block text-[13px] text-text-secondary hover:text-accent"
              style={{ paddingLeft: item.depth === 3 ? "12px" : undefined }}
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function OnThisPage({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!nav.current) return;
    const elements = items
      .map((it) => document.getElementById(it.id))
      .filter((el): el is HTMLElement => !!el);
    if (elements.length === 0) return;

    let anchors: { id: string; top: number }[] = [];
    let bottom = 0;

    function update() {
      if (!anchors.length) return;
      const y = Math.round(window.scrollY);
      if (y >= bottom) {
        // Several headings can share the last reachable scroll position.
        const hash = location.hash.slice(1);
        const target = anchors.find((a) => a.top >= bottom && a.id === hash);
        const fallback = bottom > 0 ? anchors[anchors.length - 1] : anchors[0];
        setActive((target ?? fallback).id);
        return;
      }
      setActive(anchors.findLast((a) => a.top <= y)?.id ?? anchors[0].id);
    }

    function measure() {
      if (!nav.current?.offsetWidth) {
        anchors = [];
        return;
      }
      bottom = document.documentElement.scrollHeight - window.innerHeight;
      anchors = elements.map((el) => {
        const margin = parseFloat(getComputedStyle(el).scrollMarginTop);
        const top = el.getBoundingClientRect().top + window.scrollY - margin;
        return { id: el.id, top: Math.round(top) };
      });
      update();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    observer.observe(nav.current);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
    };
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav ref={nav} aria-label="On this page" className="text-[14px]">
      <div className="mb-3 text-[13px] font-medium text-text-muted">
        On this page
      </div>
      <ul className="space-y-px">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              data-depth={item.depth ?? 2}
              className="toc-link"
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
