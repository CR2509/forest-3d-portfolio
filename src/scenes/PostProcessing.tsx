'use client';

import { EffectComposer, Bloom, DepthOfField } from '@react-three/postprocessing';

export default function PostProcessing() {
  return (
    <EffectComposer>
      <Bloom intensity={0.35} luminanceThreshold={0.65} luminanceSmoothing={0.4} mipmapBlur />
      <DepthOfField focusDistance={0.02} focalLength={0.025} bokehScale={1.2} />
    </EffectComposer>
  );
}
