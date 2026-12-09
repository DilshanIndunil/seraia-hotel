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

type NavState = "hero" | "top" | "solid" | "hidden";

const TOP_OFFSET = 8;
const DELTA_THRESHOLD = 4;

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, locale, setLocale } = useSite();
  const t = DICTIONARY[locale].nav;

  const isHome = pathname === "/";
  const [navState, setNavState] = useState<NavState>(isHome ? "hero" : "top");
  const [pastHero, setPastHero] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const navStateRef = useRef<NavState>(isHome ? "hero" : "top");
  const lastYRef = useRef(0);
  const drawerOpenRef = useRef(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    drawerOpenRef.current = drawerOpen;
    if (drawerOpen) {
      navStateRef.current = "solid";
      setNavState("solid");
      document.documentElement.setAttribute("data-nav", "solid");
    } else {
      const y = window.scrollY;
      const next: NavState = y <= TOP_OFFSET ? (isHome ? "hero" : "top") : "solid";
      navStateRef.current = next;
      setNavState(next);
      document.documentElement.setAttribute("data-nav", next);
    }
  }, [drawerOpen, isHome]);

  /**
   * Verbatim Calma Nav Reveal (xn) 4-state rAF scroll machine:
   * - y <= 8px: "hero" (Home) or "top" (inner pages)
   * - phone drawer open: locked to "solid"
   * - scrolling down past 8px (any delta > 0 from hero/top, or |delta| >= 4px): "hidden"
   * - scrolling up (delta <= -4px): "solid" floating glass capsule
   */
  useEffect(() => {
    let rafId = 0;

    const commit = (next: NavState) => {
      if (next !== navStateRef.current) {
        navStateRef.current = next;
        setNavState(next);
        document.documentElement.setAttribute("data-nav", next);
      }
    };

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const delta = y - lastYRef.current;

      setPastHero(y > 420);

      if (Math.abs(delta) > 8) {
        setLangOpen(false);
      }

      const cur = navStateRef.current;
      let next: NavState = cur;

      if (y <= TOP_OFFSET) {
        next = drawerOpenRef.current ? "solid" : isHome ? "hero" : "top";
        lastYRef.current = y;
      } else if (drawerOpenRef.current) {
        next = "solid";
        lastYRef.current = y;
      } else if (cur === "hero" || cur === "top") {
        next = delta > 0 ? "hidden" : "solid";
        lastYRef.current = y;
      } else if (Math.abs(delta) >= DELTA_THRESHOLD) {
        next = delta > 0 ? "hidden" : "solid";
        lastYRef.current = y;
      } else if ((cur === "hidden" && delta > 0) || (cur === "solid" && delta < 0)) {
        // Keep anchor current when continuing in the same direction so reversing only takes 4px
        lastYRef.current = y;
      }

      commit(next);
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    // Sync immediately on mount & route change
    lastYRef.current = window.scrollY;
    const init: NavState =
      window.scrollY <= TOP_OFFSET ? (isHome ? "hero" : "top") : "solid";
    navStateRef.current = init;
    setNavState(init);
    document.documentElement.setAttribute("data-nav", init);

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [isHome]);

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

  const isHeroVisual = navState === "hero" && !drawerOpen;
  const isPillCta = navState === "solid" || navState === "hidden";

  const isNavActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const locales: Locale[] = ["en", "si", "fr"];

  return (
    <>
      <header
        data-nav={navState}
        onFocusCapture={() => {
          if (navStateRef.current === "hidden") {
            const next: NavState =
              window.scrollY <= TOP_OFFSET ? (isHome ? "hero" : "top") : "solid";
            navStateRef.current = next;
            setNavState(next);
            document.documentElement.setAttribute("data-nav", next);
          }
        }}
        className="nav-wrap"
      >
        {/* DESKTOP FLOATING CAPSULE (Constant geometry in ALL 4 states — zero pixel jitter!) */}
        <nav
          aria-label="Primary navigation"
          className="nav-bar hidden lg:flex mx-auto w-full max-w-[1300px] h-[64px] rounded-[16px] items-center justify-between"
        >
          {/* Left: Brand Wordmark (26px mark + 24px Sentient, clean static like Calma) */}
          <Link
            href="/"
            className="inline-flex items-center shrink-0"
            aria-label="Seraia home"
          >
            <BrandWordmark size={26} textClassName="text-[24px]" />
          </Link>

          {/* Center: 6 Links (Exact Calma 500ms opacity 0.55 hover) */}
          <div className="flex items-center gap-[20px] min-[1440px]:gap-[32px]">
            {NAV_LINKS.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="py-[8px] text-[15px] font-medium leading-[1.2] hover:opacity-55"
                >
                  {t[item.key]}
                </Link>
              );
            })}
          </div>

          {/* Right Cluster: Language + Theme Circle + Phone (1440+) + Full 50px Morphing CTA */}
          <div className="flex items-center gap-[14px] min-[1440px]:gap-[22px] shrink-0">
            {/* Language Switcher */}
            <div className="relative" ref={langMenuRef}>
              <button
                type="button"
                onClick={() => setLangOpen((o) => !o)}
                aria-expanded={langOpen}
                aria-label="Change language"
                className="inline-flex h-10 items-center gap-[6px] pr-[4px] text-[15px] font-normal cursor-pointer"
              >
                <Globe className="h-[16px] w-[16px]" strokeWidth={1.5} />
                <span>{LOCALE_LABELS[locale]}</span>
                <ChevronDown
                  className={`h-[13px] w-[13px] transition-transform duration-300 ${
                    langOpen ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.6}
                />
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-40 rounded-[8px] border border-[var(--line)] bg-[var(--white)] py-1.5 text-[var(--ink)] shadow-[0_14px_34px_rgba(0,0,0,0.14)]">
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

            {/* Circular Theme Toggle (40x40px, 1px hairline border, clean Calma hover) */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              className={`inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border cursor-pointer ${
                isHeroVisual
                  ? "border-[rgba(243,240,234,0.45)]"
                  : "border-[var(--line)]"
              }`}
            >
              {theme === "light" ? (
                <Moon className="h-[18px] w-[18px]" strokeWidth={1.75} />
              ) : (
                <Sun className="h-[18px] w-[18px]" strokeWidth={1.75} />
              )}
            </button>

            {/* Phone (visible >= 1440px matching Calma) */}
            <a
              href={BRAND.phoneHref}
              className="hidden min-[1440px]:inline-block text-[15px] font-medium hover:opacity-55 whitespace-nowrap"
            >
              {BRAND.phone}
            </a>

            {/* Full-Size 50px Morphing CTA (smoothly transitions border-radius 2px <-> 16px over 0.45s!) */}
            <EditorialButton
              href="/book"
              variant={isHeroVisual ? "light" : "primary"}
              pill={isPillCta}
            >
              {t.checkAvailability}
            </EditorialButton>
          </div>
        </nav>

        {/* MOBILE / TABLET SINGLE MORPHING GLASS CARD (Verbatim Calma Nav Phone — 64px <-> Unfolding Card) */}
        <div
          data-open={drawerOpen ? "true" : "false"}
          className="nav-phone-card lg:hidden w-full"
        >
          {/* Top 64px Bar Inside Single Card */}
          <div className="flex h-[64px] items-center justify-between pl-[20px] pr-[8px]">
            <Link
              href="/"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex items-center"
              aria-label="Seraia home"
            >
              <BrandWordmark size={26} textClassName="text-[22px]" />
            </Link>

            <div className="flex items-center gap-[6px]">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                className={`inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border cursor-pointer ${
                  isHeroVisual
                    ? "border-[rgba(243,240,234,0.45)]"
                    : "border-[var(--line)]"
                }`}
              >
                {theme === "light" ? (
                  <Moon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                ) : (
                  <Sun className="h-[18px] w-[18px]" strokeWidth={1.75} />
                )}
              </button>

              <button
                type="button"
                onClick={() => setDrawerOpen((o) => !o)}
                aria-expanded={drawerOpen}
                aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
                className="inline-flex h-[44px] w-[76px] items-center justify-center text-[13px] font-medium tracking-[0.01em] cursor-pointer"
              >
                {drawerOpen ? t.close : t.menu}
              </button>
            </div>
          </div>

          {/* Smooth 0.45s Unfolding Drawer Body Inside the SAME Floating Glass Card */}
          <div
            data-open={drawerOpen ? "true" : "false"}
            className="nav-phone-drawer"
            aria-hidden={!drawerOpen}
          >
            <div className="nav-phone-drawer-inner">
              <div className="max-h-[calc(100svh-100px)] overflow-y-auto px-[20px] pt-[4px] pb-[20px]">
                {/* All 11 Routes with Calma hairline dividers & 0.6 opacity hover */}
                <div>
                  {MOBILE_MENU_LINKS.map((item) => {
                    const active = isNavActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        tabIndex={drawerOpen ? 0 : -1}
                        onClick={() => setDrawerOpen(false)}
                        className={`flex min-h-[46px] items-center justify-between border-t border-[var(--line)] py-[12px] text-[21px] leading-tight transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-60 ${
                          active ? "text-[var(--accent)]" : "text-[var(--ink)]"
                        }`}
                        style={{ fontFamily: "var(--font-serif)" }}
                      >
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>

                {/* Language Switcher Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-[16px] pb-[14px] text-[14px]">
                  <span className="inline-flex items-center gap-2 text-[var(--muted)]">
                    <Globe className="h-[17px] w-[17px]" strokeWidth={1.5} />
                    <span>Language</span>
                  </span>
                  <div className="inline-flex items-center gap-1.5">
                    {locales.map((code) => (
                      <button
                        key={code}
                        type="button"
                        tabIndex={drawerOpen ? 0 : -1}
                        onClick={() => setLocale(code)}
                        className={`min-h-[38px] px-3 rounded-[2px] border text-[13px] font-medium cursor-pointer ${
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

                {/* Full-Width Primary CTA + Phone */}
                <div className="border-t border-[var(--line)] pt-[16px] space-y-3">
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
                    tabIndex={drawerOpen ? 0 : -1}
                    className="flex min-h-[40px] items-center justify-center text-[15px] font-medium text-[var(--body)]"
                  >
                    {BRAND.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Persistent Mobile Sticky Bottom Booking Bar (hidden above Hero fold on / & while drawer open) */}
      {pathname !== "/book" && !drawerOpen && (!isHome || pastHero) && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--line)] bg-[var(--nav-glass)] px-[14px] pt-[10px] pb-[14px] backdrop-blur-[16px]">
          <EditorialButton href="/book" variant="primary" fullWidth>
            {t.checkAvailability}
          </EditorialButton>
        </div>
      )}
    </>
  );
}
