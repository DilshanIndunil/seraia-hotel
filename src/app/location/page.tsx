import type { Metadata } from "next";
import React from "react";
import { BRAND, TRAVEL_DISTANCES } from "@/data/brand";
import { NEARBY_PLACES } from "@/data/house";
import { PageHeader } from "@/components/PageHeader";
import { EditorialButton } from "@/components/EditorialButton";
import { ParallaxPhoto, Reveal, SplitHeading } from "@/components/MotionPrimitives";
import { SeaCtaBanner } from "@/components/SeaCtaBanner";

export const metadata: Metadata = {
  title: "Location — Thalpe, Near Galle Fort, Sri Lanka",
  description:
    "How to reach Seraia in Thalpe, Galle: Southern Expressway transfers from Colombo Airport (CMB), Koggala seaplane jetty, and six quiet places nearby.",
};

export default function LocationPage() {
  return (
    <>
      <PageHeader
        title="South of the island, above the sea"
        lead="Matara Road, Thalpe, twelve minutes east of Galle Dutch Fort and five minutes on foot from the natural coral reef pools."
      />

      {/* Full-Width Embedded Map + Coordinates Bar */}
      <section className="bg-[var(--paper)] pb-20 md:pb-28">
        <div className="container-editorial">
          <div className="w-full h-[320px] sm:h-[460px] lg:h-[520px] border border-[var(--line)] bg-[var(--stone)] overflow-hidden">
            <iframe
              title="Map showing Seraia Boutique Hotel in Thalpe, Galle"
              src={BRAND.mapEmbedUrl}
              className="h-full w-full border-0 grayscale-[20%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[14px] text-[var(--muted)]">
            <p>
              {BRAND.addressLines.join(" · ")} · {BRAND.coordinates}
            </p>
            <a
              href={BRAND.mapDirectionsUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--ink)] font-medium underline underline-offset-4 decoration-[var(--line-strong)] hover:decoration-[var(--ink)]"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* Split Arrival & Transfer Times */}
      <section className="bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <SplitHeading
                text="Two hours straight down the expressway"
                as="h2"
                className="type-h2"
              />
              <Reveal delay={100}>
                <p className="type-body mt-5 text-[var(--body)]">
                  The Southern Expressway brings you almost directly from Colombo
                  Bandaranaike International Airport to Galle without touching coastal
                  traffic. Tell us your flight number and our driver waits outside
                  arrivals with chilled towels and king coconut water.
                </p>
                <div className="mt-8">
                  <EditorialButton href="/contact?topic=transfer" variant="ghost">
                    Book a transfer
                  </EditorialButton>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 border-t border-[var(--line)]">
              {TRAVEL_DISTANCES.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[var(--line)] py-4 text-[15px]"
                >
                  <span className="text-[var(--muted)]">{row.label}</span>
                  <span className="text-[var(--ink)] font-medium sm:text-right">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Where We Send People */}
      <section className="bg-[var(--stone)] py-24 md:py-32">
        <div className="container-editorial">
          <SplitHeading text="Where we send people" as="h2" className="type-h2 mb-12" />
          <div className="border-t border-[var(--line)]">
            {NEARBY_PLACES.map((spot) => (
              <div
                key={spot.name}
                className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[var(--line)] py-5 px-2 -mx-2 transition-colors duration-300 hover:bg-[var(--subtle-tint)]"
              >
                <div>
                  <h3 className="type-h4 text-[var(--ink)]">{spot.name}</h3>
                  <p className="type-small mt-1 text-[var(--body)]">{spot.note}</p>
                </div>
                <p className="type-eyebrow shrink-0">
                  {spot.category} · {spot.time}
                </p>
              </div>
            ))}
          </div>

          <ParallaxPhoto
            src="/images/location-cove.jpg"
            alt="Calm turquoise coral reef pools near Thalpe, Galle"
            className="mt-16 aspect-[16/9] w-full"
            strength={34}
          />
          <p className="type-caption mt-4">
            Thalpe reef pools at low tide — five minutes on foot from our garden gate.
          </p>
        </div>
      </section>

      <SeaCtaBanner
        heading="Easy to reach, hard to leave."
        body="Private transfers from Colombo Airport ($135) or fifteen minutes from Koggala Lake."
        primaryLabel="Check availability"
        primaryHref="/book"
        secondaryLabel="Book a transfer"
        secondaryHref="/contact?topic=transfer"
      />
    </>
  );
}
