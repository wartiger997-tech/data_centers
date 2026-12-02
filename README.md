# Built to Scale — an interactive 3D course

A learning project that reverse-engineers the look & feel of
[designed-to-scale.vercel.app](https://designed-to-scale.vercel.app/) ("System
Design — an interactive course" by Dilum Sanjaya) and re-targets it at **data
centers, server racks, GPU boards and bare-metal provisioning**.

Built with **Next.js 14 (App Router) + shadcn/ui + Three.js (react-three-fiber)**.

## What was reverse-engineered from the original site

| Aspect | Original | This project |
| --- | --- | --- |
| Palette | warm paper `#f4ebe0`, ink `#1d1b18`, pastel tiles | same tokens in `app/globals.css` |
| Type | JetBrains Mono everywhere | same |
| Depth | hard offset shadow `1.5px 2.5px 0` | `.btn-pop` / `shadow-pop` |
| Theme | light + `[data-theme=dark]` | same, with pre-paint boot script |
| Content model | chapters (tones) → lessons → animated steps | `lib/lessons` — chapters → lessons → steps |
| Interaction | step-through diagrams, Space/R/fullscreen | `components/lesson/player.tsx` |
| Diagrams | isometric SVG | isometric **3D** via Three.js |

The original stores each lesson as JSON (`/en/lessons/*.json`) and renders
isometric SVG. Here the "diagram" is a real 3D world you can orbit and zoom,
while keeping the same paper-and-ink visual language.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Structure

```
app/
  page.tsx                 course home (grouped by chapter)
  lesson/[slug]/page.tsx   a lesson (static params for every lesson)
  globals.css              design tokens + paper texture + dark theme
components/
  scene/objects.tsx        the 3D primitives: rack, server, gpu, switch, pdu…
  scene/scene.tsx          <Canvas>, isometric camera, lights, focus logic
  lesson/player.tsx        step state, autoplay, keyboard, timeline, code panel
  lesson/code-block.tsx    tiny syntax highlighter
  ui/                      shadcn components (button, card, badge)
lib/lessons/
  types.ts                 Lesson / Step / SceneObject model
  index.ts                 the course content + world builders
```

## The content model

A **Lesson** owns a static 3D `world` (a list of `SceneObject`s on a grid) and a
list of **Steps**. Each step:

- `focus` — ids to spotlight (everything else dims),
- `caption` — the narration,
- `code` — an optional snippet + note (provisioning, `nvidia-smi`, netplan…),
- `callout` — a small chip.

The renderer lifts and outlines focused objects and floats a label above them,
so stepping through a lesson literally assembles the machine.

## Lessons included

1. **Anatomy of a rack** (Foundations) — 42U, servers, ToR, PDU, cooling
2. **Inside the server board** (Hardware) — CPU/RAM, PCIe GPU, BMC/ipltool
3. **Anatomy of a GPU board** (Hardware) — die, VRAM, PCIe edge, `nvidia-smi`
4. **Top-of-rack networking** (Networking) — downlinks/uplinks, LACP, VLANs
5. **The spine-leaf fabric** (Networking) — Clos, ECMP, bisection bandwidth
6. **Power & cooling** (Facilities) — A/B feeds, hot/cold aisle, PUE
7. **Provisioning a node from nothing** (Provisioning) — PXE, DHCP, cloud-init, Terraform
8. **From one rack to a region** (Scale) — racks → AZ → region → planet

## Add a lesson

Append a `Lesson` to `lib/lessons/index.ts` using the `rack/server/gpu/sw/...`
builders, give it a `world` and `steps`, and it appears automatically (home menu,
static params, prev/next chain).

## Controls

`Space` play/pause · `←/→` step · `R` replay · drag to orbit · scroll to zoom ·
top-right moon toggles dark theme.