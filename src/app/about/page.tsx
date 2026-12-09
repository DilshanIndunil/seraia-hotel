import type { Metadata } from "next";
import React from "react";
import { ABOUT_DATA } from "@/data/house";
import { PageHeader } from "@/components/PageHeader";
import { Reveal, SplitHeading } from "@/components/MotionPrimitives";
import { SeaCtaBanner } from "@/components/SeaCtaBanner";

export const metadata: Metadata = {
  title: "About — The 1824 Manor, Our Family & Team",
  description:
    "How Anushka and Rohan de Silva restored an 1824 coastal manor in Thalpe, near Galle Fort, with hand-slaked coral lime, aged teak and local craftspeople.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="A manor from 1824, a family from Galle and twenty-two rooms."
        lead="We bought a house that had stood quiet behind overgrown garden walls for thirty years, spent three years restoring it in lime, local stone and teak, and opened the doors in 2020."
      />

      {/* Full-Width Manor Photograph */}
      <section className="bg-[var(--paper)] pb-20 md:pb-28">
        <div className="container-editorial">
          <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--stone)]">
            <img
              src="/images/manor-today.jpg"
              alt="The restored 1824 coastal manor house at Seraia"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="type-caption mt-4">
            The east facade in morning sun, after three years of limewash and timber
            restoration.
          </p>
        </div>
      </section>

      {/* 3 Editorial Prose Chapters */}
      <section className="bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial space-y-16 md:space-y-20">
          {[
            {
              heading: "The house",
              paragraphs: [
                "Built in 1824 as a coastal spice-merchant's manor along the old road east of Galle Fort, the house was designed for southern sea wind: four-metre ceilings, half-metre coral-lime walls, deep pillared colonnades and an enclosed courtyard that stays ten degrees cooler than the road outside.",
                "When we unlocked the iron gate in 2017, banyan roots were threading through the spice storehouse rafters. We brought in local lime masons from Unawatuna and carpenters from Ambalangoda to repair every shutter, strip old synthetic paint and leave the natural wave of the plaster untouched.",
              ],
            },
            {
              heading: "The way we run it",
              paragraphs: [
                "Twenty-two rooms is small enough that we know how you take your morning tea without keeping a dossier on a screen. Breakfast runs until eleven because holidays should not require alarms. There are no televisions in the rooms, no plastic water bottles anywhere on the estate, and no background music by the pool.",
                "Instead there is fibre wifi if you need to answer a letter, good linen, cold towels after the beach, and people who grew up along this coast ready to draw you a map to an empty cove.",
              ],
            },
            {
              heading: "The coast",
              paragraphs: [
                "Thalpe sits right between the seventeenth-century ramparts of Galle Fort and the wild southern bays around Mirissa. Twelve minutes west gives you cobbled lanes, bookstores and dusk walks on the coral bastions; ten minutes down our own sandy footpath brings you to calm natural rock pools carved into the reef.",
              ],
            },
          ].map((chapter) => (
            <Reveal key={chapter.heading}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 border-t border-[var(--line)] pt-10">
                <div className="lg:col-span-4">
                  <h2 className="type-h3 text-[var(--ink)]">{chapter.heading}</h2>
                </div>
                <div className="lg:col-span-8 max-w-[680px] space-y-5">
                  {chapter.paragraphs.map((p, idx) => (
                    <p key={idx} className="type-body text-[var(--body)]">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team 3-Column Portrait Grid */}
      <section className="bg-[var(--stone)] py-24 md:py-32">
        <div className="container-editorial">
          <SplitHeading
            text="Sixteen of us, all from the island"
            as="h2"
            className="type-h2 mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-9 lg:gap-11">
            {ABOUT_DATA.team.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 80}>
                <div className="aspect-[3/4] w-full overflow-hidden bg-[var(--paper)]">
                  <img
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <h3 className="type-h4 mt-5 text-[var(--ink)]">{member.name}</h3>
                <p className="type-caption mt-1">{member.role}</p>
                <p className="type-small mt-3 text-[var(--body)]">{member.bio}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Column Sustainability Pillars */}
      <section className="bg-[var(--paper)] py-24 md:py-36">
        <div className="container-editorial">
          <SplitHeading text="Small on purpose" as="h2" className="type-h2 mb-14" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {ABOUT_DATA.sustainability.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 65}>
                <div className="border-t border-[var(--line)] pt-6">
                  <h3 className="type-h4 text-[var(--ink)]">{pillar.title}</h3>
                  <p className="type-small mt-3 text-[var(--body)]">{pillar.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 aspect-[16/9] w-full overflow-hidden bg-[var(--stone)]">
            <img
              src="/images/location-cove.jpg"
              alt="Quiet southern Sri Lankan cove ten minutes from Seraia"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <SeaCtaBanner
        heading="Come and stay awhile."
        body="Twenty-two rooms from $230 a night with breakfast until eleven and the coast right outside the gate."
        primaryLabel="Check availability"
        primaryHref="/book"
        secondaryLabel="See the rooms"
        secondaryHref="/rooms"
      />
    </>
  );
}
