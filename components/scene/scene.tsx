"use client";

import * as React from "react";
import * as THREE from "three";
import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { Lesson } from "@/lib/lessons/types";
import { SceneObjectView } from "./objects";

interface Props {
  lesson: Lesson;
  focus?: string[];
  replayKey?: number;
}

function World({ lesson, focus }: { lesson: Lesson; focus?: string[] }) {
  const focusSet = React.useMemo(() => new Set(focus ?? []), [focus]);
  const hasFocus = focusSet.size > 0;
  return (
    <group>
      {lesson.world.map((obj) => {
        const isFloor = obj.kind === "floor";
        const active = isFloor ? false : !hasFocus || focusSet.has(obj.id);
        const dim = hasFocus && !isFloor && !focusSet.has(obj.id);
        return <SceneObjectView key={obj.id} obj={obj} active={active} dim={dim} />;
      })}
    </group>
  );
}

/** Orbit controls implemented directly on three (no drei dependency). */
function Controls() {
  const { camera, gl } = useThree();
  const controls = React.useRef<OrbitControls | null>(null);
  React.useEffect(() => {
    const c = new OrbitControls(camera, gl.domElement);
    c.enablePan = false;
    c.enableDamping = true;
    c.dampingFactor = 0.08;
    c.minPolarAngle = Math.PI / 6;
    c.maxPolarAngle = Math.PI / 2.3;
    c.minZoom = 12;
    c.maxZoom = 160;
    controls.current = c;
    return () => c.dispose();
  }, [camera, gl]);
  useFrame(() => controls.current?.update());
  return null;
}

/** Fit an orthographic camera to the lesson's world bounds. */
function FitCamera({ lesson }: { lesson: Lesson }) {
  const { camera, size } = useThree();
  React.useEffect(() => {
    const box = new THREE.Box3();
    for (const o of lesson.world) {
      const p = new THREE.Vector3(o.pos[0], o.pos[1], o.pos[2]);
      const s = o.size ? new THREE.Vector3(o.size[0], o.size[1], o.size[2]) : new THREE.Vector3(1, 1, 1);
      const half = s.clone().multiplyScalar(0.5);
      box.expandByPoint(p.clone().sub(half));
      box.expandByPoint(p.clone().add(half));
    }
    if (box.isEmpty()) return;
    const center = box.getCenter(new THREE.Vector3());
    const dims = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(dims.x, dims.y, dims.z, 1);
    const cam = camera as THREE.OrthographicCamera;
    const dist = maxDim * 2.2 + 6;
    cam.position.set(center.x + dist * 0.62, center.y + dist * 0.55, center.z + dist * 0.62);
    cam.lookAt(center);
    const pad = 1.35;
    const zoom = Math.min(size.width, size.height) / (maxDim * pad);
    cam.zoom = Math.max(8, zoom);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
  }, [camera, size.width, size.height, lesson]);
  return null;
}

class SceneBoundary extends React.Component<
  { children: React.ReactNode },
  { error: boolean }
> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="grid h-full place-items-center p-6 text-center text-sm text-[var(--muted)]">
          The 3D view could not start (WebGL unavailable). The lesson text and
          code still work.
        </div>
      );
    }
    return this.props.children;
  }
}

export default function Scene({ lesson, focus, replayKey }: Props) {
  return (
    <SceneBoundary>
      <Canvas
        key={replayKey}
        orthographic
        dpr={[1, 2]}
        camera={{ position: [10, 9, 10], zoom: 40, near: 0.1, far: 500 }}
        gl={{ antialias: true }}
        onCreated={({ gl }) => gl.setClearColor("#f4ebe0", 1)}
        style={{ background: "#f4ebe0" }}
      >
        <color attach="background" args={["#f4ebe0"]} />
        <ambientLight intensity={2.6} />
        <hemisphereLight args={["#ffffff", "#b0a698", 1.2]} />
        <directionalLight position={[8, 14, 6]} intensity={2.4} />
        <directionalLight position={[-6, 4, -4]} intensity={1.0} />
        <World lesson={lesson} focus={focus} />
        <FitCamera lesson={lesson} />
        <Controls />
      </Canvas>
    </SceneBoundary>
  );
}