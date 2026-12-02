"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Dumbbell, Cloud } from "lucide-react";
import { course } from "@/lib/lessons";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/logo";

const toneDot: Record<string, string> = {
  ink: "bg-[var(--ink)]",
  amber: "bg-[var(--amber)]",
  blue: "bg-[var(--blue)]",
  red: "bg-[var(--red)]",
  green: "bg-[var(--green-3)]",
  violet: "bg-[var(--violet-deep,#b79ce6)]",
};

export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const activeSlug = pathname.startsWith("/lesson/")
    ? pathname.split("/")[2]
    : null;

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      {/* mobile top bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-[var(--line)] bg-[var(--paper)]/90 px-4 py-2.5 backdrop-blur lg:hidden">
        <Link href="/" className="flex items-center gap-2 text-sm font-extrabold">
          <Logo className="h-4 w-4" /> Built to Scale
        </Link>
        <button
          onClick={() => setOpen((o) => !o)}
          className="btn-pop grid h-9 w-9 place-items-center rounded-md bg-[var(--card)]"
          aria-label="Toggle lessons menu"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* sidebar */}
      <aside
        className={cn(
          "z-40 w-64 shrink-0 border-r border-[var(--line)] bg-[var(--paper-2)]/80 backdrop-blur",
          "lg:sticky lg:top-0 lg:block lg:h-screen lg:overflow-y-auto",
          open
            ? "fixed inset-y-0 left-0 block h-screen overflow-y-auto shadow-pop"
            : "hidden"
        )}
      >
        <div className="flex items-center gap-2 px-4 py-4">
          <span className="grid h-8 w-8 place-items-center rounded-md border-[1.5px] border-[var(--ink)] bg-[var(--green)] shadow-pop">
            <Logo className="h-4 w-4" />
          </span>
          <Link href="/" className="text-sm font-extrabold tracking-tight">
            Built to Scale
          </Link>
        </div>

        <nav className="px-2 pb-6">
          <div className="mb-1 px-2 text-[10px] font-bold uppercase tracking-wider text-[var(--muted-2)]">
            Course
          </div>
          {course.chapters.map((ch) => {
            const lessons = course.lessons.filter((l) => l.chapter === ch.id);
            if (!lessons.length) return null;
            return (
              <div key={ch.id} className="mb-3">
                <div className="flex items-center gap-2 px-2 py-1">
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      toneDot[ch.tone] ?? "bg-[var(--muted)]"
                    )}
                  />
                  <span className="text-xs font-bold text-[var(--ink-2)]">
                    {ch.title}
                  </span>
                </div>
                <ul className="ml-2 space-y-0.5">
                  {lessons.map((l) => {
                    const active = activeSlug === l.slug;
                    return (
                      <li key={l.slug}>
                        <Link
                          href={`/lesson/${l.slug}`}
                          className={cn(
                            "block rounded-md px-2.5 py-1.5 text-[13px] leading-snug transition-colors",
                            active
                              ? "bg-[var(--ink)] font-bold text-[var(--paper)]"
                              : "text-[var(--ink-2)] hover:bg-[var(--card-2)]"
                          )}
                        >
                          {l.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}

          <div className="mt-4 border-t border-[var(--line)] pt-3">
            <div className="mb-1 px-2 text-[10px] font-bold uppercase tracking-wider text-[var(--muted-2)]">
              More
            </div>
            <Link
              href="/practice"
              className={cn(
                "flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[13px]",
                pathname.startsWith("/practice")
                  ? "bg-[var(--ink)] font-bold text-[var(--paper)]"
                  : "hover:bg-[var(--card-2)]"
              )}
            >
              <Dumbbell className="h-4 w-4" /> Practice
            </Link>
            <Link
              href="/aws"
              className={cn(
                "flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[13px]",
                pathname.startsWith("/aws")
                  ? "bg-[var(--ink)] font-bold text-[var(--paper)]"
                  : "hover:bg-[var(--card-2)]"
              )}
            >
              <Cloud className="h-4 w-4" /> AWS services
            </Link>
          </div>
        </nav>
      </aside>

      {/* mobile overlay */}
      {open && (
        <button
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        />
      )}
    </>
  );
}