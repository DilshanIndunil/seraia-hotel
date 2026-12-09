"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BRAND, DICTIONARY } from "@/data/brand";
import { BrandMark } from "./BrandMark";
import { EditorialButton } from "./EditorialButton";
import { FooterWordmarkReveal } from "./MotionPrimitives";
import { useSite } from "./SiteContext";

const STAY_LINKS = [
  { href: "/rooms", label: "Rooms and suites" },
  { href: "/offers", label: "Offers" },
  { href: "/book", label: "Book a stay" },
  { href: "/gatherings", label: "Gatherings" },
  { href: "/gallery", label: "Gallery" },
];

const HOUSE_LINKS = [
  { href: "/dining", label: "Dining" },
  { href: "/wellness", label: "Wellness" },
  { href: "/experiences", label: "Experiences" },
  { href: "/journal", label: "Journal" },
];

const FIND_US_LINKS = [
  { href: "/about", label: "About" },
  { href: "/location", label: "Location" },
  { href: "/contact", label: "Contact" },
  { href: "/style-guide", label: "Design system" },
];

export function Footer() {
  const { locale } = useSite();
  const t = DICTIONARY[locale].footer;
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[var(--night)] text-[var(--foam)] pt-20 pb-28 md:pt-28 md:pb-12">
      <div className="container-editorial">
        {/* Top 2-Column Split: Monumental 120px Letter-by-Letter Wordmark + Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end pb-16 md:pb-20">
          <div className="lg:col-span-7">
            <Link
              href="/"
              className="group inline-flex items-baseline gap-4 text-[var(--foam)] transition-opacity duration-300 hover:opacity-80"
            >
              <BrandMark
                size={44}
                className="shrink-0 self-center hidden sm:block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1"
              />
              <FooterWordmarkReveal
                text={BRAND.name}
                className="type-footer-wordmark block"
              />
            </Link>
            <div className="mt-6 space-y-1 text-[15px] text-[var(--foam-muted)]">
              <p>{BRAND.addressLine1}</p>
              <p>{BRAND.addressLine2}</p>
              <p className="pt-1 text-[13px] tracking-[0.02em]">{BRAND.coordinates}</p>
            </div>
          </div>

          <div className="lg:col-span-5 lg:max-w-[440px] lg:ml-auto w-full">
            <h3
              className="text-[22px] sm:text-[24px] leading-[1.3] text-[var(--foam)]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              {t.newsletterTitle}
            </h3>
            <p className="mt-2 text-[14px] text-[var(--foam-muted)]">{t.newsletterDesc}</p>
            {subscribed ? (
              <div className="mt-5 rounded-[2px] border border-[var(--night-line)] bg-white/[0.04] px-4 py-3.5 text-[14px] text-[var(--foam)]">
                {t.subscribed}
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-5 flex flex-col sm:flex-row gap-2.5">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="field-dark flex-1"
                />
                <EditorialButton type="submit" variant="light" className="sm:w-auto w-full shrink-0">
                  {t.subscribe}
                </EditorialButton>
              </form>
            )}
          </div>
        </div>

        {/* Architectural Divider + 4 Equal Columns (Exact Calma 0.6 opacity hover) */}
        <div className="border-t border-[var(--night-line)] pt-14 pb-14 lg:pr-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <div>
              <p className="text-[13px] font-medium text-[var(--foam-muted)] mb-4">{t.stay}</p>
              <ul className="space-y-2.5 text-[15px]">
                {STAY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[32px] items-center text-[var(--foam)] transition-opacity duration-300 hover:opacity-60"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[13px] font-medium text-[var(--foam-muted)] mb-4">{t.theHouse}</p>
              <ul className="space-y-2.5 text-[15px]">
                {HOUSE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[32px] items-center text-[var(--foam)] transition-opacity duration-300 hover:opacity-60"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[13px] font-medium text-[var(--foam-muted)] mb-4">{t.findUs}</p>
              <ul className="space-y-2.5 text-[15px]">
                {FIND_US_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[32px] items-center text-[var(--foam)] transition-opacity duration-300 hover:opacity-60"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[32px] items-center text-[var(--foam)] transition-opacity duration-300 hover:opacity-60"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[13px] font-medium text-[var(--foam-muted)] mb-4">{t.hours}</p>
              <ul className="space-y-2.5 text-[15px] text-[var(--foam)]/85">
                {BRAND.hoursList.map((line) => (
                  <li key={line}>{line}</li>
                ))}
                <li className="pt-1">
                  <a
                    href={BRAND.phoneHref}
                    className="text-[var(--foam)] underline underline-offset-4 decoration-[var(--night-line)] hover:decoration-[var(--foam)] hover:opacity-70 transition-all duration-300"
                  >
                    {BRAND.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="border-t border-[var(--night-line)] pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[var(--foam-muted)] lg:pr-16">
          <p>{t.rights}</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[var(--foam)] transition-colors duration-300">
              {t.privacy}
            </Link>
            <Link href="/terms" className="hover:text-[var(--foam)] transition-colors duration-300">
              {t.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
