"use client";

import React, { useState } from "react";
import { BRAND, buildWhatsAppUrl } from "@/data/brand";
import type { ExperienceItem } from "@/data/experiences";
import { EditorialButton } from "./EditorialButton";

export function ExperienceRequestCard({ experience }: { experience: ExperienceItem }) {
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("2");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <aside className="border border-[var(--line)] bg-[var(--white)] p-6 sm:p-8 lg:sticky lg:top-28">
      <div className="pb-6 border-b border-[var(--line)]">
        <p
          className="text-[30px] leading-tight text-[var(--ink)]"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          {experience.price}
        </p>
        <dl className="mt-4 space-y-2 text-[14px]">
          <div className="flex justify-between gap-4">
            <dt className="text-[var(--muted)]">Duration</dt>
            <dd className="text-[var(--ink)] font-medium">{experience.duration}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[var(--muted)]">Season</dt>
            <dd className="text-[var(--ink)] font-medium text-right">{experience.season}</dd>
          </div>
        </dl>
      </div>

      {submitted ? (
        <div className="mt-6 space-y-4">
          <p className="type-h4 text-[var(--ink)]">Request received</p>
          <p className="type-small text-[var(--body)]">
            Thank you, {name}. Our front desk will confirm your place for{" "}
            <strong className="text-[var(--ink)]">{experience.title}</strong> ({guests}{" "}
            {Number(guests) === 1 ? "guest" : "guests"}) shortly.
          </p>
          <EditorialButton
            href={buildWhatsAppUrl(
              `Hello Seraia, I would like to arrange "${experience.title}" for ${guests} guests${date ? ` on ${date}` : ""}.`
            )}
            target="_blank"
            rel="noreferrer"
            variant="ghost"
            fullWidth
          >
            Continue on WhatsApp
          </EditorialButton>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="exp-date"
              className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
            >
              Preferred date
            </label>
            <input
              id="exp-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="field-editorial"
            />
          </div>
          <div>
            <label
              htmlFor="exp-guests"
              className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
            >
              Guests
            </label>
            <select
              id="exp-guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="field-editorial"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={String(n)}>
                  {n} {n === 1 ? "guest" : "guests"}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="exp-name"
              className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
            >
              Name
            </label>
            <input
              id="exp-name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="field-editorial"
            />
          </div>
          <div>
            <label
              htmlFor="exp-email"
              className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
            >
              Email
            </label>
            <input
              id="exp-email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field-editorial"
            />
          </div>
          <div className="pt-2">
            <EditorialButton type="submit" variant="primary" fullWidth>
              Request a place
            </EditorialButton>
          </div>
          <p className="type-caption text-center">
            Or message our desk directly at {BRAND.phoneDisplay}.
          </p>
        </form>
      )}
    </aside>
  );
}
