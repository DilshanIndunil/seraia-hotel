"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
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

type NavSurface = "hero" | "top" | "solid";

const TOP_OFFSET = 8;
const FRAME_DELTA_THRESHOLD = 4;
const CUMULATIVE_DRAG_THRESHOLD = 28;
const HERO_OFFSCREEN_STAGE_MS = 560;

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, locale, setLocale } = useSite();
  const t = DICTIONARY[locale].nav;

  const isHome = pathname === "/";
  const [pastHero, setPastHero] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const prevPathRef = useRef(pathname);
  const surfaceRef = useRef<NavSurface>(isHome ? "hero" : "top");
  const hiddenRef = useRef(false);
  const lastYRef = useRef(0);
  const anchorYRef = useRef(0);
  const drawerOpenRef = useRef(false);
  const stageSolidTimerRef = useRef<number | null>(null);
  const langMenuRef = useRef<HTMLDivElement>(null);

  const applyNavDom = (surface: NavSurface, hidden: boolean) => {
    const root = document.documentElement;
    if (surface !== surfaceRef.current || root.getAttribute("data-nav") !== surface) {
      surfaceRef.current = surface;
      root.setAttribute("data-nav", surface);
    }
    const hiddenStr = hidden ? "true" : "false";
    if (hidden !== hiddenRef.current || root.getAttribute("data-nav-hidden") !== hiddenStr) {
      hiddenRef.current = hidden;
      root.setAttribute("data-nav-hidden", hiddenStr);
    }
  };

  const clearStageTimer = () => {
    if (stageSolidTimerRef.current !== null) {
      window.clearTimeout(stageSolidTimerRef.current);
      stageSolidTimerRef.current = null;
    }
  };

  /**
   * Synchronously lock scroll + navbar surface on SPA route change BEFORE paint.
   * Eliminates stuck white capsule when navigating from scrolled inner pages back to `/`,
   * while preserving browser scroll restoration on hard F5 reload.
   */
  useLayoutEffect(() => {
    clearStageTimer();
    const isRouteChange = prevPathRef.current !== pathname;
    prevPathRef.current = pathname;

    drawerOpenRef.current = false;
    setDrawerOpen(false);
    setLangOpen(false);

    if (typeof window === "undefined") return;
    if (isRouteChange && !window.location.hash) {
      window.__seraiaScroll?.stop();
      window.scrollTo(0, 0);
    }

    const y = window.scrollY;
    lastYRef.current = y;
    anchorYRef.current = y;
    const initSurface: NavSurface = y <= TOP_OFFSET ? (isHome ? "hero" : "top") : "solid";
    applyNavDom(initSurface, false);
    setPastHero(y > 420);
  }, [pathname, isHome]);

  /**
   * Mobile drawer open/close: never mutate data-nav at y <= 8px (CSS handles hero <-> glass
   * smoothly via .nav-phone-card[data-open="false"]), and prevent hiding while open.
   */
  useEffect(() => {
    drawerOpenRef.current = drawerOpen;
    clearStageTimer();
    const y = window.scrollY;
    if (drawerOpen) {
      applyNavDom(y <= TOP_OFFSET ? (isHome ? "hero" : "top") : "solid", false);
    } else if (y <= TOP_OFFSET) {
      applyNavDom(isHome ? "hero" : "top", false);
    }
  }, [drawerOpen, isHome]);

  /**
   * Zero-React-render rAF scroll state machine coupled with SmoothScrollEngine (lerp 0.07):
   * - y <= 8px: surface="hero"|"top", hidden=false
   * - scrolling down past 8px from hero: slides cleanly UP off-screen while staying transparent
   *   hero text (zero white glass flash!), then pre-stages "solid" silently off-screen after 560ms
   * - scrolling up (delta <= -4px/frame or cumulative >= 28px): glides down as frosted "solid" pill
   * - scrolling back to y <= 8px: dissolves glass, blur(20px->0px), shadow, single-pass color & CTA radius
   */
  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const frameDelta = y - lastYRef.current;
      const cumDelta = y - anchorYRef.current;
      lastYRef.current = y;

      setPastHero((prev) => {
        const next = y > 420;
        return prev === next ? prev : next;
      });

      if (Math.abs(frameDelta) > 8) {
        setLangOpen(false);
      }

      if (y <= TOP_OFFSET) {
        clearStageTimer();
        anchorYRef.current = y;
        applyNavDom(isHome ? "hero" : "top", false);
        return;
      }

      if (drawerOpenRef.current) {
        clearStageTimer();
        anchorYRef.current = y;
        applyNavDom("solid", false);
        return;
      }

      const curSurface = surfaceRef.current;
      const curHidden = hiddenRef.current;

      if (curSurface === "hero" || curSurface === "top") {
        // Leaving top zone: wait for real wheel notch (>= 4px/frame) or deliberate drag (> 24px)
        if (!curHidden && (frameDelta >= FRAME_DELTA_THRESHOLD || y > 24)) {
          anchorYRef.current = y;
          // Slide cleanly off-screen WITHOUT flashing a white pill over the Hero!
          applyNavDom(curSurface, true);
          clearStageTimer();
          stageSolidTimerRef.current = window.setTimeout(() => {
            stageSolidTimerRef.current = null;
            if (hiddenRef.current && window.scrollY > TOP_OFFSET) {
              applyNavDom("solid", true);
            }
          }, HERO_OFFSCREEN_STAGE_MS);
        } else if (curHidden && (frameDelta <= -FRAME_DELTA_THRESHOLD || cumDelta <= -CUMULATIVE_DRAG_THRESHOLD)) {
          // User reversed upward before off-screen staging finished -> reveal solid capsule immediately
          clearStageTimer();
          anchorYRef.current = y;
          applyNavDom("solid", false);
        } else if (curHidden && frameDelta > 0) {
          anchorYRef.current = y;
        }
        return;
      }

      // Mid-page solid <-> hidden transitions
      if (!curHidden) {
        if (frameDelta >= FRAME_DELTA_THRESHOLD || cumDelta >= CUMULATIVE_DRAG_THRESHOLD) {
          anchorYRef.current = y;
          applyNavDom("solid", true);
        } else if (frameDelta < 0) {
          anchorYRef.current = y;
        }
      } else {
        if (frameDelta <= -FRAME_DELTA_THRESHOLD || cumDelta <= -CUMULATIVE_DRAG_THRESHOLD) {
          anchorYRef.current = y;
          applyNavDom("solid", false);
        } else if (frameDelta > 0) {
          anchorYRef.current = y;
        }
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      clearStageTimer();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [isHome]);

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

  const isNavActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const locales: Locale[] = ["en", "si", "fr"];

  return (
    <>
      <header
        onFocusCapture={() => {
          if (hiddenRef.current) {
            clearStageTimer();
            const y = window.scrollY;
            applyNavDom(y <= TOP_OFFSET ? (isHome ? "hero" : "top") : "solid", false);
          }
        }}
        className="nav-wrap"
      >
        {/* DESKTOP FLOATING CAPSULE (Constant geometry in ALL states — zero pixel jitter!) */}
        <nav
          aria-label="Primary navigation"
          className="nav-bar hidden lg:flex mx-auto w-full max-w-[1300px] h-[64px] rounded-[16px] items-center justify-between"
        >
          {/* Left: Brand Wordmark (26px mark + 24px Sentient, single-pass .nav-ink color) */}
          <Link
            href="/"
            className="nav-ink inline-flex items-center shrink-0"
            aria-label="Seraia home"
          >
            <BrandWordmark size={26} textClassName="text-[24px]" />
          </Link>

          {/* Center: 6 Links (Exact Calma 500ms opacity 0.55 hover + single-pass 400ms color) */}
          <div className="flex items-center gap-[20px] min-[1440px]:gap-[32px]">
            {NAV_LINKS.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="nav-ink py-[8px] text-[15px] font-medium leading-[1.2] hover:opacity-55"
                >
                  {t[item.key]}
                </Link>
              );
            })}
          </div>

          {/* Right Cluster: Language + Theme Circle + Phone (1440+) + Pure-CSS Morphing 50px CTA */}
          <div className="flex items-center gap-[14px] min-[1440px]:gap-[22px] shrink-0">
            {/* Language Switcher */}
            <div className="relative" ref={langMenuRef}>
              <button
                type="button"
                onClick={() => setLangOpen((o) => !o)}
                aria-expanded={langOpen}
                aria-label="Change language"
                className="nav-ink inline-flex h-10 items-center gap-[6px] pr-[4px] text-[15px] font-normal cursor-pointer"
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

            {/* Circular Theme Toggle (40x40px, pure-CSS border color via .nav-theme-btn) */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              className="nav-ink nav-theme-btn inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border cursor-pointer"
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
              className="nav-ink hidden min-[1440px]:inline-block text-[15px] font-medium hover:opacity-55 whitespace-nowrap"
            >
              {BRAND.phone}
            </a>

            {/* Full-Size 50px Morphing CTA (driven 100% by CSS html[data-nav] — zero React lag!) */}
            <EditorialButton href="/book" variant="primary" className="nav-cta">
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
              className="nav-ink inline-flex items-center"
              aria-label="Seraia home"
            >
              <BrandWordmark size={26} textClassName="text-[22px]" />
            </Link>

            <div className="flex items-center gap-[6px]">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                className="nav-ink nav-theme-btn inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border cursor-pointer"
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
                className="nav-ink inline-flex h-[44px] w-[76px] items-center justify-center text-[13px] font-medium tracking-[0.01em] cursor-pointer"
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
                        className={`nav-drawer-link flex min-h-[46px] items-center justify-between border-t border-[var(--line)] py-[12px] text-[21px] leading-tight ${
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
