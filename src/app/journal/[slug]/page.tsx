import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JOURNAL_ARTICLES, getJournalBySlug } from "@/data/journal";
import { PageHeader } from "@/components/PageHeader";
import { SeaCtaBanner } from "@/components/SeaCtaBanner";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalBySlug(slug);
  if (!article) return { title: "Note not found" };
  return {
    title: `${article.title} — Journal`,
    description: article.excerpt,
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getJournalBySlug(slug);
  if (!article) notFound();

  const currentIdx = JOURNAL_ARTICLES.findIndex((a) => a.slug === slug);
  const nextArticle =
    JOURNAL_ARTICLES[(currentIdx + 1) % JOURNAL_ARTICLES.length];

  return (
    <>
      <PageHeader
        backHref="/journal"
        backLabel="All notes"
        eyebrow={`${article.category} · ${article.date}`}
        title={article.title}
        lead={article.excerpt}
        meta={`By ${article.author} · ${article.readTime}`}
      />

      <article className="bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--stone)] mb-14 md:mb-18">
            <img
              src={article.image}
              alt={article.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Narrow Centered Editorial Prose */}
          <div className="mx-auto max-w-[700px] space-y-10">
            {article.sections.map((section, idx) => (
              <div key={idx} className="space-y-4">
                {section.heading && (
                  <h2 className="type-h3 text-[var(--ink)]">{section.heading}</h2>
                )}
                {section.paragraphs.map((para, pIdx) => (
                  <p key={pIdx} className="type-body text-[var(--body)]">
                    {para}
                  </p>
                ))}
              </div>
            ))}

            {/* Next Article Card */}
            <div className="mt-16 pt-10 border-t border-[var(--line)]">
              <p className="type-eyebrow mb-4">Next note</p>
              <Link
                href={`/journal/${nextArticle.slug}`}
                className="group grid grid-cols-1 sm:grid-cols-12 gap-6 items-center border border-[var(--line)] bg-[var(--white)] p-4 sm:p-5 hover:border-[var(--line-strong)] transition-colors"
              >
                <div className="sm:col-span-4 aspect-[3/2] overflow-hidden bg-[var(--stone)]">
                  <img
                    src={nextArticle.image}
                    alt={nextArticle.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="sm:col-span-8">
                  <p className="type-caption">
                    {nextArticle.category} · {nextArticle.readTime}
                  </p>
                  <h3 className="type-h4 mt-1 text-[var(--ink)] group-hover:opacity-75 transition-opacity">
                    {nextArticle.title}
                  </h3>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </article>

      <SeaCtaBanner
        heading="Come and slow down."
        body="Rooms from $230 a night with breakfast until eleven and free cancellation up to 14 days before you arrive."
        primaryLabel="Check availability"
        primaryHref="/book"
        secondaryLabel="All notes"
        secondaryHref="/journal"
      />
    </>
  );
}
