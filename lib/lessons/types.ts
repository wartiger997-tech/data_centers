// Types for the interactive 3D course.
// A Lesson owns a static 3D "world" (racks, servers, GPUs, switches, cooling…)
// and a list of Steps. Each Step highlights a subset of the world, shows a
// caption, and can carry a code snippet + explanation — mirroring the
// step-through animated diagrams of designed-to-scale.vercel.app.

export type Tone =
  | "green"
  | "violet"
  | "orange"
  | "mint"
  | "blue"
  | "red"
  | "amber"
  | "ink";

export type Vec3 = [number, number, number];

export type ObjectKind =
  | "floor"
  | "rack"
  | "server"
  | "gpu"
  | "switch"
  | "cooling"
  | "pdu"
  | "cable"
  | "user"
  | "region"
  | "blade"
  | "storage"
  | "ups"
  | "generator"
  | "router"
  | "firewall"
  | "lb"
  | "chiller"
  | "tape"
  | "cpu"
  | "ram";

export interface SceneObject {
  id: string;
  kind: ObjectKind;
  /** grid position in rack units (x = column, y = up, z = row) */
  pos: Vec3;
  /** short label shown as a floating tag when highlighted */
  label?: string;
  /** optional per-object color override (hex) */
  color?: string;
  /** rotation around Y in radians */
  rotY?: number;
  /** free-form params interpreted by the renderer per kind */
  size?: Vec3;
}

export interface CodeSample {
  lang: string;
  title?: string;
  code: string;
  note?: string;
}

export interface Step {
  /** short headline for this step */
  title: string;
  /** narration shown under the diagram */
  caption: string;
  /** ids of SceneObjects to spotlight this step */
  focus?: string[];
  /** optional code + explanation panel */
  code?: CodeSample;
  /** optional callout chip text */
  callout?: string;
}

export interface Lesson {
  slug: string;
  title: string;
  /** one-line summary */
  summary: string;
  chapter: string;
  /** concepts chips */
  tags: string[];
  /** the static 3D world */
  world: SceneObject[];
  steps: Step[];
}

export interface Chapter {
  id: string;
  title: string;
  tone: Tone;
  blurb: string;
}

export interface Course {
  title: string;
  tagline: string;
  chapters: Chapter[];
  lessons: Lesson[];
}