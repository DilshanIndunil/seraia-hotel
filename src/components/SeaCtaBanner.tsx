"use client";

import React, { useRef } from "react";
import { EditorialButton } from "./EditorialButton";
import {
  LineReveal,
  ParallaxPhoto,
  SeaCtaImageTrail,
  SplitHeading,
} from "./MotionPrimitives";

interface SeaCtaBannerProps {
  heading?: string;
  body?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function SeaCtaBanner({
  heading = "Come and slow down.",
  body = "Rooms from $230 a night with breakfast. Free cancellation up to 14 days before you arrive.",
  primaryLabel = "Check availability",
  primaryHref = "/book",
  secondaryLabel = "See the rooms",
  secondaryHref = "/rooms",
}: SeaCtaBannerProps) {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[540px] md:min-h-[640px] flex items-center justify-center overflow-hidden bg-[var(--night)]"
    >
      <ParallaxPhoto
        src="/images/sea-cta.jpg"
        alt="Calm horizon of the southern Indian Ocean at dusk"
        className="absolute inset-0 h-full w-full"
        strength={34}
      />
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(16,19,18,0.42) 0%, rgba(16,19,18,0.56) 60%, rgba(16,19,18,0.68) 100%)",
        }}
        aria-hidden="true"
      />
      {/* Verbatim Calma Section 16 Cursor Photo Trail (yr) */}
      <SeaCtaImageTrail containerRef={sectionRef} />

      <div className="container-editorial relative z-10 py-24 md:py-32 text-center">
        <div className="mx-auto max-w-[680px]">
          <SplitHeading text={heading} as="h2" className="type-h2 text-[var(--foam)]" />
          <LineReveal
            text={body}
            startDelay={70}
            lineStepMs={50}
            durationMs={550}
            className="type-lead mt-5 text-[var(--foam)]/90"
          />
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
            <EditorialButton
              href={primaryHref}
              variant="light"
              className="w-full sm:w-auto"
            >
              {primaryLabel}
            </EditorialButton>
            {secondaryLabel && secondaryHref && (
              <EditorialButton
                href={secondaryHref}
                variant="glass"
                className="w-full sm:w-auto"
              >
                {secondaryLabel}
              </EditorialButton>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
