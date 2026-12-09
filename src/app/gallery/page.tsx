import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/PageHeader";
import { GalleryClient } from "@/components/GalleryClient";
import { SeaCtaBanner } from "@/components/SeaCtaBanner";

export const metadata: Metadata = {
  title: "Gallery — The House, Garden & Coast",
  description:
    "Photographs of Seraia Boutique Hotel in Thalpe, Galle: coral-limed rooms, the 20-metre frangipani pool, Veranda restaurant, the limestone bathhouse and southern reef coves.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        title="The house, the garden and the coast"
        lead="Fifteen quiet views of the 1824 manor, the courtyard table, our rooms and the southern reef. Select any photograph to inspect it at full scale."
      />
      <GalleryClient />
      <SeaCtaBanner
        heading="Come and see it in person."
        body="Rooms from $230 a night with breakfast until eleven and free cancellation up to 14 days before arrival."
        primaryLabel="Check availability"
        primaryHref="/book"
        secondaryLabel="See the rooms"
        secondaryHref="/rooms"
      />
    </>
  );
}
