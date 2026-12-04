"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BrainCircuit,
  Code2,
  Layers,
  LayoutDashboard,
  Map,
  MessagesSquare,
  Network,
  PanelLeftClose,
  PanelLeftOpen,
  Radar,
  Share2
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { AppearanceMenu } from "@/components/layout/appearance-menu";
import { LogoutButton } from "@/components/auth/logout-button";
import { ContentLangToggle } from "@/components/ui/content-lang-toggle";
import { useContentLang } from "@/lib/content-lang";

type NavItem = { href: string; label: string; icon: LucideIcon };
type NavGroup = { title?: string; items: NavItem[] };

const navGroups: NavGroup[] = [
  { items: [{ href: "/", label: "Today", icon: LayoutDashboard }] },
  {
    title: "Learn",
    items: [
      { href: "/patterns", label: "Patterns", icon: Map },
      { href: "/pattern-drill", label: "Pattern drill", icon: BrainCircuit },
      { href: "/problems", label: "Problems", icon: Code2 }
    ]
  },
  {
    title: "Interview",
    items: [
      { href: "/interview", label: "Questions", icon: MessagesSquare },
      { href: "/share-requests", label: "Requests", icon: Share2 },
      { href: "/flashcards", label: "Flashcards", icon: Layers }
    ]
  },
  {
    title: "Insights",
    items: [
      { href: "/knowledge-map", label: "Knowledge map", icon: Network },
      { href: "/gaps", label: "Gap map", icon: Radar }
    ]
  }
];

const allItems = navGroups.flatMap((g) => g.items);

const RAIL_KEY = "qa-quest-sidebar-collapsed";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`) || (href === "/interview" && pathname.startsWith("/interview"));
}

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 rounded-lg text-foreground" aria-label="QA Quest home">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ink font-display text-[0.95rem] font-bold text-white">
        Q
      </span>
      {!compact ? <span className="font-display text-lg font-semibold tracking-tight">QA Quest</span> : null}
    </Link>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/";
  const isLogin = pathname === "/login";
  const wideRoute =
    /^\/problems\/[^/]+$/.test(pathname) ||
    /^\/interview\/(testing|csharp|java|python|oop)\/[^/]+$/.test(pathname) ||
    /^\/interview-questions\/(?!new$|bulk$)[^/]+(\/edit)?$/.test(pathname) ||
    pathname === "/knowledge-map";

  // null = follow the route default (rail on wide work screens), boolean = user's choice.
  const [userCollapsed, setUserCollapsed] = useState<boolean | null>(null);
  useEffect(() => {
    try {
      const v = localStorage.getItem(RAIL_KEY);
      if (v === "1" || v === "0") setUserCollapsed(v === "1");
    } catch {
      // ignore
    }
  }, []);
  const collapsed = userCollapsed ?? wideRoute;
  const toggleCollapsed = () => {
    const next = !collapsed;
    setUserCollapsed(next);
    try {
      localStorage.setItem(RAIL_KEY, next ? "1" : "0");
    } catch {
      // ignore
    }
  };

  if (isLogin) {
    return (
      <div className="min-h-screen px-4 py-8">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
          <div className="flex items-center justify-between">
            <Logo />
            <AppearanceMenu />
          </div>
          <main>{children}</main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen lg:flex">
      {/* Mobile / tablet: top bar + scrollable nav */}
      <div className="sticky top-0 z-30 border-b border-border bg-card lg:hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <Logo />
          <div className="flex items-center gap-2">
            <HeaderContentLangToggle />
            <AppearanceMenu />
          </div>
        </div>
        <nav aria-label="Main" className="flex gap-1 overflow-x-auto px-3 pb-2">
          {allItems.map((item) => {
            const active = isActive(pathname, item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition",
                  active ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" aria-hidden />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Desktop sidebar */}
      <aside
        className={cn(
          "sticky top-0 z-30 hidden h-screen shrink-0 flex-col border-r border-border bg-card py-5 transition-[width] duration-200 lg:flex",
          collapsed ? "w-[4.5rem] items-center px-2" : "w-64 px-3"
        )}
      >
        <div className={cn("flex items-center", collapsed ? "flex-col gap-3" : "justify-between px-2")}>
          <Logo compact={collapsed} />
          <button
            type="button"
            onClick={toggleCollapsed}
            className="rounded-lg p-1.5 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
        </div>

        <nav aria-label="Main" className="mt-5 flex w-full flex-1 flex-col overflow-y-auto">
          {navGroups.map((group, gi) => (
            <div key={group.title ?? gi} className={cn("flex flex-col gap-0.5", gi > 0 && "mt-4")}>
              {group.title ? (
                collapsed ? (
                  <div className="mx-auto mb-1 h-px w-6 bg-border" aria-hidden />
                ) : (
                  <div className="px-3 pb-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                    {group.title}
                  </div>
                )
              ) : null}
              {group.items.map((item) => {
                const active = isActive(pathname, item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    aria-label={collapsed ? item.label : undefined}
                    title={collapsed ? item.label : undefined}
                    className={cn(
                      "flex items-center rounded-lg text-sm font-medium transition",
                      collapsed ? "mx-auto h-10 w-10 justify-center" : "gap-2.5 px-3 py-2",
                      active ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    <Icon className="h-[1.125rem] w-[1.125rem] shrink-0" aria-hidden />
                    {!collapsed ? item.label : null}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div
          className={cn(
            "mt-3 flex w-full border-t border-border pt-3",
            collapsed ? "flex-col items-center gap-2" : "items-center justify-between gap-2 px-1"
          )}
        >
          <HeaderContentLangToggle className={collapsed ? "flex-col" : undefined} />
          <div className={cn("flex items-center gap-1.5", collapsed && "flex-col")}>
            <AppearanceMenu placement="top-start" />
            {!collapsed ? <LogoutButton /> : null}
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-6 md:px-8 lg:px-10 lg:py-9">
        <div className={cn("mx-auto w-full", wideRoute ? "max-w-[min(100%,92rem)]" : "max-w-6xl")}>{children}</div>
      </main>
    </div>
  );
}

function HeaderContentLangToggle({ className }: { className?: string }) {
  const { lang, setLang } = useContentLang();
  return <ContentLangToggle value={lang} onChange={setLang} className={className} />;
}
