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
      const tx = Math.max(-7, Math.min(7, dx * 0.16));
      const ty = Math.max(-5, Math.min(5, dy * 0.24));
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

/** Drives --hp (0 -> 1) on Hero container for smooth scroll-out glide & bg parallax */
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

/** Scroll-linked vertical parallax inside a sharp clipped frame (Section 7, 8, 10, 16) */
export function ParallaxPhoto({
  src,
  alt,
  className = "",
  imgClassName = "",
  strength = 36,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  strength?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 768px)").matches) return;

    let rafId = 0;
    const update = () => {
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.bottom < -120 || rect.top > vh + 120) return;
      // -1 when entering bottom, 0 centered, +1 exiting top
      const centerRatio = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2);
      const clamped = Math.max(-1, Math.min(1, centerRatio));
      const y = clamped * -strength;
      img.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(1.12)`;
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
  }, [strength]);

  return (
    <div ref={wrapRef} className={`overflow-hidden bg-[var(--stone)] ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}

/** Independent scroll-driven vertical parallax wrapper (e.g., Section 3 overlapping 2017 inset) */
export function ParallaxOffset({
  children,
  className = "",
  distance = 32,
}: {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 768px)").matches) return;

    let rafId = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.bottom < -100 || rect.top > vh + 100) return;
      const ratio = (rect.top + rect.height / 2 - vh / 2) / (vh / 2);
      const clamped = Math.max(-1, Math.min(1, ratio));
      el.style.transform = `translate3d(0, ${(clamped * distance).toFixed(1)}px, 0)`;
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
  }, [distance]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/** Section 5 Sticky Stacking Panel with scroll-linked bg scale + outgoing depth scale + blur-to-sharp reveal */
export function StickyPillarPanel({
  image,
  alt,
  zIndex,
  children,
}: {
  image: string;
  alt: string;
  zIndex: number;
  children: React.ReactNode;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => obs.disconnect();
    }

    let rafId = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // Entrance progress: 0 when top hits bottom of screen, 1 when pinned at top=0
      const enterP = Math.min(1, Math.max(0, (vh - rect.top) / vh));
      const bgScale = 1.1 - enterP * 0.09;
      if (bgRef.current) {
        bgRef.current.style.transform = `scale(${bgScale.toFixed(4)})`;
      }
      // Outgoing depth compression as next sticky panel rises over this one
      const nextSibling = el.nextElementSibling as HTMLElement | null;
      if (nextSibling && innerRef.current) {
        const nextRect = nextSibling.getBoundingClientRect();
        const coverP = Math.min(1, Math.max(0, (vh - nextRect.top) / vh));
        const depthScale = 1 - coverP * 0.045;
        const depthOpacity = 1 - coverP * 0.25;
        innerRef.current.style.transform = `scale(${depthScale.toFixed(4)})`;
        innerRef.current.style.opacity = depthOpacity.toFixed(3);
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      obs.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={outerRef}
      className={`sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center bg-[var(--stone)] ${
        inView ? "panel-in-view" : ""
      }`}
      style={{ zIndex }}
    >
      <div
        ref={innerRef}
        className="relative h-full w-full flex items-center justify-center will-change-transform"
      >
        <img
          ref={bgRef}
          src={image}
          alt={alt}
          className="absolute inset-0 z-0 h-full w-full object-cover will-change-transform"
        />
        <div
          className="panel-editorial-scrim absolute inset-0 z-[1] pointer-events-none"
          aria-hidden="true"
        />
        <div className="container-editorial relative z-10 text-center">{children}</div>
      </div>
    </div>
  );
}

/** Signature Reference Effect: Scroll-scrubbed word illumination + subtle blur-to-sharp focus */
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
      const start = vh * 0.9;
      const end = vh * 0.28;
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
        const wordEnd = (idx + 2.2) / words.length;
        const local = Math.min(1, Math.max(0, (progress - wordStart) / (wordEnd - wordStart)));
        const opacity = 0.2 + local * 0.8;
        const blur = (1 - local) * 1.4;
        return (
          <React.Fragment key={`${word}-${idx}`}>
            <span
              style={{
                opacity: Number(opacity.toFixed(3)),
                filter: blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "none",
                transition: "opacity 0.14s linear, filter 0.18s linear",
              }}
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

/** Character-by-character waterfall reveal (Verbatim Calma Step 86: translateY(14px) + opacity) */
export function CharReveal({
  text,
  as: Tag = "p",
  className = "",
  immediate = false,
  baseDelay = 0,
  charStepMs = 11,
}: {
  text: string;
  as?: "p" | "span" | "div";
  className?: string;
  immediate?: boolean;
  baseDelay?: number;
  charStepMs?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (immediate) {
      let id2 = 0;
      const id1 = requestAnimationFrame(() => {
        id2 = requestAnimationFrame(() => setReady(true));
      });
      return () => {
        cancelAnimationFrame(id1);
        cancelAnimationFrame(id2);
      };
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
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [immediate]);

  const words = text.split(" ");
  let charCounter = 0;

  return (
    <Tag
      ref={ref as never}
      className={`${ready ? "char-ready" : ""} ${className}`}
      aria-label={text}
    >
      {words.map((word, wIdx) => {
        const chars = Array.from(word);
        return (
          <React.Fragment key={`${word}-${wIdx}`}>
            <span className="char-word" aria-hidden="true">
              {chars.map((ch, cIdx) => {
                const delay = baseDelay + Math.min(charCounter * charStepMs, 780);
                charCounter += 1;
                return (
                  <span
                    key={`${wIdx}-${cIdx}`}
                    className="char-span"
                    style={{ transitionDelay: `${delay}ms` }}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
            {wIdx < words.length - 1 ? " " : ""}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}

/** Giant Footer Wordmark Letter-by-Letter Blur-to-Sharp Entrance (Verbatim Calma Step 89: blur(8px) + translateY(40px)) */
export function FooterWordmarkReveal({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setReady(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const letters = Array.from(text);

  return (
    <span
      ref={ref}
      className={`inline-block ${ready ? "footer-wordmark-ready" : ""} ${className}`}
      aria-label={text}
    >
      {letters.map((ch, idx) => (
        <span
          key={`${ch}-${idx}`}
          className="footer-letter"
          style={{ transitionDelay: `${idx * 75}ms` }}
          aria-hidden="true"
        >
          {ch}
        </span>
      ))}
    </span>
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

/** Word-by-word blur-to-sharp editorial heading reveal (Matches Calma Step 177) */
export function SplitHeading({
  text,
  as: Tag = "h2",
  className = "",
  immediate = false,
  italicWords = [],
  baseDelay = 0,
  wordStepMs = 62,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  immediate?: boolean;
  italicWords?: string[];
  baseDelay?: number;
  wordStepMs?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (immediate) {
      let id2 = 0;
      const id1 = requestAnimationFrame(() => {
        id2 = requestAnimationFrame(() => setReady(true));
      });
      return () => {
        cancelAnimationFrame(id1);
        cancelAnimationFrame(id2);
      };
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
                style={{ transitionDelay: `${baseDelay + Math.min(idx * wordStepMs, 560)}ms` }}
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

/** Hero H1 specialized blur-to-sharp reveal supporting inline italic prefix/suffix */
export function HeroDisplayTitle({
  line1Pre,
  line1Italic,
  line1Post,
  line2,
  className = "",
}: {
  line1Pre: string;
  line1Italic: string;
  line1Post: string;
  line2: string;
  className?: string;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let id2 = 0;
    const id1 = requestAnimationFrame(() => {
      id2 = requestAnimationFrame(() => setReady(true));
    });
    return () => {
      cancelAnimationFrame(id1);
      cancelAnimationFrame(id2);
    };
  }, []);

  const line1PostWords = line1Post.trim() ? line1Post.trim().split(" ") : [];
  const line2Words = line2.trim().split(" ");
  let wordIdx = 0;

  return (
    <h1 className={`${ready ? "split-ready" : ""} ${className}`}>
      <span className="block">
        <span className="split-mask">
          <span
            className="split-word"
            style={{ transitionDelay: `${wordIdx++ * 90 + 60}ms` }}
          >
            {line1Pre}
            <em className="italic">{line1Italic}</em>
          </span>
        </span>
        {line1PostWords.map((w, i) => (
          <React.Fragment key={`l1-${i}`}>
            {" "}
            <span className="split-mask">
              <span
                className="split-word"
                style={{ transitionDelay: `${wordIdx++ * 90 + 60}ms` }}
              >
                {w}
              </span>
            </span>
          </React.Fragment>
        ))}
      </span>
      <span className="block mt-1">
        {line2Words.map((w, i) => (
          <React.Fragment key={`l2-${i}`}>
            <span className="split-mask">
              <span
                className="split-word"
                style={{ transitionDelay: `${wordIdx++ * 95 + 100}ms` }}
              >
                {w}
              </span>
            </span>
            {i < line2Words.length - 1 ? " " : ""}
          </React.Fragment>
        ))}
      </span>
    </h1>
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
      className={`hidden md:inline-flex fixed right-4 bottom-4 z-30 h-10 w-10 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--nav-glass)] text-[var(--ink)] backdrop-blur-md shadow-sm transition-all duration-300 hover:border-[var(--ink)] hover:-translate-y-0.5 cursor-pointer ${
        visible
          ? "opacity-100 pointer-events-auto translate-y-0"
          : "opacity-0 pointer-events-none translate-y-3"
      }`}
    >
      <ArrowUp className="h-4 w-4" strokeWidth={1.6} />
    </button>
  );
}
