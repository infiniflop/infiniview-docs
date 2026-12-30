"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, CornerDownLeft } from "lucide-react";
import { FLAT_NAV, NAV } from "./nav-config";

export function SearchDesktopTrigger({ mac, onClick }: { mac: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex h-10 w-full items-center rounded-lg border border-border bg-bg-elevated/70 pl-8 pr-12 text-[13px] text-text-muted transition-colors hover:border-border-accent"
    >
      <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-text-muted" />
      Search docs
      <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2">
        {mac ? "⌘K" : "Ctrl K"}
      </kbd>
    </button>
  );
}

export function SearchMobileTrigger({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label="Search docs"
      onClick={onClick}
      className="flex h-10 w-10 rounded-lg items-center justify-center border border-border text-text-secondary transition-colors hover:border-border-accent hover:text-text"
    >
      <Search className="h-3.5 w-3.5" />
    </button>
  );
}

export { SearchDialog };

function SearchDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FLAT_NAV;
    return FLAT_NAV.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        (item.description ?? "").toLowerCase().includes(q),
    );
  }, [query]);

  function navigate(href: string) {
    onClose();
    router.push(href);
  }

  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  useEffect(() => {
    const el = listRef.current?.children[selected];
    el?.scrollIntoView({ block: "nearest" });
  }, [selected, results]);

  function onInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing || results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelected((s) => Math.min(s + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelected((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      navigate(results[selected].href);
    }
  }

  const groupForItem = (href: string) =>
    NAV.find((g) => g.items.some((it) => it.href === href))?.label ?? "";

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search docs"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 mx-auto mt-[min(20dvh,160px)] w-[calc(100%-2rem)] max-w-[560px] bg-transparent text-text rounded-xl shadow-xl backdrop:bg-bg/80 backdrop:backdrop-blur-[4px]"
    >
      <div className="rounded-xl border border-border bg-bg-elevated">
        <div className="flex items-center border-b border-border pl-4 pr-16">
          <Search className="h-4 w-4 shrink-0 text-text-muted" />
          <input
            aria-label="Search docs"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(0);
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Search docs..."
            className="h-12 min-w-0 flex-1 bg-transparent px-3 text-[15px] text-text placeholder:text-text-muted outline-none"
          />
        </div>
        <div ref={listRef} className="scroll-area max-h-[min(360px,calc(80dvh-4rem))] overflow-y-auto py-2">
          {results.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-[12px] text-text-muted">
              No results for &ldquo;{query}&rdquo;
            </div>
          ) : (
            results.map((item, i) => (
              <button
                key={item.href}
                type="button"
                onClick={() => navigate(item.href)}
                onMouseEnter={() => setSelected(i)}
                onFocus={() => setSelected(i)}
                data-selected={selected === i}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors data-[selected=true]:bg-bg-card"
              >
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-text-muted" />
                <div className="min-w-0 flex-1">
                  <div className="text-[14px] font-medium text-text">
                    {item.title}
                  </div>
                  {item.description && (
                    <div className="mt-0.5 truncate text-[12px] text-text-muted">
                      {item.description}
                    </div>
                  )}
                </div>
                <span className="shrink-0 text-[13px] font-medium text-text-muted">
                  {groupForItem(item.href)}
                </span>
                {selected === i && (
                  <CornerDownLeft className="h-3 w-3 shrink-0 text-accent" />
                )}
              </button>
            ))
          )}
        </div>
        <button type="button" aria-label="Close search" onClick={onClose} className="absolute right-4 top-3">
          <kbd className="text-[10px]">ESC</kbd>
        </button>
      </div>
    </dialog>
  );
}
