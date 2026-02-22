'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TIME_SCALE } from '@/lib/cinematic';

const RAY_COLOR = new THREE.Color('#f5e6c8');

function RayPlane({
  position,
  rotation,
  width,
  height,
  opacity,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  width: number;
  height: number;
  opacity: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const timeOffset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (!mesh.current?.material) return;
    const t = state.clock.elapsedTime * TIME_SCALE * 0.4 + timeOffset;
    (mesh.current.material as THREE.MeshBasicMaterial).opacity =
      opacity * (0.4 + 0.25 * Math.sin(t));
  });

  const gradientTexture = useMemo(() => {
    const h = 64;
    const data = new Uint8Array(4 * h);
    for (let i = 0; i < h; i++) {
      const a = (i / h) ** 1.2;
      data[i * 4] = 245;
      data[i * 4 + 1] = 230;
      data[i * 4 + 2] = 200;
      data[i * 4 + 3] = Math.floor(255 * a * 0.5);
    }
    const tex = new THREE.DataTexture(data, 1, h);
    tex.needsUpdate = true;
    return tex;
  }, []);

  return (
    <mesh
      ref={mesh}
      position={position}
      rotation={rotation}
      renderOrder={1}
    >
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial
        map={gradientTexture}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
        color={RAY_COLOR}
      />
    </mesh>
  );
}

export default function VolumetricRays() {
  const rays = useMemo(() => {
    const out: { position: [number, number, number]; rotation: [number, number, number]; width: number; height: number; opacity: number }[] = [];
    const origin = [12, 14, 8] as const;
    for (let i = 0; i < 5; i++) {
      const spread = (i - 2) * 0.4;
      out.push({
        position: [origin[0] + spread * 3, origin[1] - i * 1.5, origin[2] - i * 2],
        rotation: [-0.5 - i * 0.08, 0.3, 0.2],
        width: 3 + Math.random() * 4,
        height: 18 + Math.random() * 8,
        opacity: 0.06 + Math.random() * 0.04,
      });
    }
    return out;
  }, []);

  return (
    <group position={[-6, -2, 0]}>
      {rays.map((r, i) => (
        <RayPlane
          key={i}
          position={r.position}
          rotation={r.rotation}
          width={r.width}
          height={r.height}
          opacity={r.opacity}
        />
      ))}
    </group>
  );
}
