import type { Metadata } from "next";
import React from "react";
import { GATHERINGS_DATA } from "@/data/house";
import { PageHeader } from "@/components/PageHeader";
import { GatheringsFormClient } from "@/components/GatheringsFormClient";
import { Reveal, SplitHeading } from "@/components/MotionPrimitives";
import { SeaCtaBanner } from "@/components/SeaCtaBanner";

export const metadata: Metadata = {
  title: "Gatherings — Weddings, Buy-Outs & Long-Table Dinners",
  description:
    "Host an intimate coastal wedding for up to 80, take all 22 rooms for a whole-house buy-out, or share a candlelit long-table dinner at Seraia.",
};

export default function GatheringsPage() {
  return (
    <>
      <PageHeader
        title="Gatherings"
        lead="Weddings in the walled garden, long-table candlelit dinners in the old spice house and whole-house buy-outs of all twenty-two rooms."
      />

      <section className="bg-[var(--paper)] pb-20 md:pb-28">
        <div className="container-editorial">
          <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--stone)]">
            <img
              src="/images/gatherings-courtyard.jpg"
              alt="The arched courtyard at Seraia set for an eighty-guest candlelit dinner"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="type-caption mt-4">The courtyard, set for eighty at dusk.</p>
        </div>
      </section>

      <section className="bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <SplitHeading
            text="Three ways to take the house"
            as="h2"
            className="type-h2 mb-14"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
            {GATHERINGS_DATA.formats.map((format, idx) => (
              <Reveal key={format.title} delay={idx * 80}>
                <div className="border-t border-[var(--line)] pt-7 flex flex-col h-full">
                  <h3 className="type-h3 text-[var(--ink)]">{format.title}</h3>
                  <p className="type-small mt-4 text-[var(--body)] flex-1">
                    {format.description}
                  </p>
                  <dl className="mt-8 border-t border-[var(--line)]">
                    {format.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-3 text-[14px]"
                      >
                        <dt className="text-[var(--muted)]">{spec.label}</dt>
                        <dd className="text-[var(--ink)] font-medium text-right">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <GatheringsFormClient />

      <SeaCtaBanner
        heading="Ask us for a date."
        body="We host at most one wedding a month so the house stays unhurried for every celebration."
        primaryLabel="Enquire above"
        primaryHref="#enquire"
        secondaryLabel="See the rooms"
        secondaryHref="/rooms"
      />
    </>
  );
}
