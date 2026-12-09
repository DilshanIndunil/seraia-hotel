import React from "react";
import { EditorialButton } from "./EditorialButton";
import { ParallaxPhoto, Reveal, SplitHeading } from "./MotionPrimitives";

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
  return (
    <section className="relative w-full min-h-[540px] md:min-h-[620px] flex items-center justify-center overflow-hidden bg-[var(--night)]">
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
      <div className="container-editorial relative z-10 py-24 md:py-32 text-center">
        <div className="mx-auto max-w-[680px]">
          <SplitHeading text={heading} as="h2" className="type-h2 text-[var(--foam)]" />
          <Reveal delay={140}>
            <p className="type-lead mt-5 text-[var(--foam)]/90">{body}</p>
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}
