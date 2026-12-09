"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Globe, Moon, Sun } from "lucide-react";
import {
  BRAND,
  DICTIONARY,
  LOCALE_LABELS,
  MOBILE_MENU_LINKS,
  NAV_LINKS,
  type Locale,
} from "@/data/brand";
import { BrandWordmark } from "./BrandMark";
import { EditorialButton } from "./EditorialButton";
import { useSite } from "./SiteContext";

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, locale, setLocale } = useSite();
  const t = DICTIONARY[locale].nav;

  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const lastYRef = useRef(0);
  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > (isHome ? 80 : 32));
      setPastHero(y > 420);

      if (Math.abs(y - lastYRef.current) > 8) {
        setLangOpen(false);
      }

      if (y > 140 && y > lastYRef.current + 6 && !drawerOpen) {
        setHidden(true);
      } else if (y < lastYRef.current - 4 || y <= 140) {
        setHidden(false);
      }
      lastYRef.current = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome, drawerOpen]);

  useEffect(() => {
    setDrawerOpen(false);
    setLangOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setLangOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const isOverDarkHero = isHome && !scrolled;

  const isNavActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const locales: Locale[] = ["en", "si", "fr"];

  return (
    <>
      <header
        onFocusCapture={() => setHidden(false)}
        className={`fixed top-0 left-0 right-0 z-40 transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hidden ? "-translate-y-[130%]" : "translate-y-0"
        }`}
      >
        <div
          className={`mx-auto max-w-[1440px] transition-all duration-400 ${
            scrolled
              ? "px-3 pt-3 sm:px-6 lg:px-[56px] lg:pt-4"
              : "px-5 pt-4 lg:px-[70px] lg:pt-5"
          }`}
        >
          <nav
            aria-label="Primary navigation"
            className={`flex items-center justify-between transition-all duration-400 ${
              scrolled
                ? "rounded-xl border border-[var(--nav-glass-border)] bg-[var(--nav-glass)] px-4 py-2.5 lg:px-5 lg:py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-md text-[var(--ink)]"
                : isOverDarkHero
                  ? "py-2 text-[var(--foam)]"
                  : "py-2 text-[var(--ink)]"
            }`}
          >
            {/* Brand Wordmark */}
            <Link
              href="/"
              className="inline-flex items-center shrink-0 transition-opacity hover:opacity-80"
              aria-label="Seraia home"
            >
              <BrandWordmark size={21} />
            </Link>

            {/* Desktop Center Links */}
            <div className="hidden lg:flex items-center gap-7 xl:gap-8">
              {NAV_LINKS.map((item) => {
                const active = isNavActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative text-[15px] font-medium leading-[1.2] transition-opacity duration-300 hover:opacity-55 ${
                      active
                        ? "after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-1.5 after:h-[1px] after:bg-current"
                        : ""
                    }`}
                  >
                    {t[item.key]}
                  </Link>
                );
              })}
            </div>

            {/* Desktop Right Controls */}
            <div className="hidden lg:flex items-center gap-3.5 xl:gap-4 shrink-0">
              {/* Language Switcher */}
              <div className="relative" ref={langMenuRef}>
                <button
                  type="button"
                  onClick={() => setLangOpen((o) => !o)}
                  aria-expanded={langOpen}
                  aria-label="Change language"
                  className="inline-flex h-10 items-center gap-1.5 px-2 text-[14px] font-medium opacity-90 hover:opacity-70 transition-opacity cursor-pointer"
                >
                  <Globe className="h-4 w-4" strokeWidth={1.6} />
                  <span>{LOCALE_LABELS[locale]}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 opacity-70 transition-transform duration-200 ${
                      langOpen ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.6}
                  />
                </button>
                {langOpen && (
                  <div className="absolute right-0 mt-2 w-40 rounded-md border border-[var(--line)] bg-[var(--white)] py-1.5 text-[var(--ink)] shadow-lg">
                    {locales.map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          setLocale(code);
                          setLangOpen(false);
                        }}
                        className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-[14px] hover:bg-[var(--subtle-tint)] cursor-pointer ${
                          locale === code ? "font-medium" : "text-[var(--body)]"
                        }`}
                      >
                        <span>{LOCALE_LABELS[code]}</span>
                        {locale === code && <span className="text-[var(--accent)]">•</span>}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Circular Light/Dark Theme Toggle with Micro-Rotation */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                className={`group inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 hover:scale-[1.06] cursor-pointer ${
                  isOverDarkHero
                    ? "border-[rgba(243,240,234,0.42)] hover:border-[var(--foam)] hover:bg-white/10"
                    : "border-[var(--line)] hover:border-[var(--ink)] hover:bg-[var(--subtle-tint)]"
                }`}
              >
                {theme === "light" ? (
                  <Moon
                    className="h-4 w-4 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-12"
                    strokeWidth={1.6}
                  />
                ) : (
                  <Sun
                    className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45"
                    strokeWidth={1.6}
                  />
                )}
              </button>

              {/* Phone */}
              <a
                href={BRAND.phoneHref}
                className="hidden xl:inline-block text-[14px] font-medium opacity-90 hover:opacity-55 transition-opacity duration-300 whitespace-nowrap"
              >
                {BRAND.phone}
              </a>

              {/* Primary / Light CTA */}
              <EditorialButton
                href="/book"
                variant={isOverDarkHero ? "light" : "primary"}
                size="sm"
                pill={scrolled}
              >
                {t.checkAvailability}
              </EditorialButton>
            </div>

            {/* Mobile Right Controls (Theme Toggle + minimalist 'Menu' text) */}
            <div className="flex lg:hidden items-center gap-2.5">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                  isOverDarkHero
                    ? "border-[rgba(243,240,234,0.45)]"
                    : "border-[var(--line)]"
                }`}
              >
                {theme === "light" ? (
                  <Moon className="h-4 w-4" strokeWidth={1.6} />
                ) : (
                  <Sun className="h-4 w-4" strokeWidth={1.6} />
                )}
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-expanded={drawerOpen}
                aria-label="Open navigation menu"
                className="inline-flex h-10 items-center px-2.5 text-[15px] font-medium tracking-[0.01em] cursor-pointer"
              >
                {t.menu}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Floating Frosted-Glass Drawer (100% Reference Parity) */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/30 backdrop-blur-[2px] p-3 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="flex flex-1 flex-col rounded-2xl border border-[var(--nav-glass-border)] bg-[var(--nav-glass)] backdrop-blur-xl text-[var(--ink)] shadow-2xl overflow-y-auto">
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--line)]">
              <Link
                href="/"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex items-center"
              >
                <BrandWordmark size={20} />
              </Link>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] cursor-pointer"
                >
                  {theme === "light" ? (
                    <Moon className="h-4 w-4" strokeWidth={1.6} />
                  ) : (
                    <Sun className="h-4 w-4" strokeWidth={1.6} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex h-10 items-center px-2.5 text-[15px] font-medium cursor-pointer"
                >
                  {t.close}
                </button>
              </div>
            </div>

            {/* All 11 Mobile Drawer Routes */}
            <div className="flex-1 px-5 py-2">
              {MOBILE_MENU_LINKS.map((item) => {
                const active = isNavActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className={`flex min-h-[42px] items-center justify-between border-b border-[var(--line)] py-1.5 text-[20px] leading-tight transition-opacity hover:opacity-75 ${
                      active ? "text-[var(--accent)]" : "text-[var(--ink)]"
                    }`}
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              {/* Language Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 py-4 text-[14px]">
                <span className="inline-flex items-center gap-2 text-[var(--muted)]">
                  <Globe className="h-4 w-4" strokeWidth={1.6} />
                  Language
                </span>
                <div className="inline-flex items-center gap-1.5">
                  {locales.map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLocale(code)}
                      className={`min-h-[40px] px-3 rounded-[2px] border text-[13px] font-medium cursor-pointer ${
                        locale === code
                          ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--inverse)]"
                          : "border-[var(--line)] text-[var(--ink)]"
                      }`}
                    >
                      {LOCALE_LABELS[code]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Drawer Footer CTA & Phone */}
            <div className="px-5 pb-6 pt-2 space-y-3">
              <EditorialButton
                href="/book"
                variant="primary"
                fullWidth
                onClick={() => setDrawerOpen(false)}
              >
                {t.checkAvailability}
              </EditorialButton>
              <a
                href={BRAND.phoneHref}
                className="flex min-h-[40px] items-center justify-center text-[15px] font-medium text-[var(--body)]"
              >
                {BRAND.phone}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Mobile Sticky Bottom Booking Bar (hidden above Hero fold on / to avoid duplicate CTA) */}
      {pathname !== "/book" && !drawerOpen && (!isHome || pastHero) && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--line)] bg-[var(--nav-glass)] px-5 py-3 backdrop-blur-md">
          <EditorialButton href="/book" variant="primary" fullWidth>
            {t.checkAvailability}
          </EditorialButton>
        </div>
      )}
    </>
  );
}
