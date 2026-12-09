import type { Metadata } from "next";
import React from "react";
import { EditorialButton } from "@/components/EditorialButton";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found at Seraia Boutique Hotel.",
};

export default function NotFound() {
  return (
    <section className="min-h-[82svh] bg-[var(--paper)] flex items-center pt-32 pb-24">
      <div className="container-editorial">
        <div className="max-w-[660px]">
          <p className="type-eyebrow mb-4">404 · Not found</p>
          <h1 className="type-h1 text-[var(--ink)]">
            This page has gone to the reef.
          </h1>
          <p className="type-lead mt-6 text-[var(--body)]">
            The link you followed may have moved or drifted out with the tide. Come back
            to the house and we will point you in the right direction.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <EditorialButton href="/" variant="primary" className="w-full sm:w-auto">
              Back to the house
            </EditorialButton>
            <EditorialButton href="/rooms" variant="ghost" className="w-full sm:w-auto">
              See the rooms
            </EditorialButton>
          </div>
        </div>
      </div>
    </section>
  );
}
