import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: "green" | "violet" | "orange" | "mint" | "blue" | "red" | "amber" | "ink";
}

const toneMap: Record<string, string> = {
  green: "bg-[var(--green-tile)] border-[var(--green-tile-line)]",
  violet: "bg-[var(--violet-tile)] border-[var(--violet-tile-line)]",
  orange: "bg-[var(--orange)] border-[var(--rust)]",
  mint: "bg-[var(--mint)] border-[var(--green-3)]",
  blue: "bg-[var(--blue-tile)] border-[var(--blue)]",
  red: "bg-[#fde3df] border-[var(--red)]",
  amber: "bg-[#fbe5bd] border-[var(--amber)]",
  ink: "bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]",
};

function Badge({ className, tone = "green", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold",
        toneMap[tone],
        className
      )}
      {...props}
    />
  );
}

export { Badge };