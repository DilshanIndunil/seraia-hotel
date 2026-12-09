import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { OFFERS } from "@/data/offers";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/MotionPrimitives";
import { SeaCtaBanner } from "@/components/SeaCtaBanner";

export const metadata: Metadata = {
  title: "Seasonal Offers & Direct Packages",
  description:
    "Direct-booking offers at Seraia: Quiet Monsoon fifth night free, Early Season 15% off, Long Stay 20% off, and our Ayurveda Weekend.",
};

export default function OffersPage() {
  return (
    <>
      <PageHeader
        title="A few good reasons to stay longer"
        lead="Every offer below is available exclusively when you book directly with the house — always with breakfast until eleven and free cancellation up to 14 days before arrival."
      />

      <section className="bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {OFFERS.map((offer, idx) => (
              <Reveal key={offer.slug} delay={(idx % 2) * 80}>
                <Link
                  href={`/offers/${offer.slug}`}
                  className="group grid grid-cols-1 sm:grid-cols-12 border border-[var(--line)] bg-[var(--white)] transition-colors hover:border-[var(--line-strong)] h-full"
                >
                  <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto sm:h-[260px] lg:h-full overflow-hidden bg-[var(--stone)]">
                    <img
                      src={offer.image}
                      alt={offer.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <p className="type-eyebrow">{offer.validDates}</p>
                      <h2 className="type-h3 mt-2 text-[var(--ink)]">{offer.title}</h2>
                      <p className="type-small mt-3 text-[var(--body)]">{offer.summary}</p>
                    </div>
                    <div className="mt-7 pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
                      <span className="text-[14px] font-medium text-[var(--ink)]">
                        {offer.perkLabel}
                      </span>
                      <span className="text-[14px] font-medium text-[var(--ink)] underline underline-offset-4 decoration-[var(--line-strong)] group-hover:decoration-[var(--ink)]">
                        See the offer
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SeaCtaBanner
        heading="Book direct, pay less."
        body="Lowest nightly rate guaranteed, one complimentary date change and a first-evening sunset drink at The Salt Pergola whenever you book straight with us."
        primaryLabel="Check availability"
        primaryHref="/book"
        secondaryLabel="See the rooms"
        secondaryHref="/rooms"
      />
    </>
  );
}
