import type { Metadata } from "next";
import React from "react";
import { DINING_DATA } from "@/data/house";
import { PageHeader } from "@/components/PageHeader";
import { EditorialButton } from "@/components/EditorialButton";
import { Reveal, SplitHeading } from "@/components/MotionPrimitives";
import { SeaCtaBanner } from "@/components/SeaCtaBanner";

export const metadata: Metadata = {
  title: "Dining — Veranda & The Salt Pergola",
  description:
    "Coastal cooking inside our vaulted 1824 spice house Veranda, sunset botanicals at The Salt Pergola, and unhurried courtyard breakfasts until eleven.",
};

export default function DiningPage() {
  return (
    <>
      <PageHeader
        title="What we cook, and when"
        lead="Line-caught fish from Galle harbour, vegetables from our walled garden and sourdough from our brick oven. Everything cooked unhurriedly over coconut embers."
      />

      <section className="bg-[var(--paper)] pb-20 md:pb-28">
        <div className="container-editorial">
          <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--stone)]">
            <img
              src="/images/courtyard-table.jpg"
              alt="Breakfast laid on the long teak table under the courtyard vine"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="type-caption mt-4">
            Breakfast on the courtyard veranda, from seven-thirty until eleven.
          </p>
        </div>
      </section>

      <section className="bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial space-y-20 md:space-y-28">
          {DINING_DATA.venues.map((venue, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <Reveal key={venue.name}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  <div
                    className={`lg:col-span-6 ${
                      reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--stone)]">
                      <img
                        src={venue.image}
                        alt={`${venue.name} at Seraia`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <div
                    className={`lg:col-span-6 ${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <h2 className="type-h2">{venue.name}</h2>
                    <p className="type-body mt-5 text-[var(--body)]">{venue.story}</p>
                    <dl className="mt-8 border-t border-[var(--line)]">
                      {venue.hours.map((row) => (
                        <div
                          key={row.label}
                          className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[var(--line)] py-3.5 text-[15px]"
                        >
                          <dt className="text-[var(--muted)]">{row.label}</dt>
                          <dd className="text-[var(--ink)] font-medium">{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-[var(--stone)] py-24 md:py-32">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="type-eyebrow mb-3">Sample menu</p>
              <SplitHeading text="Dinner at Veranda" as="h2" className="type-h2" />
              <p className="type-body mt-5 text-[var(--body)]">
                Written each morning after the boats come in at Galle. Vegetarian and
                dietary requests are always cooked with the same care — simply tell us
                before midday.
              </p>
              <div className="mt-8">
                <EditorialButton href="/contact?topic=table" variant="primary">
                  Reserve a table
                </EditorialButton>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-12">
              {[
                { label: "Starters", items: DINING_DATA.sampleMenu.starters },
                { label: "Mains", items: DINING_DATA.sampleMenu.mains },
                { label: "Desserts", items: DINING_DATA.sampleMenu.desserts },
              ].map((course) => (
                <div key={course.label}>
                  <h3 className="type-h4 mb-4 text-[var(--ink)]">{course.label}</h3>
                  <div className="border-t border-[var(--line)]">
                    {course.items.map((dish) => (
                      <div
                        key={dish.name}
                        className="flex items-baseline justify-between gap-6 border-b border-[var(--line)] py-4 text-[15px]"
                      >
                        <span className="text-[var(--ink)]">{dish.name}</span>
                        <span className="shrink-0 font-medium text-[var(--ink)]">
                          {dish.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SeaCtaBanner
        heading="A table at Veranda"
        body="Guests staying in the house always have first seating. Non-resident diners are welcome Wednesday to Monday by reservation."
        primaryLabel="Reserve a table"
        primaryHref="/contact?topic=table"
        secondaryLabel="See the rooms"
        secondaryHref="/rooms"
      />
    </>
  );
}
