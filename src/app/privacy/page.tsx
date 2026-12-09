import type { Metadata } from "next";
import React from "react";
import { BRAND } from "@/data/brand";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${BRAND.name} handles booking enquiries, seasonal letters and guest privacy.`,
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Last updated · 2026"
        title="Privacy policy"
        lead="Plain English on what details we keep when you book a room, join our seasonal letter or write to the desk."
      />
      <section className="bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="max-w-[700px] space-y-10 border-t border-[var(--line)] pt-10">
            {[
              {
                h: "What we collect",
                p: "Only the information you choose to share when enquiring about a stay, reserving a table at Veranda, requesting a transfer or subscribing to our quarterly letter: your name, email address, phone number and stay preferences.",
              },
              {
                h: "How we use it",
                p: "We use your details solely to confirm reservations, arrange local transfers or experiences you have asked for, and send seasonal house letters if you opted in. We never sell, rent or share guest lists with third-party marketers.",
              },
              {
                h: "Cookies & theme preference",
                p: "We store only your chosen display preference (light or dark appearance and language toggle) locally in your browser so pages stay consistent between visits.",
              },
              {
                h: "Questions or removal requests",
                p: `Write to us at ${BRAND.email} at any time to see what records we hold or ask us to delete them completely.`,
              },
            ].map((item) => (
              <div key={item.h}>
                <h2 className="type-h4 text-[var(--ink)]">{item.h}</h2>
                <p className="type-body mt-3 text-[var(--body)]">{item.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
