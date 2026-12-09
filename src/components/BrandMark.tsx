import React from "react";

interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 22, className = "" }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M5 31c9.5-5.5 19.5-6.2 28-4.5 4.8-6.4 11.4-13.2 22-18.5-7.4 8.2-11.6 15.6-14 21.6 4.4 2.2 8.8 6.4 11.2 12.2-6.8-4.2-13.4-6.4-19.6-6.2-5.6 5.6-11.6 12.6-22.4 20.4 5.8-8.8 8.6-14.4 10.6-20.4-5.4-.4-10.8-2.2-15.8-4.6Z"
      />
    </svg>
  );
}

export function BrandWordmark({
  size = 22,
  textClassName = "text-[22px] sm:text-[24px]",
  className = "",
}: {
  size?: number;
  textClassName?: string;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <BrandMark size={size} />
      <span
        className={`font-[var(--font-serif)] font-medium leading-none tracking-[-0.01em] ${textClassName}`}
        style={{ fontFamily: "var(--font-serif)" }}
      >
        Seraia
      </span>
    </span>
  );
}
