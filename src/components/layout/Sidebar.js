"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, X } from "lucide-react";
import { isActive, navigation } from "../../config/navigation";
import { cn } from "../../utils/format";
import { Logo } from "../ui";
import { WEBSITE_URL } from "../../services/config";

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <Logo size="sm" />
      <span className="leading-tight">
        <span className="block text-sm font-semibold text-foreground">SUH Tech</span>
        <span className="block text-xs text-muted-foreground">Admin Panel</span>
      </span>
    </Link>
  );
}

function NavList({ onNavigate }) {
  const pathname = usePathname();
  return (
    <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4" aria-label="Admin">
      {navigation.map((group) => (
        <div key={group.label}>
          <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80">{group.label}</p>
          <ul className="space-y-0.5">
            {group.items.map((navItem) => {
              const active = isActive(pathname, navItem);
              const Icon = navItem.icon;
              return (
                <li key={navItem.href}>
                  <Link
                    href={navItem.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <Icon className={cn("size-[18px] shrink-0", active ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                    {navItem.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function Footer() {
  return (
    <div className="border-t border-border p-3">
      <a
        href={WEBSITE_URL}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
      >
        View website <ExternalLink className="size-4" />
      </a>
    </div>
  );
}

export function Sidebar({ mobileOpen, onClose }) {
  return (
    <>
      {/* Desktop */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-card lg:flex">
        <div className="flex h-16 items-center border-b border-border px-5">
          <Brand />
        </div>
        <NavList />
        <Footer />
      </aside>

      {/* Mobile off-canvas */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50 animate-in fade-in" onClick={onClose} />
          <aside className="relative flex h-full w-72 max-w-[85vw] flex-col bg-card shadow-2xl animate-in slide-in-from-left">
            <div className="flex h-16 items-center justify-between border-b border-border px-5">
              <Brand />
              <button onClick={onClose} className="rounded-md p-1 text-muted-foreground hover:bg-muted" aria-label="Close menu">
                <X className="size-5" />
              </button>
            </div>
            <NavList onNavigate={onClose} />
            <Footer />
          </aside>
        </div>
      )}
    </>
  );
}
