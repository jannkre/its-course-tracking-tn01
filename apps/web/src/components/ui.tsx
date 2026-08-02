/**
 * Small presentational building blocks shared across pages, styled to the
 * it-schulungen.com corporate design (see tokens in src/index.css).
 *
 * Buttons are exposed as a `buttonClass` helper so both real <button>s and
 * router <Link>s can share the same look without duplicating class strings.
 */
import type { ReactNode } from "react";
import type { CourseLevel } from "@its/shared";
import { Link } from "react-router-dom";

export type ButtonVariant =
  | "primary" // orange – main call to action (e.g. "Anfragen")
  | "book" // green – booking / enrolment action ("Buchen")
  | "secondary" // solid blue – secondary actions, wishlist
  | "outline" // blue outline – tertiary actions
  | "ghost"; // borderless blue – low-emphasis actions

const buttonVariant: Record<ButtonVariant, string> = {
  primary:
    "border border-brand-orange bg-brand-orange text-white hover:bg-brand-orange-dark",
  book: "border border-brand-green bg-brand-green text-white hover:bg-brand-green-dark",
  secondary:
    "border border-brand-blue bg-brand-blue text-white hover:bg-brand-blue-light",
  outline: "border border-brand-blue text-brand-blue hover:bg-accent-soft",
  ghost: "border border-transparent text-brand-blue hover:bg-accent-soft",
};

/** Shared button styling; compose with a variant and extra classes. */
export function buttonClass(
  variant: ButtonVariant = "primary",
  extra = "",
): string {
  return `inline-flex items-center justify-center gap-1 rounded-xs px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-brand-blue ${buttonVariant[variant]} ${extra}`;
}

/** Level → badge color, aligned to the corporate palette. */
export const levelBadgeClass: Record<CourseLevel, string> = {
  BEGINNER: "bg-brand-green/15 text-brand-green-dark",
  INTERMEDIATE: "bg-brand-orange/15 text-brand-orange-dark",
  ADVANCED: "bg-brand-red/15 text-brand-red",
};

type BadgeProps = {
  children: ReactNode;
  className?: string;
};

/** Small square-ish status pill. */
export function Badge({ children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-block rounded-xs px-2 py-0.5 text-xs font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

type CardProps = {
  children: ReactNode;
  className?: string;
};

/** White boxy panel with a thin border, matching the target's flat cards. */
export function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`rounded-xs border border-line bg-surface ${className}`}>
      {children}
    </div>
  );
}

type SectionBarProps = {
  children: ReactNode;
  className?: string;
};

/** Blue section-header bar with white text, as used across it-schulungen.com. */
export function SectionBar({ children, className = "" }: SectionBarProps) {
  return (
    <h2
      className={`rounded-xs bg-brand-blue px-3 py-2 text-sm font-semibold text-white ${className}`}
    >
      {children}
    </h2>
  );
}

export type Crumb = {
  label: string;
  to?: string;
};

type BreadcrumbProps = {
  items: Crumb[];
  className?: string;
};

/** Text breadcrumb with "›" separators; last item is the current page. */
export function Breadcrumb({ items, className = "" }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex flex-wrap items-center gap-1 text-xs text-ink-muted ${className}`}
    >
      {items.map((item, index) => (
        <span key={index} className="flex items-center gap-1">
          {index > 0 && <span aria-hidden>›</span>}
          {item.to ? (
            <Link to={item.to} className="hover:text-brand-blue">
              {item.label}
            </Link>
          ) : (
            <span className="text-ink">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
