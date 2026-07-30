'use client';

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { VillaModel } from './VillaModel';

interface VillaSceneProps {
  mousePosition?: { normalizedX: number; normalizedY: number };
}

function LoadingFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-transparent">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-[var(--gold)] border-t-transparent rounded-full animate-spin" />
        <span className="text-xs uppercase tracking-widest text-white/50 font-light">
          Rendering Architectural Model...
        </span>
      </div>
    </div>
  );
}

export default function VillaScene({ mousePosition }: VillaSceneProps) {
  return (
    <div className="w-full h-full relative overflow-hidden">
      <Suspense fallback={<LoadingFallback />}>
        <Canvas
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          className="w-full h-full"
        >
          <PerspectiveCamera makeDefault position={[0, 1.2, 7.5]} fov={45} />
          
          {/* Light Ambient Lighting (No Expensive Real-time Shadow Maps) */}
          <ambientLight intensity={0.8} />
          <directionalLight position={[10, 15, 8]} intensity={1.5} color="#FFF8E7" />
          <directionalLight position={[-8, -5, -6]} intensity={0.4} color="#85A6CC" />

          {/* Villa Model */}
          <VillaModel mousePosition={mousePosition} />

          {/* Smooth Subtle Orbit Controls (Disabled Zoom for Fixed Luxury Framing) */}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 3}
            rotateSpeed={0.4}
          />
        </Canvas>
      </Suspense>
    </div>
  );
}
