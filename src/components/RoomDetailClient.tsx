"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import type { RoomItem } from "@/data/rooms";
import { EditorialButton, EditorialLink } from "./EditorialButton";
import { LightboxModal } from "./LightboxModal";

export function RoomDetailClient({ room }: { room: RoomItem }) {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(String(Math.min(2, room.maxGuests)));
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const slides = room.gallery.map((src, i) => ({
    src,
    caption:
      i === 0
        ? `${room.name} — interior view`
        : i === 1
          ? `${room.name} — veranda and surroundings`
          : `${room.name} — house details at Seraia`,
  }));

  const handleBookingJump = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("room", room.slug);
    if (checkIn) params.set("checkin", checkIn);
    if (checkOut) params.set("checkout", checkOut);
    params.set("guests", guests);
    router.push(`/book?${params.toString()}`);
  };

  return (
    <section className="bg-[var(--paper)] pb-24 md:pb-36">
      <div className="container-editorial">
        {/* 3-Image Asymmetric Editorial Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-16 md:mb-20">
          <button
            type="button"
            onClick={() => setLightboxIdx(0)}
            className="lg:col-span-8 aspect-[16/10] overflow-hidden bg-[var(--stone)] cursor-zoom-in group text-left"
            aria-label={`Open ${room.name} primary photograph`}
          >
            <img
              src={room.gallery[0]}
              alt={`${room.name} primary view`}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </button>

          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
            <button
              type="button"
              onClick={() => setLightboxIdx(1)}
              className="aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden bg-[var(--stone)] cursor-zoom-in group text-left"
              aria-label={`Open ${room.name} exterior photograph`}
            >
              <img
                src={room.gallery[1]}
                alt={`${room.name} terrace view`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </button>
            <button
              type="button"
              onClick={() => setLightboxIdx(2)}
              className="aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden bg-[var(--stone)] cursor-zoom-in group text-left"
              aria-label={`Open ${room.name} house detail photograph`}
            >
              <img
                src={room.gallery[2]}
                alt={`${room.name} house detail`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </button>
          </div>
        </div>

        {/* 62% / 32% Split: Narrative + Specs Left, Sticky White Booking Card Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-14">
            {/* The Room Story */}
            <div>
              <p className="type-eyebrow mb-4">The room</p>
              <div className="space-y-5">
                {room.story.map((p, idx) => (
                  <p key={idx} className="type-body text-[var(--body)]">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* At a Glance */}
            <div>
              <p className="type-eyebrow mb-4">At a glance</p>
              <dl className="border-t border-[var(--line)]">
                {[
                  { label: "Size", value: room.size },
                  { label: "Sleeps", value: `Up to ${room.guests}` },
                  { label: "Bed", value: room.bed },
                  { label: "View", value: room.view },
                  { label: "Type", value: room.category },
                ].map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-3.5 text-[15px]"
                  >
                    <dt className="text-[var(--muted)]">{spec.label}</dt>
                    <dd className="text-[var(--ink)] font-medium text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* In the Room Amenities */}
            <div>
              <p className="type-eyebrow mb-4">In the room</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-[15px] text-[var(--body)]">
                {room.amenities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[var(--ink)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Other Ways to Stay */}
            <div className="pt-4 border-t border-[var(--line)]">
              <p className="type-eyebrow mb-4">Other ways to stay</p>
              <div className="flex flex-wrap items-center gap-8">
                <EditorialLink href="/rooms">All rooms</EditorialLink>
                <EditorialLink href="/offers">Seasonal offers</EditorialLink>
              </div>
            </div>
          </div>

          {/* Sticky White Booking Card */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="border border-[var(--line)] bg-[var(--white)] p-6 sm:p-8">
              <div className="pb-6 border-b border-[var(--line)]">
                <p className="type-caption">Direct nightly rate</p>
                <p className="mt-1 flex items-baseline gap-2">
                  <span
                    className="text-[36px] leading-none text-[var(--ink)]"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    from ${room.price.toLocaleString("en-US")}
                  </span>
                  <span className="type-small text-[var(--muted)]">per night</span>
                </p>
                <p className="type-caption mt-3">
                  Includes breakfast until 11, pool, bicycles, beach kit and free
                  cancellation up to 14 days before arrival.
                </p>
              </div>

              <form onSubmit={handleBookingJump} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="room-checkin"
                      className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                    >
                      Check-in
                    </label>
                    <input
                      id="room-checkin"
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="field-editorial"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="room-checkout"
                      className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                    >
                      Check-out
                    </label>
                    <input
                      id="room-checkout"
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="field-editorial"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="room-guests"
                    className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                  >
                    Guests
                  </label>
                  <select
                    id="room-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="field-editorial"
                  >
                    {Array.from({ length: room.maxGuests }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={String(n)}>
                        {n} {n === 1 ? "guest" : "guests"}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-2">
                  <EditorialButton type="submit" variant="primary" fullWidth>
                    Check availability
                  </EditorialButton>
                </div>

                <p className="type-caption text-center pt-1">
                  No payment now. We confirm within two hours in the day.
                </p>
              </form>
            </div>
          </aside>
        </div>
      </div>

      <LightboxModal
        slides={slides}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </section>
  );
}
