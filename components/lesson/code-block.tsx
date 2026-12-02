"use client";

import * as React from "react";
import type { CodeSample } from "@/lib/lessons/types";

/** Very small token-ish highlighter — enough to make code feel alive
 *  without pulling in a heavy dependency. */
function highlight(line: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const re =
    /(#.*$|\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(const|let|var|function|return|resource|module|network|version|users|name|runcmd|count|hostname|image|tags|interfaces|parameters|mode|addresses|kind|apiVersion|spec|metadata)\b|\b(\d+(?:\.\d+)?)\b/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(line))) {
    if (m.index > last) parts.push(line.slice(last, m.index));
    const cls = m[1]
      ? "text-[var(--muted-2)] italic"
      : m[2]
      ? "text-[var(--green-3)]"
      : m[3]
      ? "text-[var(--rust-2)]"
      : "text-[var(--blue)]";
    parts.push(
      <span key={k++} className={cls}>
        {m[0]}
      </span>
    );
    last = m.index + m[0].length;
  }
  if (last < line.length) parts.push(line.slice(last));
  return parts;
}

export function CodeBlock({ sample }: { sample: CodeSample }) {
  const lines = sample.code.replace(/\n$/, "").split("\n");
  return (
    <div className="overflow-hidden rounded-md border-[1.5px] border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] shadow-pop">
      <div className="flex items-center justify-between border-b border-[var(--line-strong)]/40 px-3 py-1.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--green-2)]">
          {sample.title ?? sample.lang}
        </span>
        <span className="text-[10px] uppercase tracking-wider text-[var(--muted-2)]">
          {sample.lang}
        </span>
      </div>
      <pre className="overflow-x-auto p-3 text-[12px] leading-relaxed">
        <code>
          {lines.map((ln, i) => (
            <div key={i} className="flex">
              <span className="mr-3 select-none text-right text-[var(--muted-2)]/60">
                {i + 1}
              </span>
              <span>{highlight(ln).length ? highlight(ln) : " "}</span>
            </div>
          ))}
        </code>
      </pre>
      {sample.note && (
        <div className="border-t border-[var(--line-strong)]/40 px-3 py-2 text-[11px] text-[var(--muted)]">
          ▸ {sample.note}
        </div>
      )}
    </div>
  );
}