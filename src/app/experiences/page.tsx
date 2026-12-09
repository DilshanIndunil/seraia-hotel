import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { EXPERIENCES } from "@/data/experiences";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/MotionPrimitives";
import { SeaCtaBanner } from "@/components/SeaCtaBanner";

export const metadata: Metadata = {
  title: "Experiences — Days Out on the South Coast",
  description:
    "Sailing the southern reefs, cycling to Galle Fort at dawn, clay-pot cooking with Chef Dilani, sunrise yoga, white tea tasting and dawn lagoon kayaking.",
};

export default function ExperiencesPage() {
  return (
    <>
      <PageHeader
        title="Days out, arranged from the front desk"
        lead="A teak sailboat, a cream e-bike, a spice-garden kitchen and a quiet lagoon at dawn. Everything run by people we know well along the southern coast."
      />

      <section className="bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-9 gap-y-14">
            {EXPERIENCES.map((exp, idx) => (
              <Reveal key={exp.slug} delay={(idx % 2) * 80}>
                <Link
                  href={`/experiences/${exp.slug}`}
                  className="dual-photo-card group block"
                >
                  <div className="dual-photo aspect-[4/3] w-full">
                    <img
                      src={exp.image}
                      alt={exp.title}
                      className="dual-photo-primary"
                    />
                    <img
                      src={exp.hoverImage}
                      alt={`${exp.title} coastal view`}
                      className="dual-photo-secondary"
                    />
                  </div>
                  <div className="pt-4 flex items-baseline justify-between gap-4">
                    <div>
                      <h2 className="type-h4 text-[var(--ink)] inline-flex items-baseline gap-2 transition-opacity duration-300 group-hover:opacity-70">
                        <span>{exp.title}</span>
                        <span
                          className="text-[16px] text-[var(--muted)] opacity-0 -translate-x-1.5 transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-x-0"
                          aria-hidden="true"
                        >
                          →
                        </span>
                      </h2>
                      <p className="type-caption mt-1">{exp.duration}</p>
                    </div>
                    <p className="text-[15px] font-medium text-[var(--ink)] shrink-0">
                      {exp.price}
                    </p>
                  </div>
                  <p className="type-small mt-2.5 text-[var(--body)]">{exp.tagline}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SeaCtaBanner
        heading="Something else in mind?"
        body="Tell us what you love doing — reef diving, temple walks, surf lessons or private boat charters — and we will arrange it with friends along the coast."
        primaryLabel="Write to us"
        primaryHref="/contact"
        secondaryLabel="Check availability"
        secondaryHref="/book"
      />
    </>
  );
}
