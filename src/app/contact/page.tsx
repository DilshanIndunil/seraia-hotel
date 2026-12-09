import type { Metadata } from "next";
import React, { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { ContactFormClient } from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact — Write to Reception",
  description:
    "Contact Seraia Boutique Hotel in Thalpe, Galle for dinner reservations at Veranda, bathhouse treatments, private airport transfers, or general questions.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Write to us"
        lead="Tables at Veranda, bathhouse treatments, airport cars or which room suits your group best. A person at our desk replies, usually within the hour."
      />
      <Suspense fallback={<div className="min-h-[420px] bg-[var(--paper)]" />}>
        <ContactFormClient />
      </Suspense>
    </>
  );
}
