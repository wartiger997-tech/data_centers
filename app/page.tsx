import Link from "next/link";
import { ArrowRight, Dumbbell, Cloud } from "lucide-react";
import { course } from "@/lib/lessons";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";
import { Wordmark } from "@/components/brand/logo";

const toneBg: Record<string, string> = {
  ink: "bg-[var(--ink)] text-[var(--paper)]",
  amber: "bg-[#fbe5bd]",
  blue: "bg-[var(--blue-tile)]",
  red: "bg-[#fde3df]",
  green: "bg-[var(--green-tile)]",
  violet: "bg-[var(--violet-tile)]",
};

export default function Home() {
  return (
    <main className="relative z-10 mx-auto max-w-6xl px-4 py-8">
      <header className="flex items-center justify-between">
        <Wordmark />
        <div className="flex items-center gap-2">
          <Link
            href="/practice"
            className="btn-pop hidden items-center gap-1.5 rounded-md bg-[var(--card)] px-3 py-2 text-xs font-bold sm:inline-flex"
          >
            <Dumbbell className="h-4 w-4" /> Practice
          </Link>
          <Link
            href="/aws"
            className="btn-pop hidden items-center gap-1.5 rounded-md bg-[var(--card)] px-3 py-2 text-xs font-bold sm:inline-flex"
          >
            <Cloud className="h-4 w-4" /> AWS
          </Link>
          <ThemeToggle />
        </div>
      </header>

      {/* hero */}
      <section className="mt-10 max-w-3xl">
        <Badge tone="green" className="mb-4">
          interactive · 3D · from scratch
        </Badge>
        <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
          {course.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--ink-2)]">
          {course.tagline}
        </p>
        <p className="mt-3 text-sm text-[var(--muted)]">
          Each lesson is an isometric 3D world you step through — orbit it, zoom
          it, and watch every layer snap into place. No slideware: the diagram{" "}
          <em>is</em> the explanation.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/lesson/${course.lessons[0].slug}`}
            className="btn-pop inline-flex items-center gap-2 rounded-md bg-[var(--green)] px-5 py-2.5 text-sm font-bold"
          >
            Start the course <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/practice"
            className="btn-pop inline-flex items-center gap-2 rounded-md bg-[var(--card)] px-5 py-2.5 text-sm font-bold"
          >
            <Dumbbell className="h-4 w-4" /> Practice
          </Link>
          <Link
            href="/aws"
            className="btn-pop inline-flex items-center gap-2 rounded-md bg-[var(--card)] px-5 py-2.5 text-sm font-bold"
          >
            <Cloud className="h-4 w-4" /> AWS services
          </Link>
        </div>
      </section>

      {/* chapters */}
      <section className="mt-14 space-y-10">
        {course.chapters.map((ch) => {
          const lessons = course.lessons.filter((l) => l.chapter === ch.id);
          return (
            <div key={ch.id}>
              <div className="mb-3 flex items-center gap-3">
                <span
                  className={
                    "grid h-8 w-8 place-items-center rounded-md border-[1.5px] border-[var(--ink)] text-sm font-extrabold shadow-pop " +
                    (toneBg[ch.tone] ?? "bg-[var(--card)]")
                  }
                >
                  {ch.title[0]}
                </span>
                <div>
                  <h2 className="text-lg font-extrabold leading-none">
                    {ch.title}
                  </h2>
                  <p className="text-xs text-[var(--muted)]">{ch.blurb}</p>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {lessons.map((l) => (
                  <Link
                    key={l.slug}
                    href={`/lesson/${l.slug}`}
                    className="group flex flex-col rounded-lg border-[1.5px] border-[var(--ink)] bg-[var(--card)] p-5 shadow-pop transition-transform hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-between">
                      <Badge tone={ch.tone}>{l.steps.length} steps</Badge>
                      <ArrowRight className="h-4 w-4 text-[var(--muted)] transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <h3 className="mt-3 text-base font-extrabold leading-tight">
                      {l.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--muted)]">
                      {l.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {l.tags.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-[var(--line-strong)] px-2 py-0.5 text-[10px] font-bold text-[var(--muted)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <footer className="mt-16 border-t border-[var(--line)] pt-6 text-center text-xs text-[var(--muted-2)]">
        Built with Next.js · shadcn/ui · Three.js (react-three-fiber) — a
        learning project modelled on designed-to-scale.vercel.app.
      </footer>
    </main>
  );
}