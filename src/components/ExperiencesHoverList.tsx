"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { ExperienceItem } from "@/data/experiences";

export function ExperiencesHoverList({ items }: { items: ExperienceItem[] }) {
  const listRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);

  const [inView, setInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Spring-lerped vertical cursor tracking refs (zero React re-renders per pixel!)
  const targetYRef = useRef<number>(180);
  const currentYRef = useRef<number>(180);
  const currentTiltRef = useRef<number>(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const tick = () => {
      const dy = targetYRef.current - currentYRef.current;
      currentYRef.current += dy * 0.14;
      const targetTilt = Math.max(-2.6, Math.min(2.6, dy * 0.045));
      currentTiltRef.current += (targetTilt - currentTiltRef.current) * 0.16;

      if (floatRef.current) {
        floatRef.current.style.transform = `translate3d(-50%, ${currentYRef.current.toFixed(1)}px, 0) translateY(-50%) rotate(${currentTiltRef.current.toFixed(2)}deg)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relY = e.clientY - rect.top;
    // Clamp gracefully within the list height so the portrait card stays cleanly framed
    const minY = Math.min(165, rect.height / 2);
    const maxY = Math.max(minY, rect.height - 165);
    targetYRef.current = Math.max(minY, Math.min(maxY, relY));
  };

  return (
    <div
      ref={listRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setActiveIndex(null)}
      className={`relative border-t border-[var(--line)] ${
        inView ? "exp-list-ready" : ""
      } ${activeIndex !== null ? "exp-list-hovering" : ""}`}
    >
      {/* Spring-Tracked Floating Portrait Preview Card (Verbatim Calma 260x320, scale 1.06 -> 1) */}
      <div
        ref={floatRef}
        className={`hidden lg:block pointer-events-none absolute left-[58%] top-0 z-20 w-[260px] h-[320px] rounded-[2px] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.22)] transition-opacity duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          activeIndex !== null ? "opacity-100" : "opacity-0"
        }`}
        style={{ transform: "translate3d(-50%, 180px, 0) translateY(-50%)" }}
        aria-hidden="true"
      >
        {items.map((exp, idx) => (
          <img
            key={exp.slug}
            src={exp.image}
            alt=""
            className={`exp-float-img ${activeIndex === idx ? "is-active" : ""}`}
          />
        ))}
      </div>

      {items.map((exp, idx) => {
        const isActive = activeIndex === idx;
        return (
          <Link
            key={exp.slug}
            href={`/experiences/${exp.slug}`}
            onMouseEnter={(e) => {
              setActiveIndex(idx);
              const listRect = listRef.current?.getBoundingClientRect();
              const rowRect = e.currentTarget.getBoundingClientRect();
              if (listRect) {
                const center = rowRect.top - listRect.top + rowRect.height / 2;
                const minY = Math.min(165, listRect.height / 2);
                const maxY = Math.max(minY, listRect.height - 165);
                targetYRef.current = Math.max(minY, Math.min(maxY, center));
              }
            }}
            onFocus={() => setActiveIndex(idx)}
            style={{ transitionDelay: inView && activeIndex === null ? `${idx * 70}ms` : "0ms" }}
            className={`exp-row group relative z-10 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[var(--line)] py-6 sm:py-7 px-2 -mx-2 hover:bg-[var(--subtle-tint)] ${
              isActive ? "exp-row-active" : ""
            }`}
          >
            <span className="type-h3 text-[var(--ink)] inline-flex items-baseline gap-3 transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2.5">
              <span>{exp.title}</span>
              <span
                className="text-[18px] text-[var(--muted)] opacity-0 -translate-x-2 transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-x-0 hidden sm:inline"
                aria-hidden="true"
              >
                →
              </span>
            </span>
            <span className="type-eyebrow shrink-0 transition-colors duration-300 group-hover:text-[var(--ink)]">
              {exp.duration} · {exp.price}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
