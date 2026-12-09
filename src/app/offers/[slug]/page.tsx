import type { Metadata } from "next";
import React from "react";
import { notFound } from "next/navigation";
import { OFFERS, getOfferBySlug } from "@/data/offers";
import { PageHeader } from "@/components/PageHeader";
import { EditorialButton } from "@/components/EditorialButton";
import { SeaCtaBanner } from "@/components/SeaCtaBanner";

export function generateStaticParams() {
  return OFFERS.map((offer) => ({ slug: offer.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const offer = getOfferBySlug(slug);
  if (!offer) return { title: "Offer not found" };
  return {
    title: `${offer.title} — Offer`,
    description: `${offer.summary} Valid ${offer.validDates}.`,
  };
}

export default async function OfferDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const offer = getOfferBySlug(slug);
  if (!offer) notFound();

  return (
    <>
      <PageHeader
        backHref="/offers"
        backLabel="All offers"
        eyebrow={offer.validDates}
        title={offer.title}
        lead={offer.summary}
      />

      <section className="bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--stone)] mb-14 md:mb-18">
            <img
              src={offer.image}
              alt={offer.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-10">
              <p className="type-body text-[var(--body)]">{offer.description}</p>

              <div>
                <p className="type-eyebrow mb-4">What is included</p>
                <ul className="space-y-3 border-t border-[var(--line)] pt-5 text-[15px] text-[var(--body)]">
                  {offer.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[var(--ink)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-5 border border-[var(--line)] bg-[var(--white)] p-6 sm:p-8 lg:sticky lg:top-28">
              <p
                className="text-[32px] leading-tight text-[var(--ink)]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {offer.perkLabel}
              </p>

              <dl className="mt-6 border-t border-[var(--line)]">
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-3.5 text-[15px]">
                  <dt className="text-[var(--muted)]">Stay</dt>
                  <dd className="text-[var(--ink)] font-medium">{offer.minStay}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-3.5 text-[15px]">
                  <dt className="text-[var(--muted)]">Valid</dt>
                  <dd className="text-[var(--ink)] font-medium">{offer.validDates}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-3.5 text-[15px]">
                  <dt className="text-[var(--muted)]">Breakfast</dt>
                  <dd className="text-[var(--ink)] font-medium">Included daily until 11</dd>
                </div>
              </dl>

              <div className="mt-7">
                <EditorialButton
                  href={`/book?offer=${offer.slug}`}
                  variant="primary"
                  fullWidth
                >
                  Book this offer
                </EditorialButton>
              </div>
              <p className="type-caption text-center mt-3">
                Direct booking exclusive. Free cancellation up to 14 days before arrival.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <SeaCtaBanner
        heading="Questions about this stay?"
        body="Write to Anushka and the front desk if you would like to combine rooms or adjust dates."
        primaryLabel="Book this offer"
        primaryHref={`/book?offer=${offer.slug}`}
        secondaryLabel="Contact us"
        secondaryHref="/contact"
      />
    </>
  );
}
