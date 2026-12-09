import React from "react";
import Link from "next/link";
import type { RoomItem } from "@/data/rooms";

export function RoomCard({
  room,
  featuredTall = false,
}: {
  room: RoomItem;
  featuredTall?: boolean;
}) {
  return (
    <Link
      href={`/rooms/${room.slug}`}
      className="dual-photo-card group h-full flex flex-col"
    >
      <div
        className={`dual-photo w-full ${
          featuredTall
            ? "aspect-[4/5] lg:aspect-auto lg:flex-1 lg:min-h-[420px]"
            : "aspect-[4/3]"
        }`}
      >
        <img
          src={room.image}
          alt={`${room.name} interior at Seraia`}
          className="dual-photo-primary"
        />
        <img
          src={room.hoverImage}
          alt={`Outside ${room.name} at Seraia`}
          className="dual-photo-secondary"
        />
      </div>

      <div className="pt-4 flex items-baseline justify-between gap-4">
        <div className="min-w-0">
          <h3
            className={`${
              featuredTall ? "type-h3" : "type-h4"
            } text-[var(--ink)] group-hover:opacity-75 transition-opacity`}
          >
            {room.name}
          </h3>
          <p className="type-caption mt-1">
            {room.category} · {room.size} · {room.guests}
          </p>
        </div>
        <div className="text-right shrink-0">
          <p
            className={`${
              featuredTall ? "text-[22px] sm:text-[26px]" : "text-[19px] sm:text-[21px]"
            } leading-none text-[var(--ink)]`}
            style={{ fontFamily: "var(--font-serif)" }}
          >
            ${room.price.toLocaleString("en-US")}
          </p>
          <p className="type-caption mt-1">per night</p>
        </div>
      </div>
    </Link>
  );
}
