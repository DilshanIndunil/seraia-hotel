"use client";

import React, { useMemo, useState } from "react";
import { ROOMS, type RoomCategory } from "@/data/rooms";
import { RoomCard } from "./RoomCard";
import { Reveal } from "./MotionPrimitives";

type FilterValue = "All" | RoomCategory;

export function RoomsListingClient() {
  const [category, setCategory] = useState<FilterValue>("All");

  const filtered = useMemo(() => {
    if (category === "All") return ROOMS;
    return ROOMS.filter((r) => r.category === category);
  }, [category]);

  return (
    <section className="bg-[var(--paper)] pb-24 md:pb-36">
      <div className="container-editorial">
        {/* Hairline Filter Bar matching Calma */}
        <div className="border-y border-[var(--line)] py-4 mb-12 md:mb-14 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <label
              htmlFor="room-category-filter"
              className="text-[14px] font-medium text-[var(--muted)]"
            >
              Show
            </label>
            <select
              id="room-category-filter"
              value={category}
              onChange={(e) => setCategory(e.target.value as FilterValue)}
              className="h-10 min-w-[140px] rounded-[2px] border border-[var(--line)] bg-[var(--white)] px-3 text-[14px] text-[var(--ink)] focus:outline-none focus:border-[var(--ink)]"
            >
              <option value="All">All</option>
              <option value="Room">Room</option>
              <option value="Suite">Suite</option>
              <option value="Villa">Villa</option>
            </select>

            {category !== "All" && (
              <button
                type="button"
                onClick={() => setCategory("All")}
                className="inline-flex min-h-[40px] items-center px-3 text-[14px] font-medium text-[var(--ink)] underline underline-offset-4 decoration-[var(--line-strong)] hover:decoration-[var(--ink)] cursor-pointer"
              >
                All rooms
              </button>
            )}
          </div>

          <p className="type-caption">
            Showing {filtered.length} of {ROOMS.length} ways to stay
          </p>
        </div>

        {/* 2-Column Editorial Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-9 gap-y-14">
          {filtered.map((room, idx) => (
            <Reveal key={room.slug} delay={(idx % 2) * 80}>
              <RoomCard room={room} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
