'use client';

import { Html } from '@react-three/drei';
import { ReactNode } from 'react';

type GlassPanelProps = {
  position: [number, number, number];
  width?: number;
  height?: number;
  children: ReactNode;
  className?: string;
};

export default function GlassPanel({
  position,
  width = 320,
  height = 200,
  children,
  className = '',
}: GlassPanelProps) {
  return (
    <group position={position}>
      <Html
        transform
        center
        distanceFactor={8}
        style={{
          width,
          height,
          pointerEvents: 'auto',
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div
          className={`glass-panel rounded-lg p-6 ${className}`}
          style={{
            width: '100%',
            height: '100%',
            minHeight: 120,
          }}
        >
          {children}
        </div>
      </Html>
    </group>
  );
}
