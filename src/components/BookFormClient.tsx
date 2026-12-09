"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/data/brand";
import { ROOMS } from "@/data/rooms";
import { OFFERS } from "@/data/offers";
import { EditorialButton } from "./EditorialButton";

export function BookFormClient() {
  const searchParams = useSearchParams();
  const initialRoom = searchParams.get("room") ?? "any";
  const initialOffer = searchParams.get("offer") ?? "";
  const initialCheckIn = searchParams.get("checkin") ?? "";
  const initialCheckOut = searchParams.get("checkout") ?? "";
  const initialGuests = searchParams.get("guests") ?? "2";

  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);
  const [roomSlug, setRoomSlug] = useState(initialRoom);
  const [offerSlug, setOfferSlug] = useState(initialOffer);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedRoom = useMemo(
    () => ROOMS.find((r) => r.slug === roomSlug),
    [roomSlug]
  );

  const selectedOffer = useMemo(
    () => OFFERS.find((o) => o.slug === offerSlug),
    [offerSlug]
  );

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const diff =
      (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
      (1000 * 60 * 60 * 24);
    return Number.isFinite(diff) && diff > 0 ? Math.round(diff) : 0;
  }, [checkIn, checkOut]);

  const estimatedTotal = useMemo(() => {
    if (!nights) return null;
    const rate = selectedRoom?.price ?? BRAND.startingPrice;
    return nights * rate;
  }, [nights, selectedRoom]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const whatsappSummary = `Hello Seraia, I would like to check availability for ${
    selectedRoom ? selectedRoom.name : "any suitable room"
  }${checkIn ? ` from ${checkIn}` : ""}${checkOut ? ` to ${checkOut}` : ""} for ${guests} guests${
    selectedOffer ? ` (Offer: ${selectedOffer.title})` : ""
  }. Name: ${name || "Guest"}.`;

  return (
    <section className="bg-[var(--paper)] pb-24 md:pb-36">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 58%: Elevated Bordered Form Card */}
          <div className="lg:col-span-7 border border-[var(--line)] bg-[var(--white)] p-6 sm:p-10">
            {submitted ? (
              <div className="py-6 space-y-5">
                <p className="type-eyebrow">Availability request received</p>
                <h2 className="type-h2 text-[var(--ink)]">
                  Thank you, {name}. We are checking the house diary.
                </h2>
                <p className="type-body text-[var(--body)]">
                  Anushka or a member of reception will reply personally to{" "}
                  <strong className="text-[var(--ink)]">{email}</strong> within two hours
                  during Sri Lanka daytime ({BRAND.hours.reception}). No payment has been
                  taken.
                </p>
                <div className="border-t border-[var(--line)] pt-5 space-y-2 text-[14px]">
                  <p>
                    <span className="text-[var(--muted)]">Room preference:</span>{" "}
                    <span className="text-[var(--ink)] font-medium">
                      {selectedRoom ? selectedRoom.name : "Any available room"}
                    </span>
                  </p>
                  {checkIn && checkOut && (
                    <p>
                      <span className="text-[var(--muted)]">Dates:</span>{" "}
                      <span className="text-[var(--ink)] font-medium">
                        {checkIn} → {checkOut} ({nights > 0 ? `${nights} nights` : "flexible"})
                      </span>
                    </p>
                  )}
                  <p>
                    <span className="text-[var(--muted)]">Guests:</span>{" "}
                    <span className="text-[var(--ink)] font-medium">{guests}</span>
                  </p>
                  {selectedOffer && (
                    <p>
                      <span className="text-[var(--muted)]">Offer applied:</span>{" "}
                      <span className="text-[var(--ink)] font-medium">
                        {selectedOffer.title}
                      </span>
                    </p>
                  )}
                </div>
                <div className="pt-4 flex flex-col sm:flex-row gap-3">
                  <EditorialButton
                    href={buildWhatsAppUrl(whatsappSummary)}
                    target="_blank"
                    rel="noreferrer"
                    variant="primary"
                  >
                    Message us on WhatsApp
                  </EditorialButton>
                  <EditorialButton
                    onClick={() => setSubmitted(false)}
                    variant="ghost"
                  >
                    Modify request
                  </EditorialButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="book-checkin"
                      className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                    >
                      Check-in
                    </label>
                    <input
                      id="book-checkin"
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="field-editorial"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="book-checkout"
                      className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                    >
                      Check-out
                    </label>
                    <input
                      id="book-checkout"
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="field-editorial"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="book-guests"
                      className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                    >
                      Guests
                    </label>
                    <select
                      id="book-guests"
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
                      htmlFor="book-room"
                      className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                    >
                      Room
                    </label>
                    <select
                      id="book-room"
                      value={roomSlug}
                      onChange={(e) => setRoomSlug(e.target.value)}
                      className="field-editorial"
                    >
                      <option value="any">Any room (from $230/night)</option>
                      {ROOMS.map((r) => (
                        <option key={r.slug} value={r.slug}>
                          {r.name} — ${r.price}/night
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="book-offer"
                    className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                  >
                    Seasonal offer (optional)
                  </label>
                  <select
                    id="book-offer"
                    value={offerSlug}
                    onChange={(e) => setOfferSlug(e.target.value)}
                    className="field-editorial"
                  >
                    <option value="">Standard best direct rate</option>
                    {OFFERS.map((o) => (
                      <option key={o.slug} value={o.slug}>
                        {o.title} — {o.perkLabel}
                      </option>
                    ))}
                  </select>
                </div>

                {estimatedTotal !== null && (
                  <div className="border border-[var(--line)] bg-[var(--stone)] px-4 py-3.5 flex flex-wrap items-baseline justify-between gap-2 text-[14px]">
                    <span className="text-[var(--body)]">
                      Estimated direct stay ({nights}{" "}
                      {nights === 1 ? "night" : "nights"},{" "}
                      {selectedRoom ? selectedRoom.name : "starting rate"})
                    </span>
                    <span
                      className="text-[22px] text-[var(--ink)]"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      from ${estimatedTotal.toLocaleString("en-US")}
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="book-name"
                      className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="book-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="field-editorial"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="book-email"
                      className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="book-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="field-editorial"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="book-phone"
                    className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                  >
                    Phone or WhatsApp (optional)
                  </label>
                  <input
                    id="book-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+94 77 000 0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="field-editorial"
                  />
                </div>

                <div>
                  <label
                    htmlFor="book-notes"
                    className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                  >
                    Anything we should know
                  </label>
                  <textarea
                    id="book-notes"
                    rows={4}
                    placeholder="Arrival time, airport car, dietary notes or a quiet celebration"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="field-editorial"
                  />
                </div>

                <div className="pt-2 space-y-3">
                  <EditorialButton type="submit" variant="primary" fullWidth>
                    Check availability
                  </EditorialButton>
                  <p className="type-caption text-center">
                    No card required now. We reply within two hours during reception hours
                    with exact availability and total direct price.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right 34%: Good to know & Why book direct */}
          <aside className="lg:col-span-5 space-y-12">
            <div>
              <p className="type-eyebrow mb-4">Good to know</p>
              <dl className="border-t border-[var(--line)]">
                {[
                  { label: "Check-in", value: BRAND.hours.checkIn },
                  { label: "Check-out", value: BRAND.hours.checkOut },
                  { label: "Breakfast", value: "Included, 7.30 to 11 daily" },
                  { label: "Cancellation", value: BRAND.hours.cancellation },
                  { label: "Minimum stay", value: BRAND.hours.minimumStay },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-3.5 text-[15px]"
                  >
                    <dt className="text-[var(--muted)]">{row.label}</dt>
                    <dd className="text-[var(--ink)] font-medium text-right">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <p className="type-eyebrow mb-4">Why book direct</p>
              <ul className="space-y-3.5 text-[15px] text-[var(--body)]">
                {[
                  "Lowest nightly rate guaranteed — never lower on booking portals",
                  "One complimentary date change up to 14 days before arrival",
                  "First-evening botanical sunset drink at The Salt Pergola",
                  "Direct replies from Anushka and our front desk in Thalpe",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      className="h-4 w-4 mt-1 shrink-0 text-[var(--ink)]"
                      strokeWidth={1.6}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--line)] pt-6 space-y-1">
              <p className="type-caption">Prefer to speak with us?</p>
              <a
                href={BRAND.phoneHref}
                className="block type-h4 text-[var(--ink)] hover:opacity-75 transition-opacity"
              >
                {BRAND.phoneDisplay}
              </a>
              <p className="type-caption">Reception {BRAND.hours.reception} (IST)</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
