// Caelus Pattern: react-hub-console (Surface: product_ui, v1.2.0 — React + Tailwind)
// Desktop Agent Hub Hosted Backend & Local Console Shell:
// - Unified One-Button Light <-> Dark theme via `useCaelusTheme()` + `<CaelusThemeToggle variant="pill" />`
// - Calm Stone (Light) / Velvet (Dark) left nav rail separated by 1px hairline
// - Single live connectivity pill per viewport + accessible CaelusDrawer (hosts CaelusRotaryDial)
import React, { useState } from "react";
import {
  CaelusWordmark,
  CaelusThemeToggle,
  useCaelusTheme,
  CaelusStatusPill,
  CaelusDrawer,
} from "@caelus/brand/react";

export function CaelusHubConsoleShell({
  navItems,
  activeNav,
  onNav,
  online,
  hubLabel = "caelus-hub.local",
  inspector,
  onCloseInspector,
  children,
}) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { resolvedTheme, toggleTheme } = useCaelusTheme({ defaultMode: "light" });

  return (
    <div
      data-caelus-theme={resolvedTheme}
      className="min-h-screen flex bg-caelus-ivory text-caelus-ink font-sans overflow-x-clip"
    >
      {/* Left Navigation Rail (236px desktop, Stone Light / Velvet Dark) */}
      <aside className="hidden lg:flex w-[236px] shrink-0 flex-col bg-caelus-stone border-r border-subtle p-5 gap-6">
        <div className="flex flex-col gap-1 pb-4 border-b border-subtle">
          <CaelusWordmark height={17} />
          <span className="font-mono text-xs text-caelus-ink-muted">{hubLabel}</span>
        </div>

        <nav aria-label="Console sections" className="flex flex-col gap-1">
          {navItems.map((item) => {
            const active = item.id === activeNav;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNav(item.id)}
                aria-current={active ? "page" : undefined}
                className={`caelus-press min-h-[44px] px-3 rounded-sm flex items-center gap-3 text-sm font-medium text-left whitespace-nowrap transition-colors ${
                  active
                    ? "bg-caelus-surface text-caelus-ink shadow-caelus-subtle border border-subtle"
                    : "text-caelus-ink-2 hover:bg-caelus-ivory"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Operational Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header
          className="px-5 lg:px-10 py-4 border-b border-subtle flex items-center justify-between gap-3"
          style={{ background: "linear-gradient(180deg, var(--caelus-dawn-soft) 0%, var(--caelus-ivory) 100%)" }}
        >
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open menu"
              className="caelus-press min-w-[44px] min-h-[44px] rounded-sm border border-subtle bg-caelus-surface inline-flex items-center justify-center"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
            <CaelusWordmark height={16} />
          </div>

          <div className="ml-auto flex items-center gap-2.5">
            <CaelusThemeToggle theme={resolvedTheme} onToggle={toggleTheme} variant="pill" />
            <CaelusStatusPill tone={online ? "hardware_live" : "local"}>
              {online ? "Cloud AI Active" : "Local LAN"}
            </CaelusStatusPill>
          </div>
        </header>

        <main className="flex-1 px-5 lg:px-10 py-7 max-w-[1160px] w-full">{children}</main>
      </div>

      <CaelusDrawer
        open={Boolean(inspector)}
        onClose={onCloseInspector}
        title={inspector?.title}
        subtitle={inspector?.subtitle}
        side="right"
      >
        {inspector?.content}
      </CaelusDrawer>

      <CaelusDrawer open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} title="Caelus Hub" side="bottom">
        <div className="flex flex-col gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onNav(item.id);
                setMobileNavOpen(false);
              }}
              className="caelus-press min-h-[44px] px-4 rounded-sm text-left text-sm font-medium border border-subtle bg-caelus-ivory"
            >
              {item.label}
            </button>
          ))}
        </div>
      </CaelusDrawer>
    </div>
  );
}
