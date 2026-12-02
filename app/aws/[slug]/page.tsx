import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ChevronRight, Cog, ListChecks } from "lucide-react";
import { awsServices, getService, categoryOf } from "@/lib/aws/services";
import { awsCommands } from "@/lib/aws/commands";
import { LessonShell } from "@/components/layout/lesson-shell";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/lesson/code-block";
import { FlowDiagram } from "@/components/aws/flow-diagram";

export function generateStaticParams() {
  return awsServices.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const s = getService(params.slug);
  if (!s) return { title: "Not found — Built to Scale" };
  return { title: `${s.name} — AWS · Built to Scale`, description: s.summary };
}

export default function AwsServicePage({
  params,
}: {
  params: { slug: string };
}) {
  const s = getService(params.slug);
  if (!s) notFound();
  const cat = categoryOf(s.category);
  const idx = awsServices.findIndex((x) => x.slug === s.slug);
  const prev = awsServices[idx - 1];
  const next = awsServices[idx + 1];

  return (
    <LessonShell>
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-8">
        <div className="mb-4 flex items-center gap-2 text-xs">
          <Link
            href="/aws"
            className="btn-pop inline-flex items-center gap-1.5 rounded-md bg-[var(--card)] px-3 py-1.5 font-bold"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> AWS
          </Link>
          {cat && <Badge tone={cat.tone}>{cat.title}</Badge>}
        </div>

        <header>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {s.name}
          </h1>
          <p className="mt-1 text-base font-bold text-[var(--rust-2)]">
            {s.tagline}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-2)]">
            {s.summary}
          </p>
        </header>

        {/* flow */}
        <section className="mt-8">
          <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
            How data flows
          </h2>
          <FlowDiagram nodes={s.flow.nodes} note={s.flow.note} />
        </section>

        {/* internal */}
        <section className="mt-8">
          <h2 className="mb-2 flex items-center gap-2 text-lg font-extrabold">
            <Cog className="h-4 w-4" /> How it works internally
          </h2>
          <ul className="space-y-2">
            {s.internal.map((t, i) => (
              <li
                key={i}
                className="rounded-md border-[1.5px] border-[var(--line-strong)] bg-[var(--card)] p-3 text-sm leading-relaxed"
              >
                {t}
              </li>
            ))}
          </ul>
        </section>

        {/* steps */}
        <section className="mt-8">
          <h2 className="mb-2 flex items-center gap-2 text-lg font-extrabold">
            <ListChecks className="h-4 w-4" /> Step by step
          </h2>
          <ol className="space-y-3">
            {s.steps.map((st, i) => (
              <li key={i} className="flex gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-[1.5px] border-[var(--ink)] bg-[var(--green)] text-xs font-extrabold">
                  {i + 1}
                </span>
                <div>
                  <div className="text-sm font-bold">{st.title}</div>
                  <p className="text-sm text-[var(--muted)]">{st.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* options */}
        <section className="mt-8">
          <h2 className="mb-2 text-lg font-extrabold">
            Options that matter (and what each does)
          </h2>
          <div className="overflow-hidden rounded-md border-[1.5px] border-[var(--ink)]">
            <table className="w-full text-left text-sm">
              <thead className="bg-[var(--card-2)] text-xs uppercase tracking-wider text-[var(--muted)]">
                <tr>
                  <th className="px-3 py-2">Option</th>
                  <th className="px-3 py-2">What it does</th>
                </tr>
              </thead>
              <tbody>
                {s.options.map((o, i) => (
                  <tr
                    key={i}
                    className="border-t border-[var(--line)] bg-[var(--card)]"
                  >
                    <td className="px-3 py-2 align-top font-bold">{o.name}</td>
                    <td className="px-3 py-2 align-top text-[var(--ink-2)]">
                      {o.effect}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* code */}
        {s.code && (
          <section className="mt-8">
            <h2 className="mb-2 text-lg font-extrabold">Code / CLI</h2>
            <CodeBlock sample={s.code} />
          </section>
        )}

        {/* more example commands */}
        {awsCommands[s.slug]?.length ? (
          <section className="mt-8">
            <h2 className="mb-2 text-lg font-extrabold">
              More example commands
            </h2>
            <div className="overflow-hidden rounded-md border-[1.5px] border-[var(--ink)] bg-[var(--ink)] shadow-pop">
              {awsCommands[s.slug].map((c, i) => (
                <div
                  key={i}
                  className="flex gap-3 border-b border-[var(--line-strong)]/30 px-3 py-2 last:border-b-0"
                >
                  <span className="select-none text-[var(--muted-2)]/60">
                    $
                  </span>
                  <code className="overflow-x-auto whitespace-pre text-[12px] text-[var(--green-2)]">
                    {c}
                  </code>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* prev/next */}
        <div className="mt-10 flex items-center justify-between gap-3">
          {prev ? (
            <Link
              href={`/aws/${prev.slug}`}
              className="btn-pop inline-flex items-center gap-1.5 rounded-md bg-[var(--card)] px-3 py-2 text-xs font-bold"
            >
              <ArrowLeft className="h-4 w-4" /> {prev.name}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/aws/${next.slug}`}
              className="btn-pop inline-flex items-center gap-1.5 rounded-md bg-[var(--green)] px-3 py-2 text-xs font-bold"
            >
              {next.name} <ChevronRight className="h-4 w-4" />
            </Link>
          ) : (
            <Link
              href="/aws"
              className="btn-pop inline-flex items-center gap-1.5 rounded-md bg-[var(--green)] px-3 py-2 text-xs font-bold"
            >
              All services <ChevronRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </LessonShell>
  );
}