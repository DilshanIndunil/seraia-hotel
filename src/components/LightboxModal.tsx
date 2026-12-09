"use client";

import React, { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxSlide {
  src: string;
  caption: string;
}

export function LightboxModal({
  slides,
  index,
  onClose,
  onNavigate,
}: {
  slides: LightboxSlide[];
  index: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  useEffect(() => {
    if (index === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((index + 1) % slides.length);
      if (e.key === "ArrowLeft") onNavigate((index - 1 + slides.length) % slides.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [index, slides.length, onClose, onNavigate]);

  if (index === null) return null;
  const current = slides[index];
  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#111312]/95 text-[var(--foam)] backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-white/10 shrink-0">
        <span className="text-[13px] tracking-[0.04em] text-[var(--foam-muted)]">
          {index + 1} / {slides.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-10 items-center gap-2 px-3 text-[14px] text-[var(--foam)] hover:opacity-75 cursor-pointer"
        >
          <span>Close</span>
          <X className="h-4 w-4" strokeWidth={1.6} />
        </button>
      </div>

      {/* Main Photo Canvas */}
      <div className="relative flex-1 flex items-center justify-center p-4 sm:p-10 min-h-0">
        <button
          type="button"
          onClick={() => onNavigate((index - 1 + slides.length) % slides.length)}
          aria-label="Previous photograph"
          className="hidden sm:inline-flex absolute left-6 h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[var(--foam)] hover:border-white cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
        </button>

        <img
          src={current.src}
          alt={current.caption}
          className="max-h-full max-w-full object-contain select-none"
        />

        <button
          type="button"
          onClick={() => onNavigate((index + 1) % slides.length)}
          aria-label="Next photograph"
          className="hidden sm:inline-flex absolute right-6 h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[var(--foam)] hover:border-white cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      {/* Bottom Caption + Mobile Dock (Safeguard #10: zero overlap!) */}
      <div className="px-5 sm:px-8 py-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
        <p className="text-[14px] text-[var(--foam)]/90 text-center sm:text-left">
          {current.caption}
        </p>
        <div className="flex sm:hidden items-center gap-3 w-full">
          <button
            type="button"
            onClick={() => onNavigate((index - 1 + slides.length) % slides.length)}
            className="flex-1 min-h-[42px] inline-flex items-center justify-center gap-1.5 border border-white/25 rounded-[2px] text-[14px] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" /> Previous
          </button>
          <button
            type="button"
            onClick={() => onNavigate((index + 1) % slides.length)}
            className="flex-1 min-h-[42px] inline-flex items-center justify-center gap-1.5 border border-white/25 rounded-[2px] text-[14px] cursor-pointer"
          >
            Next <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
