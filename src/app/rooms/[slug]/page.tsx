import type { Metadata } from "next";
import React from "react";
import { notFound } from "next/navigation";
import { ROOMS, getRoomBySlug } from "@/data/rooms";
import { PageHeader } from "@/components/PageHeader";
import { RoomDetailClient } from "@/components/RoomDetailClient";
import { SeaCtaBanner } from "@/components/SeaCtaBanner";

export function generateStaticParams() {
  return ROOMS.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) return { title: "Room not found" };
  return {
    title: `${room.name} (${room.category})`,
    description: `${room.tagline} ${room.size}, sleeps ${room.guests}. From $${room.price} per night with breakfast.`,
  };
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) notFound();

  return (
    <>
      <PageHeader
        backHref="/rooms"
        backLabel="All rooms"
        eyebrow={room.category}
        title={room.name}
        lead={room.tagline}
      />
      <RoomDetailClient room={room} />
      <SeaCtaBanner
        heading="Come and slow down."
        body={`The ${room.name} starts from $${room.price.toLocaleString("en-US")} a night with breakfast and free cancellation up to 14 days before arrival.`}
        primaryLabel="Book this room"
        primaryHref={`/book?room=${room.slug}`}
        secondaryLabel="All rooms"
        secondaryHref="/rooms"
      />
    </>
  );
}
