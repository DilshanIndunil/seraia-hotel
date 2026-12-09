import type { Metadata } from "next";
import React from "react";
import { WELLNESS_DATA } from "@/data/house";
import { PageHeader } from "@/components/PageHeader";
import { EditorialButton } from "@/components/EditorialButton";
import { ParallaxPhoto, Reveal, SplitHeading } from "@/components/MotionPrimitives";
import { SeaCtaBanner } from "@/components/SeaCtaBanner";

export const metadata: Metadata = {
  title: "Wellness — The Bathhouse, Pool & Roof Yoga",
  description:
    "A honed-limestone steam bathhouse in the 1824 rainwater cistern, two garden treatment suites, a 20-metre salt-water pool and sunrise yoga on the roof.",
};

export default function WellnessPage() {
  return (
    <>
      <PageHeader
        title="The bathhouse, the pool and a quiet hour on the roof"
        lead="No piped music, no bright corridors. Warm limestone steam infused with lemongrass, two hushed garden suites and twenty metres of pale green salt water."
      />

      <section className="bg-[var(--paper)] pb-20 md:pb-28">
        <div className="container-editorial">
          <ParallaxPhoto
            src="/images/panel-wellness.jpg"
            alt="Honed limestone steam bathhouse and thermal plunge at Seraia"
            className="aspect-[16/9] w-full"
            strength={34}
          />
          <p className="type-caption mt-4">
            The cistern bathhouse, reserved privately by the hour for staying guests.
          </p>
        </div>
      </section>

      <section className="bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="type-eyebrow mb-3">Treatments</p>
              <SplitHeading
                text="Booked at reception, taken in the garden suites"
                as="h2"
                className="type-h2"
              />
              <p className="type-body mt-5 text-[var(--body)]">
                Every treatment uses cold-pressed island sesame, coconut, sandalwood and
                wild botanical oils blended locally. Tell us before arrival or ask at the
                desk the evening before.
              </p>
              <div className="mt-8">
                <EditorialButton href="/contact?topic=treatment" variant="ghost">
                  Book a treatment
                </EditorialButton>
              </div>
            </div>

            <div className="lg:col-span-7 border-t border-[var(--line)]">
              {WELLNESS_DATA.treatments.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[var(--line)] py-5 px-2 -mx-2 transition-colors duration-300 hover:bg-[var(--subtle-tint)]"
                >
                  <div>
                    <h3 className="type-h4 text-[var(--ink)]">{item.name}</h3>
                    <p className="type-caption mt-1">{item.detail}</p>
                  </div>
                  <p className="text-[16px] font-medium text-[var(--ink)] shrink-0">
                    {item.price}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--stone)] py-24 md:py-32">
        <div className="container-editorial">
          <SplitHeading text="Four quiet places" as="h2" className="type-h2 mb-12" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
            {WELLNESS_DATA.places.map((place, idx) => (
              <Reveal key={place.name} delay={(idx % 2) * 80}>
                <div className="group">
                  <div className="card-photo-frame aspect-[4/3] w-full bg-[var(--paper)]">
                    <img
                      src={place.image}
                      alt={place.name}
                      className="card-photo-media"
                    />
                  </div>
                  <h3 className="type-h4 mt-5 text-[var(--ink)]">{place.name}</h3>
                  <p className="type-small mt-2.5 text-[var(--body)]">
                    {place.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SeaCtaBanner
        heading="Two nights, two treatments."
        body="Our Ayurveda Weekend offer pairs two quiet nights with two 60-minute warm-oil rituals, private cistern steam access and sunrise roof yoga."
        primaryLabel="See the wellness offer"
        primaryHref="/offers/ayurveda-reset"
        secondaryLabel="Check availability"
        secondaryHref="/book"
      />
    </>
  );
}
