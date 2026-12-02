import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLesson, course } from "@/lib/lessons";
import { Player } from "@/components/lesson/player";
import { LessonShell } from "@/components/layout/lesson-shell";

export function generateStaticParams() {
  return course.lessons.map((l) => ({ slug: l.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const lesson = getLesson(params.slug);
  if (!lesson) return { title: "Not found — Built to Scale" };
  return {
    title: `${lesson.title} — Built to Scale`,
    description: lesson.summary,
  };
}

export default function LessonPage({
  params,
}: {
  params: { slug: string };
}) {
  const lesson = getLesson(params.slug);
  if (!lesson) notFound();
  return (
    <LessonShell>
      <Player lesson={lesson} />
    </LessonShell>
  );
}