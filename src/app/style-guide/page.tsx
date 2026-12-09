import type { Metadata } from "next";
import React from "react";
import { HOME_FAQS } from "@/data/brand";
import { PageHeader } from "@/components/PageHeader";
import { BrandMark, BrandWordmark } from "@/components/BrandMark";
import { EditorialButton, EditorialLink } from "@/components/EditorialButton";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Style Guide — Design System",
  description:
    "Live documentation of Seraia's architectural color tokens (Light & Dark), Sentient + Albert Sans typography scale, button variants and UI components.",
};

const COLOR_TOKENS = [
  { name: "Paper", varName: "--paper", role: "Primary page ground", light: "#FAF8F4", dark: "#131110" },
  { name: "Stone", varName: "--stone", role: "Secondary section ground", light: "#F0ECE4", dark: "#1B1816" },
  { name: "White", varName: "--white", role: "Elevated cards & forms", light: "#FFFFFF", dark: "#211E1B" },
  { name: "Line", varName: "--line", role: "Hairline borders & dividers", light: "#E3DDD2", dark: "#2E2A26" },
  { name: "Line Strong", varName: "--line-strong", role: "Ghost borders & accents", light: "#C9C1B3", dark: "#423C36" },
  { name: "Ink", varName: "--ink", role: "Headings & primary buttons", light: "#1E1B18", dark: "#F3F0EA" },
  { name: "Body", varName: "--body", role: "Editorial paragraph text", light: "#4B4640", dark: "#BEB8AE" },
  { name: "Muted", varName: "--muted", role: "Eyebrows, captions & labels", light: "#827B72", dark: "#878077" },
  { name: "Brass Accent", varName: "--accent", role: "Subtle progress & focus glint", light: "#9A7448", dark: "#C59B68" },
  { name: "Night", varName: "--night", role: "Always-dark footer & bands", light: "#161412", dark: "#0C0B0A" },
  { name: "Foam", varName: "--foam", role: "Text on dark & hero imagery", light: "#F3F0EA", dark: "#F3F0EA" },
  { name: "Foam Muted", varName: "--foam-muted", role: "Muted labels on dark surfaces", light: "#A8A197", dark: "#A8A197" },
] as const;

export default function StyleGuidePage() {
  return (
    <>
      <PageHeader
        eyebrow="Design System"
        title="Style guide"
        lead="Every color token, typographic preset, roll-up button variant and brand mark powering Seraia across Light and Dark appearances. Toggle the Moon/Sun icon in the header to test both themes live."
      />

      <section className="bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial space-y-24">
          <div>
            <p className="type-eyebrow mb-6">01 · Color Tokens (Light & Dark Modes)</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {COLOR_TOKENS.map((swatch) => (
                <div
                  key={swatch.name}
                  className="border border-[var(--line)] bg-[var(--white)] overflow-hidden"
                >
                  <div
                    className="h-24 w-full border-b border-[var(--line)]"
                    style={{ backgroundColor: `var(${swatch.varName})` }}
                  />
                  <div className="p-4">
                    <p className="text-[15px] font-medium text-[var(--ink)]">{swatch.name}</p>
                    <p className="type-caption mt-0.5">{swatch.role}</p>
                    <p className="mt-2 font-mono text-[11px] text-[var(--muted)]">
                      Light {swatch.light} · Dark {swatch.dark}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="type-eyebrow mb-6">02 · Typography (Sentient + Albert Sans)</p>
            <div className="border-t border-[var(--line)] divide-y divide-[var(--line)]">
              <div className="py-6">
                <p className="type-caption mb-2">Display · Sentient 100px / 46px</p>
                <p className="type-display text-[var(--ink)]">
                  Coral-<em className="italic">limed</em> Rooms
                </p>
              </div>
              <div className="py-6">
                <p className="type-caption mb-2">Heading 1 · Sentient 72px / 40px</p>
                <p className="type-h1 text-[var(--ink)]">Rooms, suites and villas</p>
              </div>
              <div className="py-6">
                <p className="type-caption mb-2">Heading 2 · Sentient 52px / 30px</p>
                <p className="type-h2 text-[var(--ink)]">A quiet house above the reef.</p>
              </div>
              <div className="py-6">
                <p className="type-caption mb-2">Pull Quote · Sentient 42px / 24px</p>
                <p className="type-quote text-[var(--ink)]">
                  Restored in coral lime, local stone and Burma teak.
                </p>
              </div>
              <div className="py-6">
                <p className="type-caption mb-2">Heading 3 · Sentient 32px / 24px</p>
                <p className="type-h3 text-[var(--ink)]">Sailing to the southern reefs</p>
              </div>
              <div className="py-6">
                <p className="type-caption mb-2">Heading 4 · Sentient 24px / 20px</p>
                <p className="type-h4 text-[var(--ink)]">Breakfast until 11</p>
              </div>
              <div className="py-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <p className="type-caption mb-2">Lead · Albert Sans 20px</p>
                  <p className="type-lead text-[var(--body)]">
                    Twenty-two rooms in a coastal manor from 1824, twelve minutes from
                    Galle Fort.
                  </p>
                </div>
                <div>
                  <p className="type-caption mb-2">Body · Albert Sans 17px</p>
                  <p className="type-body text-[var(--body)]">
                    Line-caught fish from Galle harbour, vegetables from our garden and
                    bread from the wood oven.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="type-eyebrow mb-6">
              03 · Slot-Machine Roll-Up Buttons & Editorial Links
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="border border-[var(--line)] bg-[var(--white)] p-8 space-y-6">
                <p className="type-caption">Light / Paper Surface Variants</p>
                <div className="flex flex-wrap items-center gap-4">
                  <EditorialButton variant="primary">Primary CTA</EditorialButton>
                  <EditorialButton variant="ghost">Ghost CTA</EditorialButton>
                  <EditorialLink href="/rooms">Editorial link</EditorialLink>
                </div>
              </div>
              <div className="bg-[var(--night)] p-8 space-y-6 text-[var(--foam)]">
                <p className="text-[13px] text-[var(--foam-muted)]">
                  Dark / Photography Surface Variants
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <EditorialButton variant="light">Light CTA</EditorialButton>
                  <EditorialButton variant="glass">Glass CTA</EditorialButton>
                  <EditorialLink href="/rooms" light>
                    Editorial link
                  </EditorialLink>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="type-eyebrow mb-6">04 · Brand Marks</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="border border-[var(--line)] bg-[var(--white)] p-10 flex items-center justify-between text-[var(--ink)]">
                <BrandWordmark size={26} textClassName="text-[28px]" />
                <BrandMark size={36} />
              </div>
              <div className="bg-[var(--night)] p-10 flex items-center justify-between text-[var(--foam)]">
                <BrandWordmark size={26} textClassName="text-[28px]" />
                <BrandMark size={36} />
              </div>
            </div>
          </div>

          <div>
            <p className="type-eyebrow mb-6">05 · FAQ Accordion</p>
            <div className="max-w-[760px]">
              <FaqAccordion items={HOME_FAQS.slice(0, 3)} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
