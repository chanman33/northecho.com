"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Wordmark } from "@/components/ui/Wordmark";

type Audience = "capacity" | "capital";

const capitalNav = [
  { href: "#invest", label: "Invest" },
  { href: "#lend", label: "Lend" },
  { href: "#advise", label: "Advise" },
];

const capacityNav = [
  { href: "#hardware", label: "Hardware" },
  { href: "#deployments", label: "Deployments" },
  { href: "#capacity", label: "Capacity" },
];

export function SiteHome({
  capacity,
  capital,
}: {
  capacity: React.ReactNode;
  capital: React.ReactNode;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const audience: Audience = searchParams.get("audience") === "capital" ? "capital" : "capacity";

  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0 });
  }, [audience]);

  function select(next: Audience) {
    const params = new URLSearchParams(searchParams.toString());
    if (next === "capital") params.set("audience", "capital");
    else params.delete("audience");
    const query = params.toString();
    router.replace(query ? `/?${query}` : "/", { scroll: false });
  }

  const nav = audience === "capital" ? capitalNav : capacityNav;

  return (
    <main className="min-h-screen bg-canvas">
      <header className="border-b border-canvas-border">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-5">
          <div className="flex flex-1 items-center justify-between gap-6 md:flex-none md:justify-start md:gap-10">
          <Wordmark />
          <div
            role="tablist"
            aria-label="Audience"
            className="flex items-center gap-4 sm:gap-6"
          >
            <AudienceTab
              selected={audience === "capacity"}
              controls="capacity-view"
              onSelect={() => select("capacity")}
            >
              Capacity
            </AudienceTab>
            <AudienceTab
              selected={audience === "capital"}
              controls="capital-view"
              onSelect={() => select("capital")}
            >
              Capital
            </AudienceTab>
          </div>
          </div>
          <nav className="ml-auto hidden items-center gap-8 text-label font-bold uppercase text-ink-faint lg:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="transition-colors hover:text-accent">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="hidden md:block">
            {audience === "capital" ? (
              <Button href="#capital-next" variant="secondary">
                Start a conversation
              </Button>
            ) : (
              <Button href="#capacity" variant="secondary">
                Request capacity
              </Button>
            )}
          </div>
        </div>
      </header>

      <div
        id={audience === "capital" ? "capital-view" : "capacity-view"}
        role="tabpanel"
      >
        {audience === "capital" ? capital : capacity}
      </div>

      <footer className="border-t border-canvas-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between">
          <span className="label-dim shrink-0">
            {audience === "capital" ? "North Echo · Capital for neoclouds" : "North Echo"}
          </span>
          {audience === "capacity" && (
            <span className="label-legal">Operations and financing</span>
          )}
        </div>
      </footer>
    </main>
  );
}

function AudienceTab({
  selected,
  controls,
  onSelect,
  children,
}: {
  selected: boolean;
  controls: string;
  onSelect: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      aria-controls={controls}
      onClick={onSelect}
      className={`text-label font-bold uppercase transition-colors ${
        selected ? "text-accent" : "text-ink-muted hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}
