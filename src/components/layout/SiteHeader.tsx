"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight, Globe, Sparkles, LogOut, User as UserIcon, Search } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { type CurrencyCode } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/button";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";

const NAV_LINKS = [
  { href: "/subjects", label: "Explore" },
  { href: "/courses", label: "Courses" },
  { href: "/today", label: "Today" },
  { href: "/labs", label: "Labs" },
  { href: "/live-tuition", label: "Live Tuition" },
  { href: "/mentors", label: "Mentors" },
];

export interface HeaderUser {
  fullName: string;
  role: string;
}

export function SiteHeader({
  announcement,
  user,
}: {
  announcement?: { enabled: boolean; text: string; link: string };
  user?: HeaderUser | null;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { currency, setCurrency, timezone } = usePreferences();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const portalHref =
    user?.role === "ADMIN" ? "/admin" : user?.role === "TUTOR" ? "/tutor" : "/dashboard";
  const portalLabel =
    user?.role === "ADMIN" ? "Admin" : user?.role === "TUTOR" ? "Tutor" : "Dashboard";

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  };

  const showBanner = Boolean(announcement?.enabled && announcement.text && bannerOpen);

  return (
    <header className="sticky top-0 z-40">
      <AnimatePresence>
        {showBanner && announcement && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-quantum-cyan/20 bg-gradient-to-r from-[#0a233d] via-[#131d40] to-[#0a233d]"
          >
            <div className="qca-shell flex items-center justify-between gap-3 py-2 text-xs">
              <Link
                href={announcement.link || "/live-tuition"}
                className="flex flex-1 items-center justify-center gap-2 text-center text-ink-secondary transition hover:text-quantum-cyan"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-quantum-cyan" />
                <span className="line-clamp-1">{announcement.text}</span>
                <span className="hidden font-semibold text-quantum-cyan sm:inline">
                  Learn more →
                </span>
              </Link>
              <button
                onClick={() => setBannerOpen(false)}
                aria-label="Dismiss announcement"
                className="rounded p-0.5 text-ink-muted hover:text-ink"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className={cn(
          "border-b transition-all duration-300",
          scrolled
            ? "border-line-strong/80 shadow-[0_10px_36px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
            : "border-line-subtle/90 backdrop-blur-xl"
        )}
        style={{
          backgroundColor: scrolled ? "var(--qca-header-scrolled)" : "var(--qca-header-bg)",
        }}
      >
        <div className="qca-shell flex h-[72px] items-center justify-between gap-2.5 lg:gap-3">
          <Link href="/" className="group flex shrink-0 items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logo.png"
              alt="Quantum Cyber Academy Brand Logo"
              className="h-10 w-10 object-contain drop-shadow-[0_0_12px_rgba(50,214,255,0.45)] transition duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_18px_rgba(50,214,255,0.75)]"
            />
            <div className="leading-tight">
              <p className="font-display text-[13px] font-extrabold tracking-[0.06em] text-ink">
                QUANTUM <span className="text-quantum-cyan">CYBER</span>
              </p>
              <p className="text-[10px] font-semibold tracking-[0.22em] text-ink-muted">
                ACADEMY
              </p>
            </div>
          </Link>

          <nav className="hidden shrink-0 items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium transition",
                    active ? "text-quantum-cyan" : "text-ink-secondary hover:text-ink"
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-quantum-cyan shadow-[0_0_10px_rgba(50,214,255,0.7)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden sm:block">
              <ThemeSwitcher compact />
            </div>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("qca:open-search"))}
              title="Instant search (Ctrl+K)"
              aria-label="Open global search"
              className="hidden items-center gap-1.5 rounded-xl border border-line bg-navy-850/90 px-2.5 py-1.5 text-xs text-ink-muted transition hover:border-quantum-cyan/40 hover:text-ink md:flex"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="rounded bg-navy-900 px-1 font-mono text-[10px] text-ink-faint">⌘K</kbd>
            </button>

            <div
              className="hidden items-center gap-1 rounded-xl border border-line bg-navy-850/90 px-2 py-1 sm:flex"
              title={`Prices shown in ${currency} · Sessions in ${timezone}`}
            >
              <Globe className="h-3.5 w-3.5 text-ink-muted" />
              <select
                aria-label="Select currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="bg-transparent text-xs font-semibold text-ink focus:outline-none cursor-pointer"
              >
                <option value="GBP" className="bg-navy-900">GBP £</option>
                <option value="USD" className="bg-navy-900">USD $</option>
                <option value="AUD" className="bg-navy-900">AUD A$</option>
                <option value="INR" className="bg-navy-900">INR ₹</option>
              </select>
            </div>

            {user ? (
              <div className="hidden items-center gap-1.5 sm:flex">
                <Link
                  href={portalHref}
                  className={buttonClasses("secondary", "sm")}
                >
                  <UserIcon className="h-3.5 w-3.5 text-quantum-cyan" />
                  {portalLabel}
                </Link>
                <button
                  onClick={handleLogout}
                  aria-label="Sign out"
                  title="Sign out"
                  className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-navy-850 text-ink-muted hover:border-quantum-rose/50 hover:text-quantum-rose"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className={buttonClasses("ghost", "sm", "hidden whitespace-nowrap md:inline-flex")}
              >
                Sign In
              </Link>
            )}

            <Link
              href="/courses"
              className={buttonClasses("primary", "sm", "hidden whitespace-nowrap sm:inline-flex")}
            >
              Courses
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              aria-label="Toggle navigation menu"
              onClick={() => setMobileOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-navy-850 text-ink lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-b border-line bg-[#081322]/98 backdrop-blur-2xl lg:hidden"
          >
            <div className="qca-shell flex flex-col gap-1 py-4">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink-secondary hover:bg-navy-800 hover:text-quantum-cyan"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/pricing"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink-secondary hover:bg-navy-800 hover:text-quantum-cyan"
              >
                Pricing
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink-secondary hover:bg-navy-800 hover:text-quantum-cyan"
              >
                Our Philosophy
              </Link>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
                <ThemeSwitcher compact />
                <select
                  aria-label="Select currency"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="rounded-lg border border-line bg-navy-850 px-3 py-2 text-xs font-semibold text-ink"
                >
                  <option value="GBP">GBP £</option>
                  <option value="USD">USD $</option>
                  <option value="AUD">AUD A$</option>
                  <option value="INR">INR ₹</option>
                </select>
                {user ? (
                  <Link
                    href={portalHref}
                    onClick={() => setMobileOpen(false)}
                    className={buttonClasses("primary", "sm", "flex-1")}
                  >
                    {portalLabel} ({user.fullName.split(" ")[0]})
                  </Link>
                ) : (
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className={buttonClasses("primary", "sm", "flex-1")}
                  >
                    Sign In / Register
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
