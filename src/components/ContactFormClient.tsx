"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { BRAND, buildWhatsAppUrl } from "@/data/brand";
import { EditorialButton } from "./EditorialButton";

const TOPIC_MAP: Record<string, string> = {
  table: "A table at Veranda",
  treatment: "A bathhouse treatment",
  transfer: "An airport transfer",
  gathering: "A wedding or gathering",
  press: "Press",
};

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const topicKey = searchParams.get("topic") ?? "";

  const [about, setAbout] = useState(TOPIC_MAP[topicKey] ?? "A table at Veranda");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <section className="bg-[var(--paper)] pb-24 md:pb-36">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Direct Contact Details + Map */}
          <div className="lg:col-span-5 space-y-10">
            <dl className="border-t border-[var(--line)]">
              <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-4 text-[15px]">
                <dt className="text-[var(--muted)]">Email</dt>
                <dd>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="text-[var(--ink)] font-medium hover:opacity-75"
                  >
                    {BRAND.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-4 text-[15px]">
                <dt className="text-[var(--muted)]">Phone</dt>
                <dd>
                  <a
                    href={BRAND.phoneHref}
                    className="text-[var(--ink)] font-medium hover:opacity-75"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-4 text-[15px]">
                <dt className="text-[var(--muted)]">WhatsApp</dt>
                <dd>
                  <a
                    href={buildWhatsAppUrl("Hello Seraia, I have a question about the house.")}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--ink)] font-medium underline underline-offset-4 decoration-[var(--line-strong)] hover:decoration-[var(--ink)]"
                  >
                    Message reception
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-4 text-[15px]">
                <dt className="text-[var(--muted)]">Reception</dt>
                <dd className="text-[var(--ink)] font-medium">{BRAND.hours.reception}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[var(--line)] py-4 text-[15px]">
                <dt className="text-[var(--muted)]">Address</dt>
                <dd className="text-[var(--ink)] font-medium sm:text-right">
                  {BRAND.addressLines[0]}
                  <br />
                  {BRAND.addressLines[1]}
                </dd>
              </div>
            </dl>

            <div className="w-full h-[280px] sm:h-[320px] border border-[var(--line)] bg-[var(--stone)] overflow-hidden">
              <iframe
                title="Seraia Boutique Hotel location in Thalpe, Galle"
                src={BRAND.mapEmbedUrl}
                className="h-full w-full border-0 grayscale-[20%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7 border border-[var(--line)] bg-[var(--white)] p-6 sm:p-10">
            {sent ? (
              <div className="py-8 space-y-5">
                <p className="type-eyebrow">Message sent</p>
                <h2 className="type-h2 text-[var(--ink)]">
                  Thank you, {name}. A person will answer shortly.
                </h2>
                <p className="type-body text-[var(--body)]">
                  We have received your note regarding{" "}
                  <strong className="text-[var(--ink)]">{about.toLowerCase()}</strong> and
                  will write back to {email} usually within the hour.
                </p>
                <EditorialButton onClick={() => setSent(false)} variant="ghost">
                  Send another note
                </EditorialButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-about"
                    className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                  >
                    About
                  </label>
                  <select
                    id="contact-about"
                    value={about}
                    onChange={(e) => setAbout(e.target.value)}
                    className="field-editorial"
                  >
                    <option value="A table at Veranda">A table at Veranda</option>
                    <option value="A bathhouse treatment">A bathhouse treatment</option>
                    <option value="An airport transfer">An airport transfer</option>
                    <option value="A wedding or gathering">A wedding or gathering</option>
                    <option value="Press">Press</option>
                    <option value="Something else">Something else</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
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
                      htmlFor="contact-email"
                      className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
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
                    htmlFor="contact-message"
                    className="block text-[13px] font-medium text-[var(--muted)] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    placeholder="Dates, party size or anything you would like to ask"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="field-editorial"
                  />
                </div>

                <div className="pt-2">
                  <EditorialButton type="submit" variant="primary" fullWidth>
                    Send message
                  </EditorialButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
