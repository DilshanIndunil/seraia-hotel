import React from "react";
import Link from "next/link";
import { SplitHeading } from "./MotionPrimitives";

interface PageHeaderProps {
  title: string;
  lead?: string;
  eyebrow?: string;
  backHref?: string;
  backLabel?: string;
  meta?: string;
}

export function PageHeader({
  title,
  lead,
  eyebrow,
  backHref,
  backLabel,
  meta,
}: PageHeaderProps) {
  return (
    <section className="bg-[var(--paper)] pt-32 pb-12 md:pt-44 md:pb-16">
      <div className="container-editorial">
        <div className="max-w-[820px]">
          {backHref && backLabel && (
            <Link
              href={backHref}
              className="inline-flex min-h-[40px] items-center gap-2 text-[14px] font-medium text-[var(--muted)] hover:text-[var(--ink)] transition-colors mb-5"
            >
              <span aria-hidden="true">←</span>
              <span>{backLabel}</span>
            </Link>
          )}
          {eyebrow && <p className="type-eyebrow mb-3">{eyebrow}</p>}
          <SplitHeading text={title} as="h1" className="type-h1" immediate />
          {lead && (
            <p className="type-lead mt-5 max-w-[660px] text-[var(--body)]">{lead}</p>
          )}
          {meta && <p className="type-caption mt-4">{meta}</p>}
        </div>
      </div>
    </section>
  );
}
