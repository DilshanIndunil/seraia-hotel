import type { Metadata } from "next";
import React from "react";
import { BRAND } from "@/data/brand";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Terms of Stay",
  description: `Booking, cancellation, check-in and house policies for ${BRAND.name} Boutique Hotel in Galle, Sri Lanka.`,
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Last updated · 2026"
        title="Terms of stay"
        lead="Clear, fair house terms — written without fine print so you know exactly where you stand before travelling."
      />
      <section className="bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="max-w-[700px] space-y-10 border-t border-[var(--line)] pt-10">
            {[
              {
                h: "Rates & what is included",
                p: "All nightly rates are quoted in US dollars per room and include cooked-to-order breakfast until 11am, access to the 20-metre salt-water pool, cream bicycles, reef kit, fibre wifi and all local government taxes.",
              },
              {
                h: "Cancellation & date changes",
                p: "Direct reservations may be cancelled free of charge up to 14 days before arrival (30 days for Peak Festive dates between 20 December and 10 January). Every direct booking also includes one complimentary date change up to 14 days before arrival, subject to availability.",
              },
              {
                h: "Check-in & check-out",
                p: `Rooms are ready ${BRAND.hours.checkIn} and check-out is ${BRAND.hours.checkOut}. Early arrivals and late departures are always welcome to use the pool, showers and courtyard while we look after your bags.`,
              },
              {
                h: "Children & quiet hours",
                p: "Children of all ages are warmly welcomed in Pool Villa, The Manor House and Ocean Suites; children aged eight and above are welcome in all room categories. To preserve the calm of the house, we keep common terraces quiet after 10.30pm.",
              },
              {
                h: "Gatherings & buy-outs",
                p: "Whole-house buy-outs and weddings require a 25% deposit upon date confirmation, with bespoke payment and cancellation terms agreed in writing with Anushka.",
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
