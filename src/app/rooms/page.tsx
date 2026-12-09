import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/PageHeader";
import { RoomsListingClient } from "@/components/RoomsListingClient";
import { SeaCtaBanner } from "@/components/SeaCtaBanner";

export const metadata: Metadata = {
  title: "Rooms, Suites & Villas",
  description:
    "Eight distinct ways to sleep at Seraia — from quiet courtyard rooms to ocean suites and standalone walled pool villas. From $230 a night with breakfast.",
};

export default function RoomsPage() {
  return (
    <>
      <PageHeader
        title="Rooms, suites and villas"
        lead="Twenty-two rooms across eight distinct types, all restored in coral lime, honed sandstone and aged Burma teak. Every stay includes breakfast until eleven."
      />
      <RoomsListingClient />
      <SeaCtaBanner
        heading="Not sure which room?"
        body="Tell us who is coming and what you like to do in the day. We will suggest one."
        primaryLabel="Write to us"
        primaryHref="/contact"
        secondaryLabel="Check availability"
        secondaryHref="/book"
      />
    </>
  );
}
