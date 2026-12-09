"use client";

import React from "react";
import Link from "next/link";

export type ButtonVariant = "primary" | "ghost" | "light" | "glass";

interface EditorialButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  size?: "md" | "sm";
  pill?: boolean;
  fullWidth?: boolean;
  className?: string;
  disabled?: boolean;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}

export function EditorialButton({
  children,
  variant = "primary",
  href,
  onClick,
  type = "button",
  size = "md",
  pill = false,
  fullWidth = false,
  className = "",
  disabled = false,
  target,
  rel,
  ariaLabel,
}: EditorialButtonProps) {
  const classes = [
    "btn-editorial",
    `btn-editorial--${variant}`,
    size === "sm" ? "btn-editorial--sm" : "",
    pill ? "btn-editorial--pill" : "",
    fullWidth ? "w-full" : "",
    disabled ? "opacity-50 pointer-events-none" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <span className="btn-roll-viewport">
      <span className="btn-roll-track">
        <span className="btn-roll-label">{children}</span>
        <span className="btn-roll-label" aria-hidden="true">
          {children}
        </span>
      </span>
    </span>
  );

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {inner}
    </button>
  );
}

export function EditorialLink({
  href,
  children,
  className = "",
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`link-editorial ${
        light ? "!text-[var(--foam)] !border-[rgba(244,241,234,0.55)] hover:!border-[var(--foam)]" : ""
      } ${className}`}
    >
      <span>{children}</span>
      <span className="link-arrow" aria-hidden="true">
        →
      </span>
    </Link>
  );
}
