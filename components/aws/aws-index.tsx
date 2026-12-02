"use client";

import * as React from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { awsCategories, awsServices } from "@/lib/aws/services";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function AwsIndex() {
  const [q, setQ] = React.useState("");
  const filtered = React.useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return awsServices;
    return awsServices.filter(
      (x) =>
        x.name.toLowerCase().includes(s) ||
        x.tagline.toLowerCase().includes(s) ||
        x.category.includes(s)
    );
  }, [q]);

  return (
    <div className="relative z-10 mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6">
        <Badge tone="amber" className="mb-3">
          AWS · {awsServices.length} services
        </Badge>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          AWS services, explained
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
          Every major service with its internal working, a step-by-step guide,
          the configuration options that matter, and the CLI/code to use it.
        </p>
      </div>

      <div className="mb-8 flex items-center gap-2 rounded-md border-[1.5px] border-[var(--ink)] bg-[var(--card)] px-3 py-2 shadow-pop">
        <Search className="h-4 w-4 text-[var(--muted)]" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search services (ec2, s3, iam…)"
          className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--muted-2)]"
        />
      </div>

      <div className="space-y-10">
        {awsCategories.map((cat) => {
          const items = filtered.filter((s) => s.category === cat.id);
          if (!items.length) return null;
          return (
            <section key={cat.id}>
              <div className="mb-3 flex items-end justify-between">
                <div>
                  <h2 className="text-lg font-extrabold">{cat.title}</h2>
                  <p className="text-xs text-[var(--muted)]">{cat.blurb}</p>
                </div>
                <Badge tone={cat.tone}>{items.length}</Badge>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/aws/${s.slug}`}
                    className="group flex flex-col rounded-lg border-[1.5px] border-[var(--ink)] bg-[var(--card)] p-5 shadow-pop transition-transform hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-between">
                      <Badge tone={cat.tone}>{cat.title}</Badge>
                      <ArrowRight
                        className={cn(
                          "h-4 w-4 text-[var(--muted)] transition-transform",
                          "group-hover:translate-x-0.5"
                        )}
                      />
                    </div>
                    <h3 className="mt-3 text-base font-extrabold leading-tight">
                      {s.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--rust-2)]">
                      {s.tagline}
                    </p>
                    <p className="mt-2 line-clamp-3 text-xs text-[var(--muted)]">
                      {s.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
        {filtered.length === 0 && (
          <p className="py-10 text-center text-sm text-[var(--muted)]">
            No services match “{q}”.
          </p>
        )}
      </div>
    </div>
  );
}