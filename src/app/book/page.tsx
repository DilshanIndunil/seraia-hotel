import type { Metadata } from "next";
import React, { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { BookFormClient } from "@/components/BookFormClient";

export const metadata: Metadata = {
  title: "Book Direct — Check Availability",
  description:
    "Check direct room availability at Seraia Boutique Hotel in Thalpe, Galle. Lowest rate guaranteed, breakfast until eleven, and free cancellation up to 14 days before arrival.",
};

export default function BookPage() {
  return (
    <>
      <PageHeader
        title="Tell us your dates"
        lead="Send your preferred dates and room below. A person at our front desk replies within two hours during the day — no instant deposit required."
      />
      <Suspense fallback={<div className="min-h-[420px] bg-[var(--paper)]" />}>
        <BookFormClient />
      </Suspense>
    </>
  );
}
