import * as React from "react";
import { cn } from "@/lib/utils";

/** Isometric rack mark — the course logo. Mirrors the favicon. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("h-6 w-6", className)}
      aria-hidden="true"
      fill="none"
    >
      {/* rack frame */}
      <rect
        x="8"
        y="3"
        width="16"
        height="26"
        rx="2.5"
        fill="var(--green)"
        stroke="var(--ink)"
        strokeWidth="2"
      />
      {/* units */}
      <line x1="8" y1="10" x2="24" y2="10" stroke="var(--ink)" strokeWidth="2" />
      <line x1="8" y1="16" x2="24" y2="16" stroke="var(--ink)" strokeWidth="2" />
      <line x1="8" y1="22" x2="24" y2="22" stroke="var(--ink)" strokeWidth="2" />
      {/* activity LEDs */}
      <circle cx="12" cy="7" r="1.2" fill="var(--ink)" />
      <circle cx="12" cy="13" r="1.2" fill="var(--rust)" />
      <circle cx="12" cy="19" r="1.2" fill="var(--ink)" />
      {/* network uplink */}
      <path
        d="M16 3V1M12 1h8"
        stroke="var(--ink)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <span className="grid h-9 w-9 place-items-center rounded-md border-[1.5px] border-[var(--ink)] bg-[var(--green)] shadow-pop">
        <Logo />
      </span>
      <span className="text-sm font-extrabold tracking-tight">Built to Scale</span>
    </span>
  );
}