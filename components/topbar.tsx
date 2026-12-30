"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { MARKETING_URL } from "./nav-config";
import { SearchDesktopTrigger, SearchMobileTrigger, SearchDialog } from "./search";
import { Mark } from "./mark";

const subscribe = () => () => {};
function usesCommandKey() {
  const data = (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData;
  return /Mac|iPhone|iPad/.test(data?.platform ?? navigator.platform);
}

export function Topbar({ mobileNavOpen, onMobileNavToggle, toggleRef }: {
  mobileNavOpen: boolean;
  onMobileNavToggle: () => void;
  toggleRef: React.Ref<HTMLButtonElement>;
}) {
  const mac = useSyncExternalStore(subscribe, usesCommandKey, () => false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 h-[var(--topbar-h)] border-b border-border bg-bg">
      <div className="mx-auto flex h-full max-w-[1480px] items-center gap-4 px-4 md:px-6">
        <a href={MARKETING_URL} className="flex items-center gap-2.5 shrink-0">
          <Mark size={30} />
          <span className="text-lg font-semibold tracking-[-0.04em]">Infiniview <span className="font-normal text-text-muted">Docs</span></span>
        </a>

        <div className="hidden lg:block flex-1 max-w-[420px] ml-auto">
          <SearchDesktopTrigger mac={mac} onClick={() => setSearchOpen(true)} />
        </div>

        <a className="hidden text-sm text-text-secondary hover:text-accent lg:block" href="https://infiniview.dev/preview">Try the demo</a>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <div className="flex items-center gap-2 lg:hidden">
            <SearchMobileTrigger onClick={() => setSearchOpen(true)} />
            <button
              type="button"
              ref={toggleRef}
              aria-expanded={mobileNavOpen}
              aria-controls="docs-navigation"
              aria-label="Toggle navigation"
              onClick={onMobileNavToggle}
              className="flex h-10 w-10 rounded-lg items-center justify-center border border-border text-text-secondary"
            >
              <span className="sr-only">Menu</span>
              <span className="relative block h-3 w-4">
                <span className="absolute inset-x-0 top-0 h-px bg-current" />
                <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
                <span className="absolute inset-x-0 bottom-0 h-px bg-current" />
              </span>
            </button>
          </div>
        </div>

        <a
          href="/quickstart"
          className="primary hidden sm:inline-flex"
        >
          Quickstart
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>

      {searchOpen && <SearchDialog onClose={() => setSearchOpen(false)} />}
    </header>
  );
}
