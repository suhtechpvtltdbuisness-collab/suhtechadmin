"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { ChevronDown, LogOut, Menu, Monitor, Moon, Search, Settings, Sun } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { USE_MOCK } from "../../services/config";
import { Avatar } from "../ui";
import { cn } from "../../utils/format";

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const order = ["light", "dark", "system"];
  const Icon = !mounted ? Monitor : theme === "dark" ? Moon : theme === "light" ? Sun : Monitor;
  return (
    <button
      onClick={() => setTheme(order[(order.indexOf(theme) + 1) % order.length])}
      className="grid size-9 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
      aria-label={`Theme: ${mounted ? theme : "system"}. Click to change.`}
      title={mounted ? `Theme: ${theme}` : "Theme"}
    >
      <Icon className="size-[18px]" />
    </button>
  );
}

function UserMenu() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-lg p-1 pr-2 hover:bg-muted"
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <Avatar name={user?.name || "Admin"} size="sm" />
        <span className="hidden text-left md:block">
          <span className="block max-w-32 truncate text-sm font-medium leading-tight text-foreground">{user?.name}</span>
          <span className="block text-xs capitalize leading-tight text-muted-foreground">{user?.role}</span>
        </span>
        <ChevronDown className="hidden size-4 text-muted-foreground md:block" />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-12 z-40 w-56 overflow-hidden rounded-xl border border-border bg-popover p-1 shadow-lg animate-in fade-in zoom-in-95">
          <div className="border-b border-border px-3 py-2.5">
            <p className="truncate text-sm font-medium text-foreground">{user?.name}</p>
            <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
          </div>
          <Link
            href="/settings"
            onClick={() => setOpen(false)}
            role="menuitem"
            className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground hover:bg-muted"
          >
            <Settings className="size-4" /> Settings
          </Link>
          <button
            onClick={logout}
            role="menuitem"
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-muted dark:text-red-400"
          >
            <LogOut className="size-4" /> Sign out
          </button>
        </div>
      )}
    </div>
  );
}

export function Topbar({ onMenu, onSearch }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-md sm:px-6">
      <button onClick={onMenu} className="-ml-1 grid size-9 place-items-center rounded-lg text-muted-foreground hover:bg-muted lg:hidden" aria-label="Open menu">
        <Menu className="size-5" />
      </button>

      <button
        onClick={onSearch}
        className={cn(
          "flex h-9 flex-1 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm text-muted-foreground transition-colors hover:border-primary/40",
          "max-w-xs sm:max-w-sm"
        )}
      >
        <Search className="size-4" />
        <span className="flex-1 truncate text-left">Search sections…</span>
        <kbd className="hidden rounded border border-border px-1.5 text-[10px] sm:inline">Ctrl K</kbd>
      </button>

      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        {USE_MOCK && (
          <span
            className="hidden rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-800 dark:bg-amber-500/15 dark:text-amber-300 sm:inline"
            title="Data is stored in this browser. Set NEXT_PUBLIC_USE_MOCK=false to use the real API."
          >
            Demo data
          </span>
        )}
        <ThemeToggle />
        <UserMenu />
      </div>
    </header>
  );
}
