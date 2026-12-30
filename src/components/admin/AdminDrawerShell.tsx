"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  Building2,
  ClipboardList,
  ExternalLink,
  FileText,
  Globe,
  Inbox,
  LayoutDashboard,
  Menu,
  MessageSquareQuote,
  PanelLeftClose,
  PanelLeftOpen,
  Receipt,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";
import { QCA_EASE } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  badge?: string;
}

const PRIMARY_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/admin?tab=overview", icon: LayoutDashboard },
  { label: "Courses (CRUD)", href: "/admin?tab=courses", icon: BookOpen },
  { label: "Live Tuition", href: "/admin?tab=tuition", icon: Video },
  { label: "Articles & SEO", href: "/admin?tab=articles", icon: FileText },
  { label: "Enquiry CRM", href: "/admin?tab=crm", icon: Inbox },
  { label: "Testimonials", href: "/admin?tab=testimonials", icon: MessageSquareQuote },
  { label: "Orders & Rev", href: "/admin?tab=orders", icon: Receipt },
  { label: "Safeguarding", href: "/admin?tab=safeguarding", icon: ShieldAlert },
  { label: "B2B Accounts", href: "/admin?tab=b2b", icon: Building2 },
  { label: "Banner CMS", href: "/admin?tab=cms", icon: Sparkles },
  { label: "Audit Log", href: "/admin?tab=audit", icon: ClipboardList },
];

const CONSOLE_ITEMS: NavItem[] = [
  { label: "Lesson Studio", href: "/admin/editor", icon: FileText, badge: "CMS" },
  { label: "International Ops", href: "/admin/international", icon: Globe, badge: "v2" },
  { label: "AI & Gov Console", href: "/admin/v3", icon: ShieldCheck, badge: "v3" },
];

export function AdminDrawerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || "overview";

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("qca_admin_collapsed");
      if (saved === "1") setCollapsed(true);
    } catch {}
  }, []);

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("qca_admin_collapsed", next ? "1" : "0");
      } catch {}
      return next;
    });
  };

  const isActive = (href: string) => {
    if (href.startsWith("/admin?tab=")) {
      const tab = href.split("=")[1];
      return pathname === "/admin" && activeTab === tab;
    }
    return pathname === href;
  };

  const renderLinks = (isMini: boolean, onNavigate?: () => void) => (
    <div className="flex h-full flex-col">
      {/* Studio Brand Bar */}
      <div
        className={cn(
          "flex h-14 items-center border-b border-line/80 px-3",
          isMini ? "justify-center" : "justify-between"
        )}
      >
        {!isMini && (
          <Link href="/admin" className="flex items-center gap-2 truncate" onClick={onNavigate}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo.png" alt="QCA Logo" className="h-7 w-7 object-contain" />
            <div className="truncate leading-tight">
              <p className="font-display text-xs font-extrabold tracking-wider text-ink">
                QCA <span className="text-quantum-cyan">STUDIO</span>
              </p>
              <p className="text-[10px] text-ink-faint">Admin Control</p>
            </div>
          </Link>
        )}
        <button
          type="button"
          onClick={onNavigate ? onNavigate : toggleCollapsed}
          aria-label={isMini ? "Expand admin sidebar" : "Collapse admin sidebar"}
          title={isMini ? "Expand menu" : "Collapse menu"}
          className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-navy-850 text-ink-secondary transition hover:border-quantum-cyan/50 hover:text-quantum-cyan"
        >
          {onNavigate ? (
            <X className="h-4 w-4" />
          ) : isMini ? (
            <PanelLeftOpen className="h-4 w-4" />
          ) : (
            <PanelLeftClose className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Scrollable menu lists */}
      <nav className="flex-1 overflow-y-auto px-2 py-3">
        {!isMini && (
          <p className="mb-1.5 px-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-faint">
            Manage Academy
          </p>
        )}
        <ul className="space-y-0.5">
          {PRIMARY_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  title={isMini ? item.label : undefined}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-xl px-2.5 py-2 text-xs font-semibold transition",
                    isMini && "justify-center px-0",
                    active
                      ? "bg-quantum-cyan/15 text-quantum-cyan"
                      : "text-ink-secondary hover:bg-navy-800 hover:text-ink"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId={onNavigate ? "admin-drawer-active-m" : "admin-drawer-active-d"}
                      transition={{ duration: 0.22, ease: QCA_EASE }}
                      className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-quantum-cyan shadow-[0_0_10px_rgb(var(--qca-cyan)/0.8)]"
                    />
                  )}
                  <Icon className="h-4 w-4 shrink-0" />
                  {!isMini && <span className="truncate">{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="my-3 h-px bg-line/70" />

        {!isMini && (
          <p className="mb-1.5 px-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-faint">
            Pro Consoles
          </p>
        )}
        <ul className="space-y-0.5">
          {CONSOLE_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  title={isMini ? item.label : undefined}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-xl px-2.5 py-2 text-xs font-semibold transition",
                    isMini && "justify-center px-0",
                    active
                      ? "bg-quantum-violet/15 text-quantum-violet"
                      : "text-ink-secondary hover:bg-navy-800 hover:text-ink"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!isMini && (
                    <>
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.badge && (
                        <span className="rounded bg-navy-800 px-1.5 py-0.5 font-mono text-[9px] font-bold text-quantum-cyan">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom utilities */}
      <div className="border-t border-line/80 p-3 space-y-2">
        {!isMini && <ThemeSwitcher compact />}
        <Link
          href="/"
          title={isMini ? "Back to Live Site" : undefined}
          className={cn(
            "flex items-center gap-2 rounded-xl border border-line bg-navy-850 px-2.5 py-2 text-xs font-semibold text-ink-secondary transition hover:border-quantum-cyan/50 hover:text-quantum-cyan",
            isMini && "justify-center px-0"
          )}
        >
          {isMini ? (
            <ArrowLeft className="h-4 w-4" />
          ) : (
            <>
              <ExternalLink className="h-3.5 w-3.5" />
              <span>View Live Site</span>
            </>
          )}
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-[calc(100vh-72px)] w-full">
      {/* Desktop YouTube Studio–style collapsible left rail */}
      <motion.aside
        animate={{ width: collapsed ? 72 : 244 }}
        transition={{ duration: 0.24, ease: QCA_EASE }}
        className="sticky top-[72px] hidden h-[calc(100vh-72px)] shrink-0 overflow-hidden border-r border-line/85 bg-navy-950/90 backdrop-blur-xl lg:block"
      >
        {renderLinks(collapsed)}
      </motion.aside>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: -270 }}
              animate={{ x: 0 }}
              exit={{ x: -270 }}
              transition={{ duration: 0.24, ease: QCA_EASE }}
              className="fixed bottom-0 left-0 top-0 z-50 w-[264px] border-r border-line bg-navy-950 shadow-panel lg:hidden"
            >
              {renderLinks(false, () => setMobileOpen(false))}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="min-w-0 flex-1">
        {/* Mobile Admin Drawer Trigger Bar */}
        <div className="flex items-center justify-between border-b border-line/80 bg-navy-950/85 px-4 py-2.5 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-navy-850 px-3 py-1.5 text-xs font-semibold text-ink"
          >
            <Menu className="h-4 w-4 text-quantum-cyan" />
            Admin Menu
          </button>
          <span className="font-display text-xs font-bold tracking-wider text-quantum-cyan">
            QCA STUDIO
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}
