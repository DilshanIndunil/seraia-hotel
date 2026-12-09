import type { Metadata } from "next";
import React from "react";
import { notFound } from "next/navigation";
import { EXPERIENCES, getExperienceBySlug } from "@/data/experiences";
import { PageHeader } from "@/components/PageHeader";
import { ExperienceRequestCard } from "@/components/ExperienceRequestCard";
import { EditorialLink } from "@/components/EditorialButton";
import { SeaCtaBanner } from "@/components/SeaCtaBanner";

export function generateStaticParams() {
  return EXPERIENCES.map((exp) => ({ slug: exp.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const exp = getExperienceBySlug(slug);
  if (!exp) return { title: "Experience not found" };
  return {
    title: `${exp.title} — Experiences`,
    description: `${exp.tagline} (${exp.duration}, ${exp.price}).`,
  };
}

export default async function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exp = getExperienceBySlug(slug);
  if (!exp) notFound();

  return (
    <>
      <PageHeader
        backHref="/experiences"
        backLabel="All experiences"
        eyebrow={`${exp.duration} · ${exp.price}`}
        title={exp.title}
        lead={exp.tagline}
      />

      <section className="bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-16">
            <div className="md:col-span-7 aspect-[4/3] overflow-hidden bg-[var(--stone)]">
              <img
                src={exp.image}
                alt={exp.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="md:col-span-5 aspect-[4/3] md:aspect-auto overflow-hidden bg-[var(--stone)]">
              <img
                src={exp.hoverImage}
                alt={`${exp.title} coastal landscape`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-12">
              <div>
                <p className="type-eyebrow mb-4">The day</p>
                <div className="space-y-5">
                  {exp.story.map((p, idx) => (
                    <p key={idx} className="type-body text-[var(--body)]">
                      {p}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <p className="type-eyebrow mb-4">What is included</p>
                <ul className="space-y-3 border-t border-[var(--line)] pt-5 text-[15px] text-[var(--body)]">
                  {exp.included.map((item) => (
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

              <div className="pt-4 border-t border-[var(--line)]">
                <EditorialLink href="/experiences">See all experiences</EditorialLink>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ExperienceRequestCard experience={exp} />
            </div>
          </div>
        </div>
      </section>

      <SeaCtaBanner
        heading="Pair it with a quiet stay."
        body="All experiences are arranged directly from our front desk with trusted local captains, guides and tea growers."
        primaryLabel="Check availability"
        primaryHref="/book"
        secondaryLabel="All experiences"
        secondaryHref="/experiences"
      />
    </>
  );
}
