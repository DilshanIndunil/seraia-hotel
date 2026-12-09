"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Global fine-pointer magnetic subtle pull on every .btn-editorial */
export function GlobalMotionEngine() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let activeEl: HTMLElement | null = null;

    const reset = () => {
      if (activeEl) {
        activeEl.style.translate = "0px 0px";
        activeEl = null;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(".btn-editorial");
      if (!target) {
        reset();
        return;
      }
      if (activeEl && activeEl !== target) {
        activeEl.style.translate = "0px 0px";
      }
      activeEl = target;
      const rect = target.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const tx = Math.max(-7, Math.min(7, dx * 0.14));
      const ty = Math.max(-5, Math.min(5, dy * 0.22));
      target.style.translate = `${tx.toFixed(1)}px ${ty.toFixed(1)}px`;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("pointerleave", reset, { passive: true });

    return () => {
      reset();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("pointerleave", reset);
    };
  }, []);

  return null;
}

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      if (!barRef.current) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      barRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return <div ref={barRef} className="scroll-progress-bar" aria-hidden="true" />;
}

/** Drives --hp (0 -> 1) on Hero container for smooth scroll-out glide */
export function HeroScrollStage({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const update = () => {
      const h = el.offsetHeight || window.innerHeight;
      const hp = Math.min(1, Math.max(0, window.scrollY / (h * 0.85)));
      el.style.setProperty("--hp", hp.toFixed(3));
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section ref={ref} className={className}>
      {children}
    </section>
  );
}

/** Signature Reference Effect: Scroll-scrubbed word opacity reveal on Editorial Statement */
export function ScrollScrubQuote({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.92;
      const end = vh * 0.3;
      const p = (start - rect.top) / (start - end);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((word, idx) => {
        const wordStart = idx / words.length;
        const wordEnd = (idx + 1.6) / words.length;
        const local = Math.min(1, Math.max(0, (progress - wordStart) / (wordEnd - wordStart)));
        const opacity = 0.2 + local * 0.8;
        return (
          <React.Fragment key={`${word}-${idx}`}>
            <span
              style={{ opacity: Number(opacity.toFixed(3)), transition: "opacity 0.12s linear" }}
            >
              {word}
            </span>
            {idx < words.length - 1 ? " " : ""}
          </React.Fragment>
        );
      })}
    </p>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

export function SplitHeading({
  text,
  as: Tag = "h2",
  className = "",
  immediate = false,
  italicWords = [],
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  immediate?: boolean;
  italicWords?: string[];
}) {
  const ref = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      const id = requestAnimationFrame(() => setReady(true));
      return () => cancelAnimationFrame(id);
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setReady(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [immediate]);

  const words = text.split(" ");
  const italicSet = new Set(italicWords.map((w) => w.toLowerCase()));

  return (
    <Tag ref={ref as never} className={`${ready ? "split-ready" : ""} ${className}`}>
      {words.map((word, idx) => {
        const clean = word.replace(/[^a-zA-Z0-9-]/g, "").toLowerCase();
        const isItalic = italicSet.has(clean);
        return (
          <React.Fragment key={`${word}-${idx}`}>
            <span className="split-mask">
              <span
                className={`split-word ${isItalic ? "italic" : ""}`}
                style={{ transitionDelay: `${Math.min(idx * 42, 380)}ms` }}
              >
                {word}
              </span>
            </span>
            {idx < words.length - 1 ? " " : ""}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}

export function CountUpNumber({
  target,
  decimals = 0,
  suffix = "",
  className = "",
}: {
  target: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const format = (n: number) =>
    decimals > 0 ? n.toFixed(decimals) : Math.round(n).toString();

  // SSR renders the exact final target value for SEO and pre-scroll integrity
  const [display, setDisplay] = useState<string>(`${format(target)}${suffix}`);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const duration = 1600;
          const start = performance.now();
          const step = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setDisplay(`${format(target * eased)}${suffix}`);
            if (t < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplay(`${format(target)}${suffix}`);
            }
          };
          requestAnimationFrame(step);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, decimals, suffix]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={`hidden md:inline-flex fixed right-7 bottom-7 z-30 h-11 w-11 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--nav-glass)] text-[var(--ink)] backdrop-blur-md shadow-sm transition-all duration-300 hover:border-[var(--ink)] hover:-translate-y-0.5 cursor-pointer ${
        visible
          ? "opacity-100 pointer-events-auto translate-y-0"
          : "opacity-0 pointer-events-none translate-y-3"
      }`}
    >
      <ArrowUp className="h-4 w-4" strokeWidth={1.6} />
    </button>
  );
}
