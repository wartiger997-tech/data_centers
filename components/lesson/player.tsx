"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Maximize2,
  Pause,
  Play,
  ArrowLeft,
} from "lucide-react";
import type { Lesson } from "@/lib/lessons/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "./code-block";
import { chapterOf, course } from "@/lib/lessons";

const Scene = dynamic(() => import("@/components/scene/scene"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full place-items-center text-sm text-[var(--muted)]">
      assembling the rack…
    </div>
  ),
});

export function Player({ lesson }: { lesson: Lesson }) {
  const [step, setStep] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const [replayKey, setReplayKey] = React.useState(0);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const total = lesson.steps.length;
  const current = lesson.steps[step];
  const chapter = chapterOf(lesson.chapter);

  const go = React.useCallback(
    (n: number) => setStep((s) => Math.max(0, Math.min(total - 1, n))),
    [total]
  );
  const replay = React.useCallback(() => {
    setStep(0);
    setReplayKey((k) => k + 1);
  }, []);

  // autoplay
  React.useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      setStep((s) => (s + 1 < total ? s + 1 : (setPlaying(false), s)));
    }, 4200);
    return () => clearTimeout(t);
  }, [step, playing, total]);

  // keyboard controls
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.code === "Space") {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.key === "ArrowRight") {
        setPlaying(false);
        go(step + 1);
      } else if (e.key === "ArrowLeft") {
        setPlaying(false);
        go(step - 1);
      } else if (e.key.toLowerCase() === "r") {
        replay();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, go, replay]);

  const fullscreen = () => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen?.();
  };

  const idx = course.lessons.findIndex((l) => l.slug === lesson.slug);
  const prev = course.lessons[idx - 1];
  const next = course.lessons[idx + 1];

  return (
    <div className="relative z-10 mx-auto max-w-6xl px-4 py-6">
      {/* top bar */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <Link
          href="/"
          className="btn-pop inline-flex items-center gap-1.5 rounded-md bg-[var(--card)] px-3 py-1.5 text-xs font-bold"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Course
        </Link>
        <div className="flex items-center gap-2">
          {chapter && (
            <Badge tone={chapter.tone}>{chapter.title}</Badge>
          )}
          <Badge tone="ink">
            {step + 1} / {total}
          </Badge>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        {/* stage */}
        <div
          ref={stageRef}
          className="relative overflow-hidden rounded-lg border-[1.5px] border-[var(--ink)] bg-[var(--sheet)] shadow-card"
          style={{ minHeight: 460 }}
        >
          <div className="absolute inset-0">
            <Scene lesson={lesson} focus={current.focus} replayKey={replayKey} />
          </div>

          {/* HUD title */}
          <div className="pointer-events-none absolute left-4 top-4 max-w-[70%]">
            <div className="text-lg font-extrabold leading-tight">
              {lesson.title}
            </div>
            <div className="mt-0.5 text-xs text-[var(--muted)]">
              {current.title}
            </div>
          </div>

          {/* controls */}
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border-[1.5px] border-[var(--ink)] bg-[var(--card)] px-2 py-1.5 shadow-pop">
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8"
              onClick={() => {
                setPlaying(false);
                go(step - 1);
              }}
              disabled={step === 0}
              aria-label="Previous step"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              className="h-8 w-8"
              onClick={() => {
                if (step === total - 1) replay();
                else setPlaying((p) => !p);
              }}
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8"
              onClick={() => {
                setPlaying(false);
                go(step + 1);
              }}
              disabled={step === total - 1}
              aria-label="Next step"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <div className="mx-0.5 h-5 w-px bg-[var(--line-strong)]" />
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8"
              onClick={replay}
              aria-label="Replay (R)"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8"
              onClick={fullscreen}
              aria-label="Full screen"
            >
              <Maximize2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* side panel */}
        <div className="flex flex-col gap-4">
          <div
            key={step}
            className="animate-fade-in rounded-lg border-[1.5px] border-[var(--ink)] bg-[var(--card)] p-5 shadow-pop"
          >
            <h2 className="text-base font-extrabold">{current.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
              {current.caption}
            </p>
            {current.callout && (
              <div className="mt-3 inline-block rounded-md border-[1.5px] border-[var(--ink)] bg-[var(--green-tile)] px-2.5 py-1 text-xs font-bold">
                {current.callout}
              </div>
            )}
          </div>

          {current.code && (
            <div key={`c${step}`} className="animate-fade-in">
              <CodeBlock sample={current.code} />
            </div>
          )}

          {/* timeline */}
          <div className="mt-auto rounded-lg border-[1.5px] border-[var(--ink)] bg-[var(--card)] p-4 shadow-pop">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
              Steps
            </div>
            <div className="flex flex-wrap gap-2">
              {lesson.steps.map((s, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setPlaying(false);
                    go(i);
                  }}
                  title={s.title}
                  className={
                    "h-7 w-7 rounded-full border-[1.5px] border-[var(--ink)] text-xs font-bold transition-transform " +
                    (i === step
                      ? "bg-[var(--ink)] text-[var(--paper)] scale-110"
                      : i < step
                      ? "bg-[var(--green-2)]"
                      : "bg-[var(--card-2)] hover:scale-105")
                  }
                >
                  {i}
                </button>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {lesson.tags.map((t) => (
                <Badge key={t} tone="mint">
                  {t}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* prev / next lesson */}
      <div className="mt-6 flex items-center justify-between gap-3">
        {prev ? (
          <Link
            href={`/lesson/${prev.slug}`}
            className="btn-pop inline-flex items-center gap-1.5 rounded-md bg-[var(--card)] px-3 py-2 text-xs font-bold"
          >
            <ChevronLeft className="h-4 w-4" /> {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/lesson/${next.slug}`}
            className="btn-pop inline-flex items-center gap-1.5 rounded-md bg-[var(--green)] px-3 py-2 text-xs font-bold"
          >
            {next.title} <ChevronRight className="h-4 w-4" />
          </Link>
        ) : (
          <Link
            href="/"
            className="btn-pop inline-flex items-center gap-1.5 rounded-md bg-[var(--green)] px-3 py-2 text-xs font-bold"
          >
            Back to course <ChevronRight className="h-4 w-4" />
          </Link>
        )}
      </div>

      <p className="mt-4 text-center text-[11px] text-[var(--muted-2)]">
        Space play/pause · ← → step · R replay · drag to orbit · scroll to zoom
      </p>
    </div>
  );
}