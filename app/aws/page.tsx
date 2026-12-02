import type { Metadata } from "next";
import { LessonShell } from "@/components/layout/lesson-shell";
import { AwsIndex } from "@/components/aws/aws-index";

export const metadata: Metadata = {
  title: "AWS services — Built to Scale",
  description:
    "Every major AWS service explained: internal working, step-by-step setup, configuration options and code.",
};

export default function AwsPage() {
  return (
    <LessonShell>
      <AwsIndex />
    </LessonShell>
  );
}