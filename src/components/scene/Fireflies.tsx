'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TIME_SCALE } from '@/lib/cinematic';

const EMERALD = new THREE.Color('#10b981');

function ParticleLayer({
  count,
  size,
  opacity,
  spread,
  yMin,
  yMax,
  depthCenter,
  depthSpread,
}: {
  count: number;
  size: number;
  opacity: number;
  spread: number;
  yMin: number;
  yMax: number;
  depthCenter: number;
  depthSpread: number;
}) {
  const points = useRef<THREE.Points>(null);
  const { positions, baseY } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const y = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread;
      const py = yMin + Math.random() * (yMax - yMin);
      y[i] = py;
      pos[i * 3 + 1] = py;
      pos[i * 3 + 2] = depthCenter + (Math.random() - 0.5) * depthSpread;
    }
    return { positions: pos, baseY: y };
  }, [count, spread, yMin, yMax, depthCenter, depthSpread]);

  useFrame((state) => {
    if (!points.current) return;
    const pos = points.current.geometry.attributes.position.array as Float32Array;
    const time = state.clock.elapsedTime * TIME_SCALE;
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] = baseY[i] + Math.sin(time * 1.7 + i * 0.3) * 0.25;
    }
    points.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={EMERALD}
        transparent
        opacity={opacity}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function Fireflies() {
  return (
    <>
      {/* Far layer — small, many, more spread */}
      <ParticleLayer
        count={50}
        size={0.06}
        opacity={0.5}
        spread={42}
        yMin={0.3}
        yMax={9}
        depthCenter={-20}
        depthSpread={18}
      />
      {/* Mid layer */}
      <ParticleLayer
        count={45}
        size={0.1}
        opacity={0.75}
        spread={28}
        yMin={0.5}
        yMax={7}
        depthCenter={-5}
        depthSpread={14}
      />
      {/* Near layer — larger, fewer */}
      <ParticleLayer
        count={35}
        size={0.14}
        opacity={0.9}
        spread={18}
        yMin={0.8}
        yMax={5}
        depthCenter={8}
        depthSpread={10}
      />
    </>
  );
}
