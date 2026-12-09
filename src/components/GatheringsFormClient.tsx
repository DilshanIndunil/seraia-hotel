"use client";

import React, { useState } from "react";
import { EditorialButton } from "./EditorialButton";

export function GatheringsFormClient() {
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("40 to 80");
  const [occasion, setOccasion] = useState("Wedding");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="enquire" className="bg-[var(--stone)] py-24 md:py-32">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 border border-[var(--line)] bg-[var(--white)] p-6 sm:p-10">
            <h2 className="type-h3 text-[var(--ink)] mb-6">Tell us about it</h2>
            {submitted ? (
              <div className="space-y-4 py-4">
                <p className="type-eyebrow">Enquiry received</p>
                <p className="type-h4 text-[var(--ink)]">Thank you, {name}.</p>
                <p className="type-body text-[var(--body)]">
                  Anushka personally plans every wedding and whole-house gathering at
                  Seraia. She will reply to{" "}
                  <span className="text-[var(--ink)]">{email}</span> within two days with
                  available dates and seasonal menus.
                </p>
                <EditorialButton variant="ghost" onClick={() => setSubmitted(false)}>
                  Send another enquiry
                </EditorialButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="gath-date"
                      className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                    >
                      Preferred date or month
                    </label>
                    <input
                      id="gath-date"
                      type="text"
                      placeholder="e.g. February 2027"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="field-editorial"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="gath-guests"
                      className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                    >
                      Guests
                    </label>
                    <select
                      id="gath-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="field-editorial"
                    >
                      <option value="10 to 20">10 to 20</option>
                      <option value="20 to 40">20 to 40</option>
                      <option value="40 to 80">40 to 80</option>
                      <option value="The whole house">The whole house (all 22 rooms)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="gath-occasion"
                    className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                  >
                    Occasion
                  </label>
                  <select
                    id="gath-occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="field-editorial"
                  >
                    <option value="Wedding">Wedding</option>
                    <option value="Whole-house buy-out">Whole-house buy-out</option>
                    <option value="Long-table dinner">Long-table dinner</option>
                    <option value="Retreat or creative residency">
                      Retreat or creative residency
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="gath-name"
                      className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="gath-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="field-editorial"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="gath-email"
                      className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="gath-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="field-editorial"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="gath-msg"
                    className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                  >
                    Tell us a little about what you are imagining
                  </label>
                  <textarea
                    id="gath-msg"
                    placeholder="Number of nights, mood, music or dining thoughts"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="field-editorial"
                  />
                </div>

                <div className="pt-2">
                  <EditorialButton type="submit" variant="primary" fullWidth>
                    Send the enquiry
                  </EditorialButton>
                </div>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5">
            <p className="type-eyebrow mb-4">Good to know</p>
            <dl className="border-t border-[var(--line)]">
              {[
                { label: "Reply", value: "Within two days" },
                { label: "Deposit", value: "25 percent holds the date" },
                { label: "Planner", value: "Anushka runs every gathering personally" },
                { label: "Music", value: "Acoustic & courtyard music until 1am" },
                { label: "Kitchen", value: "Bespoke coastal menus by Chef Dilini" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-4 text-[15px]"
                >
                  <dt className="text-[var(--muted)]">{row.label}</dt>
                  <dd className="text-[var(--ink)] font-medium text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
