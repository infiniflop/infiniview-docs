"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type TocItem = { id: string; title: string; depth?: 2 | 3 };

export function MobileToc({ items }: { items: TocItem[] }) {
  const [open, setOpen] = useState(false);

  if (items.length === 0) return null;

  return (
    <div className="border border-border">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-4 py-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-text-muted"
      >
        On this page
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform",
            open && "rotate-180",
          )}
        />
      </button>
      {open && (
        <ul className="border-t border-border px-4 py-3 space-y-1.5">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="block text-[13px] text-text-secondary transition-colors hover:text-lime"
                style={{ paddingLeft: (item.depth ?? 2) === 3 ? "12px" : undefined }}
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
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
    <nav ref={nav} aria-label="On this page" className="text-[12.5px]">
      <div className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-text-muted">
        On this page
      </div>
      <ul className="space-y-px">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              data-depth={item.depth ?? 2}
              className={cn(
                "toc-link",
                active === item.id &&
                  "text-lime border-l-lime hover:text-lime hover:border-l-lime",
              )}
              style={
                active === item.id
                  ? { color: "var(--color-lime)", borderLeftColor: "var(--color-lime)" }
                  : undefined
              }
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
