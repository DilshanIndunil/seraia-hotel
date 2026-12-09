import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/MotionPrimitives";
import { SeaCtaBanner } from "@/components/SeaCtaBanner";

export const metadata: Metadata = {
  title: "Journal — Notes from the House",
  description:
    "Stories from Seraia in Thalpe, Galle: hidden reef pools, Galle fish market mornings, restoring our 1824 coral-lime manor, and dusk walks on the Dutch ramparts.",
};

export default function JournalPage() {
  return (
    <>
      <PageHeader
        title="Notes from the house"
        lead="Quiet essays written between seasons — where we swim before eight, what comes off the Galle day-boats and how we restored a two-hundred-year-old coastal manor."
      />

      <section className="bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-9 gap-y-14">
            {JOURNAL_ARTICLES.map((article, idx) => (
              <Reveal key={article.slug} delay={(idx % 3) * 70}>
                <Link href={`/journal/${article.slug}`} className="group block">
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[var(--stone)]">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="type-caption mt-4">
                    {article.category} · {article.readTime}
                  </p>
                  <h2 className="type-h4 mt-1.5 text-[var(--ink)] group-hover:opacity-75 transition-opacity">
                    {article.title}
                  </h2>
                  <p className="type-small mt-2.5 text-[var(--body)]">
                    {article.excerpt}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SeaCtaBanner
        heading="Read it by the pool."
        body="A printed edition of our seasonal notes waits on every bedside table alongside our hand-drawn map of the coast."
        primaryLabel="Check availability"
        primaryHref="/book"
        secondaryLabel="See the rooms"
        secondaryHref="/rooms"
      />
    </>
  );
}
