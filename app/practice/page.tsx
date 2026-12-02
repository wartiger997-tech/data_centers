import type { Metadata } from "next";
import { LessonShell } from "@/components/layout/lesson-shell";
import { Practice } from "@/components/practice/practice";

export const metadata: Metadata = {
  title: "Practice — Built to Scale",
  description:
    "Test what you learned about racks, GPUs, networking, power and provisioning with instant explanations.",
};

export default function PracticePage() {
  return (
    <LessonShell>
      <Practice />
    </LessonShell>
  );
}