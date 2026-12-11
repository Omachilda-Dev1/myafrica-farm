import React from "react";
import { cn } from "@/lib/utils";

/*
 * Layout helpers shared by the app pages.
 *
 * These used to animate on scroll (fades, tilts, magnetic buttons, counters that
 * ran up from zero). Financial figures should read correctly on the first paint and
 * cards should not move by themselves, so every helper now renders its content as
 * is. The names are kept so the pages keep working unchanged.
 */

type WrapperProps = {
  children?: React.ReactNode;
  className?: string;
  // accepted for compatibility with older call sites, ignored
  delay?: number;
  duration?: number;
  direction?: string;
  speed?: number;
  staggerDelay?: number;
  glowColor?: string;
};

function Plain({ children, className }: WrapperProps) {
  return <div className={className}>{children}</div>;
}

export const FadeInUp = Plain;
export const FadeIn = Plain;
export const SlideIn = Plain;
export const ScaleIn = Plain;
export const StaggerContainer = Plain;
export const StaggerItem = Plain;
export const Parallax = Plain;
export const ParallaxSection = Plain;
export const Magnetic = Plain;

/** A card that lifts 2px on hover; it never tilts. */
export function TiltCard({ children, className }: WrapperProps) {
  return (
    <div className={cn("transition-transform duration-200 ease-out hover:-translate-y-0.5", className)}>
      {children}
    </div>
  );
}

export function GlowCard({ children, className }: WrapperProps) {
  return <div className={cn("rounded-xl border border-border bg-card", className)}>{children}</div>;
}

interface CounterProps {
  end?: number;
  value?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

/** Formats a figure the same way the counters did, without counting up. */
export function AnimatedCounter({ end, value, prefix = "", suffix = "", decimals = 0, className }: CounterProps) {
  const num = value ?? end ?? 0;
  let text: string;
  if (num >= 1_000_000) text = (num / 1_000_000).toFixed(1) + "M";
  else if (num >= 1000) text = (num / 1000).toFixed(decimals > 0 ? 1 : 0) + "K";
  else text = decimals > 0 ? num.toFixed(decimals) : Math.round(num).toLocaleString();
  return (
    <span className={cn("tabular-nums", className)}>
      {prefix}
      {text}
      {suffix}
    </span>
  );
}

export function TextReveal({ text, className }: { text: string; className?: string; delay?: number }) {
  return <span className={className}>{text}</span>;
}

interface RippleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
}

export function RippleButton({ children, className, variant = "primary", ...props }: RippleButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex h-11 items-center justify-center rounded-lg px-6 text-sm font-medium transition-colors active:translate-y-px",
        variant === "primary" && "bg-primary text-primary-foreground hover:bg-primary/90",
        variant === "secondary" && "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        variant === "outline" && "border border-border bg-background hover:bg-muted",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
