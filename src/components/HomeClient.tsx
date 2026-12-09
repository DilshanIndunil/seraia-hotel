"use client";

import React from "react";
import Link from "next/link";
import {
  Bike,
  CircleParking,
  Croissant,
  Star,
  Umbrella,
  Waves,
  Wifi,
} from "lucide-react";
import {
  BRAND,
  DICTIONARY,
  DIRECT_PERKS,
  FEATURED_REVIEWS,
  FOUR_PILLARS,
  HOME_FAQS,
  HOME_STATS,
  INSTAGRAM_STRIP,
  REVIEW_TICKER,
  TRAVEL_DISTANCES,
} from "@/data/brand";
import { HOME_FEATURED_ROOMS } from "@/data/rooms";
import { EXPERIENCES } from "@/data/experiences";
import { OFFERS } from "@/data/offers";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { DINING_DATA } from "@/data/house";
import { BrandMark } from "./BrandMark";
import { EditorialButton, EditorialLink } from "./EditorialButton";
import {
  CountUpNumber,
  HeroDisplayTitle,
  HeroScrollStage,
  LineReveal,
  MountFade,
  ParallaxOffset,
  ParallaxPhoto,
  Reveal,
  ScrollScrubQuote,
  SplitHeading,
  StickyPillarPanel,
} from "./MotionPrimitives";
import { ExperiencesHoverList } from "./ExperiencesHoverList";
import { RoomCard } from "./RoomCard";
import { FaqAccordion } from "./FaqAccordion";
import { SeaCtaBanner } from "./SeaCtaBanner";
import { useSite } from "./SiteContext";

function PerkIcon({ kind }: { kind: string }) {
  const props = {
    className: "benefit-cell-icon h-[22px] w-[22px] text-[var(--ink)]",
    strokeWidth: 1.4,
  };
  switch (kind) {
    case "croissant":
      return <Croissant {...props} />;
    case "pool":
      return <Waves {...props} />;
    case "bike":
      return <Bike {...props} />;
    case "wifi":
      return <Wifi {...props} />;
    case "umbrella":
      return <Umbrella {...props} />;
    case "parking":
      return <CircleParking {...props} />;
    default:
      return <Waves {...props} />;
  }
}

export function HomeClient() {
  const { locale } = useSite();
  const dict = DICTIONARY[locale];

  const [tallRoom, ...gridRooms] = HOME_FEATURED_ROOMS;
  const homeOffers = OFFERS.slice(0, 2);
  const homeJournal = JOURNAL_ARTICLES.slice(0, 3);
  const verandaVenue = DINING_DATA.venues[0];

  return (
    <div className="bg-[var(--paper)] text-[var(--body)]">
      {/* 1. FULL-VIEWPORT EDITORIAL HERO — VERBATIM CALMA MILLISECOND SCHEDULE */}
      <HeroScrollStage className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-end bg-[var(--night)]">
        {/* Single-Download Responsive Hero Picture (2200ms scale 1.06 -> 1 + Scroll Parallax) */}
        <picture className="hero-picture-shell">
          <source media="(max-width: 767px)" srcSet="/images/hero-home-mobile.jpg" />
          <img
            src="/images/hero-home.jpg"
            alt="Sunlit coral-lime salon at Seraia opening onto the southern Indian Ocean"
            className="hero-picture-img"
          />
        </picture>

        {/* Balanced Dark Vignette Scrims */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,15,13,0.22) 0%, rgba(16,15,13,0.18) 36%, rgba(16,15,13,0.72) 68%, rgba(16,15,13,0.88) 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="hidden md:block absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,15,13,0.32) 0%, rgba(16,15,13,0.44) 44%, rgba(16,15,13,0.68) 78%, rgba(16,15,13,0.78) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="container-editorial hero-scroll-copy relative z-10 pt-[230px] pb-16 md:pt-28 md:pb-20 lg:pb-24">
          {/* Desktop Flanking Metadata Row — Verbatim Calma Io->Fo (1000ms -> 2100ms, y: 10px -> 0) */}
          <MountFade variant="captions">
            <div
              className="hidden md:flex items-center justify-between text-[15px] leading-[1.45] text-[var(--foam)]/92 mb-12 lg:mb-14"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              <div>
                <p className="text-[var(--foam)]">{dict.hero.since}</p>
                <p className="text-[13px] font-sans text-[var(--foam)]/78">
                  {dict.hero.location}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[var(--foam)]">{dict.hero.reviews}</p>
                <p className="text-[13px] font-sans text-[var(--foam)]/78">
                  {dict.hero.platforms}
                </p>
              </div>
            </div>
          </MountFade>

          {/* Centered Display H1 — Verbatim Calma Vo (word-by-word 50ms..950ms, 900ms, y: 30px, blur: 8px) */}
          <div className="mx-auto max-w-[920px] text-center">
            <HeroDisplayTitle
              key={`hero-h1-${locale}`}
              line1Pre={dict.hero.headlineLine1Pre}
              line1Italic={dict.hero.headlineItalic}
              line1Post={dict.hero.headlineLine1Post}
              line2={dict.hero.headlineLine2}
              className="type-display text-[var(--foam)]"
            />

            {/* Hero Subtitle — Verbatim Calma Ho (Line 1: 80ms->780ms, Line 2: 830ms->1530ms, 700ms, y: 14px) */}
            <LineReveal
              key={`hero-sub-${locale}`}
              text={dict.hero.subcopy}
              immediate
              startDelay={80}
              lineStepMs={750}
              durationMs={700}
              className="type-lead mx-auto mt-6 max-w-[700px] text-[var(--foam)]/92"
            />

            {/* Dual CTA Pair — Verbatim Calma Bo->zo (0ms -> 900ms soft fade) */}
            <MountFade variant="cta">
              <div className="mt-8 md:mt-10 grid grid-cols-2 sm:inline-flex items-center justify-center gap-3 w-full sm:w-auto">
                <EditorialButton
                  href="/book"
                  variant="light"
                  className="w-full sm:w-auto px-2.5 sm:px-[22px] text-[14px] sm:text-[15px]"
                >
                  {dict.nav.checkAvailability}
                </EditorialButton>
                <EditorialButton
                  href="/rooms"
                  variant="glass"
                  className="w-full sm:w-auto px-2.5 sm:px-[22px] text-[14px] sm:text-[15px]"
                >
                  {dict.hero.seeRooms}
                </EditorialButton>
              </div>
            </MountFade>
          </div>
        </div>
      </HeroScrollStage>

      {/* 2. INFINITE OFFERS TICKER STRIP */}
      <section
        aria-label="Seasonal offers"
        className="border-b border-[var(--line)] bg-[var(--paper)] py-5"
      >
        <div
          className="marquee-shell marquee-edge-mask"
          style={{ ["--marquee-duration" as string]: "44s" }}
        >
          <div className="marquee-track items-center">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center" aria-hidden={dup === 1}>
                {OFFERS.map((offer) => (
                  <React.Fragment key={`${dup}-${offer.slug}`}>
                    <Link
                      href={`/offers/${offer.slug}`}
                      className="group flex flex-col items-center justify-center px-9 sm:px-12 text-center transition-all duration-300 hover:opacity-55"
                    >
                      <span
                        className="text-[14px] sm:text-[15px] italic tracking-[0.06em] text-[var(--ink)] uppercase"
                        style={{ fontFamily: "var(--font-serif)" }}
                      >
                        {offer.tickerTitle}
                      </span>
                      <span className="mt-0.5 text-[13px] text-[var(--muted)]">
                        {offer.tickerSubtitle}
                      </span>
                    </Link>
                    <span className="inline-flex items-center gap-2 px-4 text-[var(--ink)]/80">
                      <BrandMark size={16} />
                      <span
                        className="text-[15px] font-medium"
                        style={{ fontFamily: "var(--font-serif)" }}
                      >
                        {BRAND.name}
                      </span>
                    </span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EDITORIAL HOUSE INTRO + PARALLAX POLAROID COLLAGE + 4 COUNT-UP STATS */}
      <section className="py-20 md:py-32 lg:py-36">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <SplitHeading
                text={dict.home.introHeading}
                as="h2"
                className="type-h2 text-balance"
              />
              {/* Verbatim Calma Y preset: line-by-line 70ms start, 50ms stagger, 550ms */}
              <LineReveal
                text="A coastal manor from 1824 near Galle Fort, twenty-two rooms, a pool among the frangipani trees and the reef coves five minutes away."
                startDelay={70}
                lineStepMs={50}
                durationMs={550}
                className="type-lead mt-6 max-w-[540px] text-[var(--body)]"
              />
              <p className="type-small mt-6 text-[var(--muted)]">
                {BRAND.hosts}, who have kept the house since 2017
              </p>
              <div className="mt-8">
                <EditorialLink href="/about">About the house</EditorialLink>
              </div>
            </div>

            {/* Overlapping Restored + Differential-Parallax 2017 Archival Inset Collage */}
            <div className="lg:col-span-6">
              <div className="relative pl-6 pb-8 sm:pl-14 sm:pb-10">
                <ParallaxPhoto
                  src="/images/manor-today.jpg"
                  alt="Restored 1824 coral-lime manor house at Seraia today"
                  className="aspect-[4/5] w-full"
                  strength={24}
                />
                <ParallaxOffset
                  distance={28}
                  className="absolute left-0 bottom-0 w-[44%] max-w-[240px]"
                >
                  <Reveal delay={300}>
                    <div className="bg-white p-2 sm:p-2.5 shadow-[0_14px_38px_rgba(0,0,0,0.16)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-rotate-1 hover:scale-[1.03]">
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <img
                          src="/images/manor-before.jpg"
                          alt="The unrestored 1824 manor house in 2017 before restoration"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  </Reveal>
                </ParallaxOffset>
              </div>
              <p className="type-caption mt-4 max-w-[500px]">
                The house today, and in 2017, the spring Anushka and Devinda bought it,
                before three years of hand-slaked coral-lime restoration.
              </p>
            </div>
          </div>

          {/* 4-Column Count-Up Stats Strip (Verbatim Calma dr: 1600ms cubic ease-out, threshold 0.35) */}
          <div className="mt-16 md:mt-24 border-y border-[var(--line)] py-10 md:py-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6">
              {HOME_STATS.map((stat) => (
                <div key={stat.label}>
                  <p
                    className="text-[38px] sm:text-[46px] leading-none tracking-[-0.02em] text-[var(--ink)]"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    <CountUpNumber
                      target={stat.value}
                      decimals={stat.decimals}
                      suffix={stat.suffix}
                    />
                  </p>
                  <p className="type-small mt-2.5 text-[var(--muted)]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED ROOMS ASYMMETRIC GRID */}
      <section className="pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 md:mb-14">
            <SplitHeading text={dict.home.roomsHeading} as="h2" className="type-h2" />
            <EditorialButton href="/rooms" variant="ghost" className="self-start sm:self-auto">
              All rooms
            </EditorialButton>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-10 items-stretch">
            <div className="lg:col-span-6">
              <Reveal className="h-full">
                <RoomCard room={tallRoom} featuredTall />
              </Reveal>
            </div>
            <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
              {gridRooms.map((room, idx) => (
                <Reveal key={room.slug} delay={idx * 65}>
                  <RoomCard room={room} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FOUR FULL-VIEWPORT STORY SCROLL PANELS (Verbatim Calma Sr Curtain-Wipe Lock) */}
      <section aria-label="House pillars" className="relative">
        {FOUR_PILLARS.map((panel) => (
          <StickyPillarPanel
            key={panel.id}
            image={panel.image}
            alt={`${panel.title} at Seraia`}
          >
            <div className="mx-auto max-w-[660px] flex flex-col items-center">
              <span className="type-pillar-prefix">{panel.prefix}</span>
              <h2 className="type-pillar-display">{panel.title}</h2>
              <div
                className="my-7 h-14 sm:h-16 w-[1px] bg-[var(--ink)]/70"
                aria-hidden="true"
              />
              <p className="type-lead max-w-[520px] text-[var(--ink)]">
                {panel.description}
              </p>
              <div className="mt-7">
                <EditorialLink
                  href={panel.href}
                  className="!border-[var(--ink)]/60 hover:!border-[var(--ink)]"
                >
                  {panel.linkLabel}
                </EditorialLink>
              </div>
            </div>
          </StickyPillarPanel>
        ))}
      </section>

      {/* 6. DIRECT BOOKING BENEFITS GRID (Animated Top Hairline Sweep on Hover) */}
      <section className="relative z-20 bg-[var(--stone)] py-24 md:py-36">
        <div className="container-editorial">
          <SplitHeading
            text={dict.home.perksHeading}
            as="h2"
            className="type-h2 max-w-[560px]"
          />

          <Reveal>
            <div className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
              {DIRECT_PERKS.map((perk) => (
                <div key={perk.title} className="benefit-cell">
                  <PerkIcon kind={perk.icon} />
                  <h3 className="type-h4 mt-5 text-[var(--ink)]">{perk.title}</h3>
                  <p className="type-small mt-2.5 text-[var(--body)]">
                    {perk.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. COURTYARD PARALLAX PHOTO & VERBATIM CHAR-BY-CHAR SCROLL-SCRUBBED STATEMENT */}
      <section className="relative z-20 bg-[var(--paper)] py-24 md:py-36">
        <div className="container-editorial">
          <Reveal>
            <ParallaxPhoto
              src="/images/courtyard-table.jpg"
              alt="The courtyard at Seraia with the long teak breakfast table under the vine"
              className="aspect-[16/9] w-full"
              strength={36}
            />
          </Reveal>

          <div className="mt-12 md:mt-16 max-w-[1040px]">
            <ScrollScrubQuote
              text="A coastal estate for two hundred years, empty for thirty, ours since 2017. We restored it with coral lime, local stone and Burma teak and added nothing it did not already have."
              className="type-quote text-[var(--ink)]"
            />

            <Reveal>
              <div className="mt-8 pt-6 border-t border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="type-caption">
                  The courtyard, where breakfast is laid under the pergola from seven-thirty.
                </p>
                <EditorialLink href="/gallery">See the gallery</EditorialLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. RESTAURANT SPOTLIGHT (50% Full-Bleed Left Parallax Photo / 50% Padded Right) */}
      <section className="relative z-20 bg-[var(--paper)] pb-24 md:pb-36">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <ParallaxPhoto
            src={verandaVenue.image}
            alt="Veranda restaurant inside the old vaulted spice storehouse at Seraia"
            className="aspect-[4/4] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[680px]"
            strength={34}
          />

          <div className="flex items-center px-5 py-14 sm:px-10 lg:px-16 xl:px-24">
            <div className="max-w-[520px] w-full">
              <SplitHeading
                text="Veranda, in the old spice store"
                as="h2"
                className="type-h2"
              />
              <LineReveal
                text={verandaVenue.story}
                startDelay={70}
                lineStepMs={50}
                durationMs={550}
                className="type-body mt-6 text-[var(--body)]"
              />

              <Reveal>
                <dl className="mt-10 border-t border-[var(--line)]">
                  {verandaVenue.hours.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[var(--line)] py-4 text-[15px]"
                    >
                      <dt className="text-[var(--muted)]">{row.label}</dt>
                      <dd className="text-[var(--ink)] font-medium">{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-9">
                  <EditorialButton href="/dining" variant="ghost">
                    Dining and menus
                  </EditorialButton>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 9. INTERACTIVE EXPERIENCES LIST (Verbatim Calma mr: 70ms stagger, 0.38 dim, 0.16 lerp float) */}
      <section className="relative z-20 bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <SplitHeading
              text="Days out, arranged from the front desk"
              as="h2"
              className="type-h2 max-w-[600px]"
            />
            <EditorialButton
              href="/experiences"
              variant="ghost"
              className="self-start sm:self-auto"
            >
              All experiences
            </EditorialButton>
          </div>

          <ExperiencesHoverList items={EXPERIENCES} />
        </div>
      </section>

      {/* 10. PRIVATE GATHERINGS 60/40 SPLIT */}
      <section className="relative z-20 bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <ParallaxPhoto
                  src="/images/gatherings-courtyard.jpg"
                  alt="Arched limewashed courtyard set for a candlelit long-table dinner"
                  className="aspect-[4/3] w-full"
                  strength={30}
                />
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <SplitHeading
                text="The whole house, to yourselves"
                as="h2"
                className="type-h2"
              />
              <LineReveal
                text="Weddings in the walled garden, long-table dinners in the old spice store and buy-outs of all twenty-two rooms. We host a handful a year and never two in one month."
                startDelay={70}
                lineStepMs={50}
                durationMs={550}
                className="type-body mt-6 text-[var(--body)]"
              />
              <div className="mt-8">
                <EditorialButton href="/gatherings" variant="ghost">
                  Plan a gathering
                </EditorialButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. GUEST REVIEWS GRID + INFINITE REVIEW TICKER */}
      <section className="relative z-20 bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SplitHeading
              text="What people say when they get home"
              as="h2"
              className="type-h2 max-w-[520px]"
            />
            <div className="md:text-right">
              <div className="inline-flex items-center gap-2">
                <div
                  className="flex items-center gap-0.5 text-[var(--ink)]"
                  aria-label="5 out of 5 stars"
                >
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-current" strokeWidth={1.2} />
                  ))}
                </div>
                <span
                  className="text-[22px] leading-none text-[var(--ink)]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {BRAND.rating}
                </span>
              </div>
              <p className="type-caption mt-1.5">
                from {BRAND.reviewCount} reviews on {BRAND.reviewSources}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-9 lg:gap-11">
            {FEATURED_REVIEWS.map((review, idx) => (
              <Reveal key={review.author} delay={idx * 75}>
                <article className="benefit-cell flex flex-col h-full">
                  <div className="flex items-center gap-0.5 text-[var(--ink)]" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" strokeWidth={1.2} />
                    ))}
                  </div>
                  <p className="type-h4 mt-5 text-[var(--ink)] flex-1">“{review.quote}”</p>
                  <div className="mt-7 flex items-center gap-3.5">
                    <span
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--stone)] text-[13px] font-medium text-[var(--ink)]"
                      aria-hidden="true"
                    >
                      {review.initials}
                    </span>
                    <div>
                      <p className="text-[15px] font-medium text-[var(--ink)] leading-snug">
                        {review.author}
                      </p>
                      <p className="type-caption">{review.meta}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Continuous Review Marquee */}
        <div className="mt-14 border-y border-[var(--line)] py-4">
          <div
            className="marquee-shell marquee-edge-mask"
            style={{ ["--marquee-duration" as string]: "52s" }}
          >
            <div className="marquee-track items-center">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center" aria-hidden={dup === 1}>
                  {REVIEW_TICKER.map((item) => (
                    <div
                      key={`${dup}-${item.name}`}
                      className="flex items-center gap-3 px-7 border-r border-[var(--line)] text-[14px] whitespace-nowrap"
                    >
                      <span className="text-[var(--ink)] tracking-[1px] text-[12px]">★★★★★</span>
                      <span className="font-medium text-[var(--ink)]">{item.name}</span>
                      <span className="text-[var(--muted)]">{item.detail}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. SEASONAL OFFERS 2-UP HORIZONTAL CARDS */}
      <section className="relative z-20 bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <SplitHeading
              text="A few good reasons to stay longer"
              as="h2"
              className="type-h2 max-w-[540px]"
            />
            <EditorialButton href="/offers" variant="ghost" className="self-start sm:self-auto">
              All offers
            </EditorialButton>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {homeOffers.map((offer, idx) => (
              <Reveal key={offer.slug} delay={idx * 85}>
                <Link
                  href={`/offers/${offer.slug}`}
                  className="group grid grid-cols-1 sm:grid-cols-12 border border-[var(--line)] bg-[var(--white)] transition-all duration-350 hover:border-[var(--ink)] h-full"
                >
                  <div className="card-photo-frame sm:col-span-5 aspect-[4/3] sm:aspect-auto sm:h-[260px] lg:h-full">
                    <img
                      src={offer.image}
                      alt={offer.title}
                      className="card-photo-media"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <p className="type-eyebrow">{offer.validDates}</p>
                      <h3 className="type-h3 mt-2 text-[var(--ink)] transition-opacity duration-300 group-hover:opacity-75">
                        {offer.title}
                      </h3>
                      <p className="type-small mt-3 text-[var(--body)]">{offer.summary}</p>
                    </div>
                    <div className="mt-7 pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
                      <span className="text-[14px] font-medium text-[var(--ink)]">
                        {offer.perkLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ink)] underline underline-offset-4 decoration-[var(--line-strong)] group-hover:decoration-[var(--ink)]">
                        <span>See the offer</span>
                        <span
                          className="inline-block transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                          aria-hidden="true"
                        >
                          →
                        </span>
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 13. LOCATION & EMBEDDED MAP */}
      <section className="relative z-20 bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <SplitHeading
                text="South of the island, above the sea"
                as="h2"
                className="type-h2"
              />
              <LineReveal
                text="Set back behind coral-lime garden walls in Thalpe, twelve minutes east of Galle Dutch Fort and five minutes on foot to the natural reef pools."
                startDelay={70}
                lineStepMs={50}
                durationMs={550}
                className="type-body mt-5 text-[var(--body)]"
              />

              <Reveal>
                <dl className="mt-8 border-t border-[var(--line)]">
                  {TRAVEL_DISTANCES.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[var(--line)] py-3.5 text-[14px]"
                    >
                      <dt className="text-[var(--muted)]">{row.label}</dt>
                      <dd className="text-[var(--ink)] font-medium sm:text-right">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8">
                  <EditorialButton href="/location" variant="ghost">
                    How to get here
                  </EditorialButton>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <div className="w-full h-[310px] sm:h-[440px] lg:h-[520px] border border-[var(--line)] bg-[var(--stone)] overflow-hidden">
                  <iframe
                    title="Map showing Seraia Boutique Hotel in Thalpe, Galle, Sri Lanka"
                    src={BRAND.mapEmbedUrl}
                    className="h-full w-full border-0 grayscale-[25%] contrast-[96%]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 14. JOURNAL STORIES 3-COLUMN GRID */}
      <section className="relative z-20 bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <SplitHeading text="Notes from the house" as="h2" className="type-h2" />
            <EditorialButton href="/journal" variant="ghost" className="self-start sm:self-auto">
              All notes
            </EditorialButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-9">
            {homeJournal.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 75}>
                <Link href={`/journal/${article.slug}`} className="group block">
                  <div className="card-photo-frame aspect-[3/2] w-full">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="card-photo-media"
                    />
                  </div>
                  <p className="type-caption mt-4">
                    {article.category} · {article.readTime}
                  </p>
                  <h3 className="type-h4 mt-1.5 text-[var(--ink)] transition-opacity duration-300 group-hover:opacity-65">
                    {article.title}
                  </h3>
                  <p className="type-small mt-2 text-[var(--body)]">{article.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 15. SPLIT FAQ ACCORDION */}
      <section className="relative z-20 bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <SplitHeading
                text="Questions we are asked most"
                as="h2"
                className="type-h2"
              />
              <LineReveal
                text="Anything else, write to us. A person answers, usually within the hour."
                startDelay={70}
                lineStepMs={50}
                durationMs={550}
                className="type-body mt-5 max-w-[380px] text-[var(--body)]"
              />
              <div className="mt-8">
                <EditorialButton href="/contact" variant="ghost">
                  Ask a question
                </EditorialButton>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <FaqAccordion items={HOME_FAQS} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 16. CLOSING FULL-BLEED SEA CTA WITH PARALLAX + CURSOR PHOTO TRAIL */}
      <div className="relative z-20">
        <SeaCtaBanner
          heading={dict.home.ctaHeading}
          body={`Rooms from $${BRAND.startingPrice} a night with breakfast. Free cancellation up to 14 days before you arrive.`}
          primaryLabel={dict.nav.checkAvailability}
          secondaryLabel={dict.hero.seeRooms}
        />
      </div>

      {/* 17. INSTAGRAM HORIZONTAL MARQUEE */}
      <section className="relative z-20 bg-[var(--paper)] py-20 md:py-28">
        <div className="container-editorial mb-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <SplitHeading text="Follow along" as="h2" className="type-h2" />
              <p className="type-small mt-3 max-w-[520px] text-[var(--body)]">
                Rooms, mornings, the pool at seven and the reef at low tide. Most days,
                from the house.
              </p>
            </div>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="link-editorial self-start sm:self-auto"
            >
              <span>{BRAND.instagramHandle}</span>
              <span className="link-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>

        <div className="marquee-shell" style={{ ["--marquee-duration" as string]: "56s" }}>
          <div className="marquee-track items-center gap-4 pr-4">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-4" aria-hidden={dup === 1}>
                {INSTAGRAM_STRIP.map((photo) => (
                  <a
                    key={`${dup}-${photo.src}`}
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group card-photo-frame block h-[220px] w-[220px] sm:h-[290px] sm:w-[290px] shrink-0"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="card-photo-media"
                    />
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
