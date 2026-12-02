"use client";

import * as React from "react";
import Link from "next/link";
import { Check, X, RotateCcw, ArrowRight, Trophy } from "lucide-react";
import { questions } from "@/lib/practice/questions";
import { getLesson } from "@/lib/lessons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function Practice() {
  const [i, setI] = React.useState(0);
  const [picked, setPicked] = React.useState<number | null>(null);
  const [score, setScore] = React.useState(0);
  const [done, setDone] = React.useState(false);

  const q = questions[i];
  const lesson = getLesson(q.lesson);
  const answered = picked !== null;

  const choose = (idx: number) => {
    if (answered) return;
    setPicked(idx);
    if (idx === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (i + 1 >= questions.length) setDone(true);
    else {
      setI(i + 1);
      setPicked(null);
    }
  };

  const reset = () => {
    setI(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="relative z-10 mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full border-[1.5px] border-[var(--ink)] bg-[var(--green)] shadow-pop">
          <Trophy className="h-8 w-8" />
        </div>
        <h1 className="text-3xl font-extrabold">Practice complete</h1>
        <p className="mt-2 text-[var(--muted)]">
          You scored{" "}
          <span className="font-extrabold text-[var(--ink)]">
            {score} / {questions.length}
          </span>{" "}
          ({pct}%)
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button onClick={reset} size="lg">
            <RotateCcw className="h-4 w-4" /> Try again
          </Button>
          <Link href="/">
            <Button variant="outline" size="lg">
              Back to course
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 mx-auto max-w-2xl px-4 py-10">
      <div className="mb-5 flex items-center justify-between">
        <Badge tone="green">Practice</Badge>
        <span className="text-xs font-bold text-[var(--muted)]">
          {i + 1} / {questions.length} · score {score}
        </span>
      </div>

      <div className="rounded-lg border-[1.5px] border-[var(--ink)] bg-[var(--card)] p-6 shadow-pop">
        {lesson && (
          <Link
            href={`/lesson/${lesson.slug}`}
            className="mb-3 inline-block text-[11px] font-bold uppercase tracking-wider text-[var(--rust-2)] hover:underline"
          >
            {lesson.title} ↗
          </Link>
        )}
        <h2 className="text-lg font-extrabold leading-snug">{q.prompt}</h2>

        <div className="mt-5 space-y-2.5">
          {q.options.map((opt, idx) => {
            const isCorrect = idx === q.answer;
            const isPicked = idx === picked;
            const state = !answered
              ? "idle"
              : isCorrect
              ? "correct"
              : isPicked
              ? "wrong"
              : "muted";
            return (
              <button
                key={idx}
                onClick={() => choose(idx)}
                disabled={answered}
                className={cn(
                  "flex w-full items-center gap-3 rounded-md border-[1.5px] px-4 py-3 text-left text-sm font-medium transition-all",
                  state === "idle" &&
                    "border-[var(--line-strong)] bg-[var(--card-2)] hover:border-[var(--ink)] hover:shadow-pop",
                  state === "correct" &&
                    "border-[var(--green-3)] bg-[var(--green-tile)]",
                  state === "wrong" &&
                    "border-[var(--red)] bg-[#fde3df]",
                  state === "muted" &&
                    "border-[var(--line)] bg-[var(--card-2)] opacity-60"
                )}
              >
                <span
                  className={cn(
                    "grid h-6 w-6 shrink-0 place-items-center rounded-full border-[1.5px] text-xs font-bold",
                    state === "correct"
                      ? "border-[var(--green-3)] bg-[var(--green-3)] text-white"
                      : state === "wrong"
                      ? "border-[var(--red)] bg-[var(--red)] text-white"
                      : "border-[var(--line-strong)]"
                  )}
                >
                  {state === "correct" ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : state === "wrong" ? (
                    <X className="h-3.5 w-3.5" />
                  ) : (
                    String.fromCharCode(65 + idx)
                  )}
                </span>
                {opt}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="mt-5 animate-fade-in rounded-md border-[1.5px] border-[var(--ink)] bg-[var(--green-tile)] p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
              Why
            </div>
            <p className="mt-1 text-sm leading-relaxed">{q.explain}</p>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <Button onClick={next} disabled={!answered} size="lg">
            {i + 1 >= questions.length ? "See results" : "Next"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}