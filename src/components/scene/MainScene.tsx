'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import ScrollCamera from './ScrollCamera';
import ForestEnvironment from './ForestEnvironment';
import VolumetricRays from './VolumetricRays';
import Fireflies from './Fireflies';
import SceneEffects from './SceneEffects';
import IntroSection from './sections/IntroSection';
import AboutSection from './sections/AboutSection';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import EducationSection from './sections/EducationSection';
import ContactSection from './sections/ContactSection';

function SceneContent() {
  return (
    <>
      <ScrollCamera />
      <ForestEnvironment />
      <VolumetricRays />
      <Fireflies />
      <IntroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
      <SceneEffects />
    </>
  );
}

export default function MainScene() {
  return (
    <div className="fixed inset-0 w-full h-full">
      <Canvas
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
        camera={{
          position: [0, 0, 4],
          fov: 55,
          near: 0.1,
          far: 100,
        }}
        dpr={[1, 2]}
        frameloop="always"
      >
        <color attach="background" args={['#030712']} />
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
