"use client";

import * as React from "react";
import * as THREE from "three";
import type { SceneObject } from "@/lib/lessons/types";

// Palette mirrored from globals.css so the 3D world matches the paper UI.
const C = {
  ink: "#1d1b18",
  paper: "#f4ebe0",
  steel: "#c6bbac",
  steelDark: "#8b847a",
  green: "#cfe3b2",
  greenDeep: "#7fc278",
  violet: "#e7ddf5",
  violetDeep: "#b79ce6",
  orange: "#fcdcbd",
  rust: "#d0683a",
  blue: "#a9c5e8",
  blueDeep: "#2f86ce",
  red: "#e5534b",
  amber: "#efb041",
  mint: "#dff0de",
  pcb: "#2f8a43",
  die: "#434e61",
};

interface ObjProps {
  obj: SceneObject;
  active: boolean;
  dim: boolean;
}

function usePalette(obj: SceneObject, active: boolean, dim: boolean) {
  return React.useMemo(() => {
    const base = obj.color;
    return {
      color: base ?? C.steel,
      emissive: active ? base ?? C.greenDeep : "#000000",
      emissiveIntensity: active ? 0.35 : 0,
      opacity: dim ? 0.28 : 1,
      edge: active ? C.ink : C.steelDark,
    };
  }, [obj.color, active, dim]);
}

/** Wireframe outline for a box of the given size (replaces drei <Edges>). */
function Outline({ size, color }: { size: [number, number, number]; color: string }) {
  const key = size.join(",");
  const geom = React.useMemo(() => {
    const g = new THREE.BoxGeometry(size[0], size[1], size[2]);
    const e = new THREE.EdgesGeometry(g);
    g.dispose();
    return e;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  React.useEffect(() => () => geom.dispose(), [geom]);
  return (
    <lineSegments geometry={geom}>
      <lineBasicMaterial color={color} />
    </lineSegments>
  );
}

function Box({
  size,
  color,
  emissive,
  emissiveIntensity,
  opacity,
  edge,
}: {
  size: [number, number, number];
  color: string;
  emissive: string;
  emissiveIntensity: number;
  opacity: number;
  edge: string;
}) {
  return (
    <group>
      <mesh>
        <boxGeometry args={size} />
        <meshStandardMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
          transparent={opacity < 1}
          opacity={opacity}
          roughness={0.65}
          metalness={0.1}
        />
      </mesh>
      <Outline size={size} color={edge} />
    </group>
  );
}

function Rack({ obj, active, dim }: ObjProps) {
  const p = usePalette(obj, active, dim);
  const [x, y, z] = obj.pos;
  const [w, h, d] = obj.size ?? [1, 6, 1.4];
  const post = 0.13;
  const posts: [number, number, number][] = [
    [-w / 2 + post / 2, 0, -d / 2 + post / 2],
    [w / 2 - post / 2, 0, -d / 2 + post / 2],
    [-w / 2 + post / 2, 0, d / 2 - post / 2],
    [w / 2 - post / 2, 0, d / 2 - post / 2],
  ];
  const frameColor = dim ? C.steelDark : C.ink;
  const frameOpacity = dim ? 0.35 : 1;
  return (
    <group position={[x, y + h / 2, z]}>
      <Box
        size={[w, h, d]}
        color={p.color}
        emissive={p.emissive}
        emissiveIntensity={p.emissiveIntensity * 0.5}
        opacity={dim ? 0.15 : 0.34}
        edge={p.edge}
      />
      {posts.map((pp, i) => (
        <mesh key={i} position={pp}>
          <boxGeometry args={[post, h, post]} />
          <meshStandardMaterial color={frameColor} transparent opacity={frameOpacity} roughness={0.6} />
        </mesh>
      ))}
      {[h / 2 - post / 2, -h / 2 + post / 2].map((yy, i) => (
        <mesh key={i} position={[0, yy, 0]}>
          <boxGeometry args={[w, post, d]} />
          <meshStandardMaterial color={frameColor} transparent opacity={frameOpacity} roughness={0.6} />
        </mesh>
      ))}
      {!dim &&
        Array.from({ length: Math.floor(h) }).map((_, i) => (
          <mesh key={`u${i}`} position={[0, -h / 2 + 1 + i, d / 2 - post / 2]}>
            <boxGeometry args={[w, 0.03, 0.03]} />
            <meshStandardMaterial color={C.steelDark} />
          </mesh>
        ))}
    </group>
  );
}

function Server({ obj, active, dim }: ObjProps) {
  const p = usePalette({ ...obj, color: obj.color ?? C.blue }, active, dim);
  const [x, y, z] = obj.pos;
  const [w, h, d] = obj.size ?? [0.86, 0.5, 1.2];
  return (
    <group position={[x, y, z]}>
      <Box size={[w, h, d]} color={p.color} emissive={p.emissive} emissiveIntensity={p.emissiveIntensity} opacity={p.opacity} edge={p.edge} />
      {!dim &&
        [0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[-w / 2 + 0.12 + i * 0.16, 0, d / 2 + 0.01]}>
            <boxGeometry args={[0.1, h * 0.6, 0.02]} />
            <meshStandardMaterial color={C.steelDark} />
          </mesh>
        ))}
    </group>
  );
}

function Gpu({ obj, active, dim }: ObjProps) {
  const isDie = obj.id === "die";
  const isVram = obj.id === "vram";
  const color = isDie ? C.die : isVram ? C.steelDark : C.pcb;
  const p = usePalette({ ...obj, color: obj.color ?? color }, active, dim);
  const [x, y, z] = obj.pos;
  const [w, h, d] = obj.size ?? [0.8, 0.16, 1.1];
  return (
    <group position={[x, y, z]}>
      <Box size={[w, h, d]} color={p.color} emissive={p.emissive} emissiveIntensity={p.emissiveIntensity} opacity={p.opacity} edge={p.edge} />
      {!dim && obj.id === "pcb" &&
        [-0.24, 0.24].map((fx, i) => (
          <mesh key={i} position={[fx, h / 2 + 0.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.16, 0.16, 0.08, 20]} />
            <meshStandardMaterial color={C.ink} />
          </mesh>
        ))}
    </group>
  );
}

function Switch({ obj, active, dim }: ObjProps) {
  const p = usePalette({ ...obj, color: obj.color ?? C.violet }, active, dim);
  const [x, y, z] = obj.pos;
  const [w, h, d] = obj.size ?? [0.86, 0.35, 1.2];
  return (
    <group position={[x, y, z]}>
      <Box size={[w, h, d]} color={p.color} emissive={p.emissive} emissiveIntensity={p.emissiveIntensity} opacity={p.opacity} edge={p.edge} />
      {!dim &&
        [0, 1, 2, 3, 4, 5].map((i) => (
          <mesh key={i} position={[-w / 2 + 0.12 + i * 0.12, 0, d / 2 + 0.01]}>
            <boxGeometry args={[0.06, 0.06, 0.02]} />
            <meshStandardMaterial color={i % 2 ? C.greenDeep : C.amber} emissive={i % 2 ? C.greenDeep : C.amber} emissiveIntensity={0.6} />
          </mesh>
        ))}
  </group>
  );
}

function Pdu({ obj, active, dim }: ObjProps) {
  const p = usePalette({ ...obj, color: obj.color ?? C.ink }, active, dim);
  const [x, y, z] = obj.pos;
  const [w, h, d] = obj.size ?? [0.18, 5.4, 0.3];
  return (
    <group position={[x, y, z]}>
      <Box size={[w, h, d]} color={p.color} emissive={p.emissive} emissiveIntensity={p.emissiveIntensity} opacity={p.opacity} edge={p.edge} />
      {!dim &&
        [0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[w / 2 + 0.01, -h / 2 + 0.6 + i * 0.9, 0]}>
            <boxGeometry args={[0.02, 0.12, 0.12]} />
            <meshStandardMaterial color={C.amber} />
          </mesh>
        ))}
    </group>
  );
}

function Cooling({ obj, active, dim }: ObjProps) {
  const p = usePalette({ ...obj, color: obj.color ?? C.mint }, active, dim);
  const [x, y, z] = obj.pos;
  const [w, h, d] = obj.size ?? [1.2, 2.4, 1.2];
  return (
    <group position={[x, y + h / 2, z]}>
      <Box size={[w, h, d]} color={p.color} emissive={p.emissive} emissiveIntensity={p.emissiveIntensity} opacity={p.opacity} edge={p.edge} />
      {!dim && (
        <mesh position={[0, 0, d / 2 + 0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[w * 0.32, w * 0.32, 0.06, 24]} />
          <meshStandardMaterial color={C.steelDark} />
        </mesh>
      )}
    </group>
  );
}

function Cable({ obj, active, dim }: ObjProps) {
  const p = usePalette({ ...obj, color: obj.color ?? C.rust }, active, dim);
  const [x, y, z] = obj.pos;
  return (
    <mesh position={[x, y, z]}>
      <cylinderGeometry args={[0.03, 0.03, 1.4, 8]} />
      <meshStandardMaterial color={p.color} emissive={p.emissive} emissiveIntensity={p.emissiveIntensity} transparent opacity={p.opacity} />
    </mesh>
  );
}

function Floor({ obj, dim }: ObjProps) {
  const [x, y, z] = obj.pos;
  const [w, h, d] = obj.size ?? [6, 0.3, 6];
  return (
    <group position={[x, y, z]}>
      <mesh>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color={C.paper} roughness={1} metalness={0} />
      </mesh>
      <Outline size={[w, h, d]} color={C.steel} />
    </group>
  );
}

function User({ obj, active, dim }: ObjProps) {
  const p = usePalette({ ...obj, color: obj.color ?? C.orange }, active, dim);
  const [x, y, z] = obj.pos;
  return (
    <group position={[x, y, z]}>
      {[-0.6, 0, 0.6].map((dx, i) => (
        <group key={i} position={[dx, 0, 0]}>
          <mesh position={[0, 0.5, 0]}>
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial color={p.color} emissive={p.emissive} emissiveIntensity={p.emissiveIntensity} transparent opacity={p.opacity} />
          </mesh>
          <mesh position={[0, 0.15, 0]}>
            <cylinderGeometry args={[0.16, 0.2, 0.5, 12]} />
            <meshStandardMaterial color={p.color} transparent opacity={p.opacity} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Region({ obj, active, dim }: ObjProps) {
  const p = usePalette({ ...obj, color: obj.color ?? C.violetDeep }, active, dim);
  const [x, y, z] = obj.pos;
  const geom = React.useMemo(() => new THREE.IcosahedronGeometry(1.1, 1), []);
  React.useEffect(() => () => geom.dispose(), [geom]);
  return (
    <group position={[x, y, z]}>
      <mesh geometry={geom}>
        <meshStandardMaterial color={p.color} emissive={p.emissive} emissiveIntensity={p.emissiveIntensity} transparent opacity={p.opacity} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[geom]} />
        <lineBasicMaterial color={p.edge} />
      </lineSegments>
    </group>
  );
}

function Blade({ obj, active, dim }: ObjProps) {
  const p = usePalette({ ...obj, color: obj.color ?? C.blue }, active, dim);
  const [x, y, z] = obj.pos;
  const [w, h, d] = obj.size ?? [0.86, 0.22, 1.2];
  return (
    <group position={[x, y, z]}>
      <Box size={[w, h, d]} color={p.color} emissive={p.emissive} emissiveIntensity={p.emissiveIntensity} opacity={p.opacity} edge={p.edge} />
      {!dim && (
        <mesh position={[w / 2 + 0.03, 0, 0]}>
          <boxGeometry args={[0.06, h * 0.7, d * 0.5]} />
          <meshStandardMaterial color={C.ink} />
        </mesh>
      )}
    </group>
  );
}

function Storage({ obj, active, dim }: ObjProps) {
  const p = usePalette({ ...obj, color: obj.color ?? C.greenDeep }, active, dim);
  const [x, y, z] = obj.pos;
  const [w, h, d] = obj.size ?? [0.9, 1.4, 1.2];
  const cols = 4, rows = 6;
  return (
    <group position={[x, y, z]}>
      <Box size={[w, h, d]} color={p.color} emissive={p.emissive} emissiveIntensity={p.emissiveIntensity} opacity={p.opacity} edge={p.edge} />
      {!dim && Array.from({ length: rows }).flatMap((_, r) =>
        Array.from({ length: cols }).map((__, c) => (
          <mesh key={`${r}-${c}`} position={[-w / 2 + 0.14 + c * (w / cols), -h / 2 + 0.14 + r * (h / rows), d / 2 + 0.01]}>
            <boxGeometry args={[w / cols - 0.06, h / rows - 0.06, 0.02]} />
            <meshStandardMaterial color={C.ink} />
          </mesh>
        ))
      )}
    </group>
  );
}

function Ups({ obj, active, dim }: ObjProps) {
  const p = usePalette({ ...obj, color: obj.color ?? C.amber }, active, dim);
  const [x, y, z] = obj.pos;
  const [w, h, d] = obj.size ?? [0.9, 2, 1];
  return (
    <group position={[x, y + h / 2, z]}>
      <Box size={[w, h, d]} color={p.color} emissive={p.emissive} emissiveIntensity={p.emissiveIntensity} opacity={p.opacity} edge={p.edge} />
      {!dim && (
        <mesh position={[0, h * 0.22, d / 2 + 0.01]}>
          <boxGeometry args={[w * 0.5, h * 0.16, 0.02]} />
          <meshStandardMaterial color={C.ink} emissive={C.greenDeep} emissiveIntensity={0.5} />
        </mesh>
      )}
    </group>
  );
}

function Generator({ obj, active, dim }: ObjProps) {
  const p = usePalette({ ...obj, color: obj.color ?? C.rust }, active, dim);
  const [x, y, z] = obj.pos;
  const [w, h, d] = obj.size ?? [2.4, 1.6, 1.4];
  return (
    <group position={[x, y + h / 2, z]}>
      <Box size={[w, h, d]} color={p.color} emissive={p.emissive} emissiveIntensity={p.emissiveIntensity} opacity={p.opacity} edge={p.edge} />
      {!dim && (
        <mesh position={[-w * 0.28, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[h * 0.32, h * 0.32, w * 0.4, 20]} />
          <meshStandardMaterial color={C.steelDark} />
        </mesh>
      )}
    </group>
  );
}

function Router({ obj, active, dim }: ObjProps) {
  const p = usePalette({ ...obj, color: obj.color ?? C.blueDeep }, active, dim);
  const [x, y, z] = obj.pos;
  const [w, h, d] = obj.size ?? [0.9, 0.5, 1.2];
  return (
    <group position={[x, y, z]}>
      <Box size={[w, h, d]} color={p.color} emissive={p.emissive} emissiveIntensity={p.emissiveIntensity} opacity={p.opacity} edge={p.edge} />
      {!dim && [-0.25, 0.25].map((fx, i) => (
        <mesh key={i} position={[fx, h / 2 + 0.18, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.36, 8]} />
          <meshStandardMaterial color={C.ink} />
        </mesh>
      ))}
    </group>
  );
}

function Firewall({ obj, active, dim }: ObjProps) {
  const p = usePalette({ ...obj, color: obj.color ?? C.red }, active, dim);
  const [x, y, z] = obj.pos;
  const [w, h, d] = obj.size ?? [0.9, 0.5, 1.2];
  return (
    <group position={[x, y, z]}>
      <Box size={[w, h, d]} color={p.color} emissive={p.emissive} emissiveIntensity={p.emissiveIntensity} opacity={p.opacity} edge={p.edge} />
    </group>
  );
}

function LoadBalancer({ obj, active, dim }: ObjProps) {
  const p = usePalette({ ...obj, color: obj.color ?? C.violetDeep }, active, dim);
  const [x, y, z] = obj.pos;
  const [w, h, d] = obj.size ?? [0.9, 0.5, 1.2];
  return (
    <group position={[x, y, z]}>
      <Box size={[w, h, d]} color={p.color} emissive={p.emissive} emissiveIntensity={p.emissiveIntensity} opacity={p.opacity} edge={p.edge} />
      {!dim && [-0.2, 0.2].map((dz, i) => (
        <mesh key={i} position={[0, 0, dz]} rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.08, 0.2, 12]} />
          <meshStandardMaterial color={C.ink} />
        </mesh>
      ))}
    </group>
  );
}

function Chiller({ obj, active, dim }: ObjProps) {
  const p = usePalette({ ...obj, color: obj.color ?? C.mint }, active, dim);
  const [x, y, z] = obj.pos;
  const [w, h, d] = obj.size ?? [2.2, 1.8, 2.2];
  return (
    <group position={[x, y + h / 2, z]}>
      <Box size={[w, h, d]} color={p.color} emissive={p.emissive} emissiveIntensity={p.emissiveIntensity} opacity={p.opacity} edge={p.edge} />
      {!dim && [-0.5, 0.5].map((fx, i) => (
        <mesh key={i} position={[fx, h / 2 + 0.06, 0]}>
          <cylinderGeometry args={[w * 0.22, w * 0.22, 0.12, 20]} />
          <meshStandardMaterial color={C.steelDark} />
        </mesh>
      ))}
    </group>
  );
}

function Tape({ obj, active, dim }: ObjProps) {
  const p = usePalette({ ...obj, color: obj.color ?? C.steelDark }, active, dim);
  const [x, y, z] = obj.pos;
  const [w, h, d] = obj.size ?? [0.9, 1.6, 1.2];
  return (
    <group position={[x, y + h / 2, z]}>
      <Box size={[w, h, d]} color={p.color} emissive={p.emissive} emissiveIntensity={p.emissiveIntensity} opacity={p.opacity} edge={p.edge} />
      {!dim && (
        <mesh position={[0, 0, d / 2 + 0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[w * 0.28, w * 0.28, 0.04, 20]} />
          <meshStandardMaterial color={C.ink} />
        </mesh>
      )}
    </group>
  );
}

function Cpu({ obj, active, dim }: ObjProps) {
  const p = usePalette({ ...obj, color: obj.color ?? C.die }, active, dim);
  const [x, y, z] = obj.pos;
  const [w, h, d] = obj.size ?? [0.8, 0.14, 0.8];
  return (
    <group position={[x, y, z]}>
      <Box size={[w, h, d]} color={p.color} emissive={p.emissive} emissiveIntensity={p.emissiveIntensity} opacity={p.opacity} edge={p.edge} />
    </group>
  );
}

function Ram({ obj, active, dim }: ObjProps) {
  const p = usePalette({ ...obj, color: obj.color ?? C.greenDeep }, active, dim);
  const [x, y, z] = obj.pos;
  const [w, h, d] = obj.size ?? [0.08, 0.9, 1.1];
  return (
    <group position={[x, y, z]}>
      <Box size={[w, h, d]} color={p.color} emissive={p.emissive} emissiveIntensity={p.emissiveIntensity} opacity={p.opacity} edge={p.edge} />
      {!dim && [-0.28, 0, 0.28].map((dz, i) => (
        <mesh key={i} position={[w / 2 + 0.01, 0, dz]}>
          <boxGeometry args={[0.02, h * 0.6, 0.18]} />
          <meshStandardMaterial color={C.ink} />
        </mesh>
      ))}
    </group>
  );
}

export function SceneObjectView(props: ObjProps) {
  const { obj } = props;
  const lift = props.active ? 0.12 : 0;
  const wrapped = React.useMemo(
    () => ({ ...obj, pos: [obj.pos[0], obj.pos[1] + lift, obj.pos[2]] as [number, number, number] }),
    [obj, lift]
  );
  const common = { ...props, obj: wrapped };
  return (
    <group>
      {obj.kind === "floor" && <Floor {...common} dim={props.dim} />}
      {obj.kind === "rack" && <Rack {...common} />}
      {obj.kind === "server" && <Server {...common} />}
      {obj.kind === "gpu" && <Gpu {...common} />}
      {obj.kind === "switch" && <Switch {...common} />}
      {obj.kind === "pdu" && <Pdu {...common} />}
      {obj.kind === "cooling" && <Cooling {...common} />}
      {obj.kind === "cable" && <Cable {...common} />}
      {obj.kind === "user" && <User {...common} />}
      {obj.kind === "region" && <Region {...common} />}
      {obj.kind === "blade" && <Blade {...common} />}
      {obj.kind === "storage" && <Storage {...common} />}
      {obj.kind === "ups" && <Ups {...common} />}
      {obj.kind === "generator" && <Generator {...common} />}
      {obj.kind === "router" && <Router {...common} />}
      {obj.kind === "firewall" && <Firewall {...common} />}
      {obj.kind === "lb" && <LoadBalancer {...common} />}
      {obj.kind === "chiller" && <Chiller {...common} />}
      {obj.kind === "tape" && <Tape {...common} />}
      {obj.kind === "cpu" && <Cpu {...common} />}
      {obj.kind === "ram" && <Ram {...common} />}
    </group>
  );
}

export const PALETTE = C;