'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles, MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface VillaModelProps {
  mousePosition?: { normalizedX: number; normalizedY: number };
}

export function VillaModel({ mousePosition }: VillaModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const poolRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Gentle floating rotation
      groupRef.current.rotation.y += delta * 0.12;

      // Mouse parallax tilt
      if (mousePosition) {
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          mousePosition.normalizedY * 0.08,
          0.05
        );
        groupRef.current.rotation.z = THREE.MathUtils.lerp(
          groupRef.current.rotation.z,
          -mousePosition.normalizedX * 0.08,
          0.05
        );
      }
    }

    if (poolRef.current) {
      // Subtly animate water material pulse
      const time = state.clock.getElapsedTime();
      (poolRef.current.material as THREE.MeshStandardMaterial).opacity =
        0.75 + Math.sin(time * 1.5) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.6, 0]} scale={[0.85, 0.85, 0.85]}>
      {/* --- BASE / FOUNDATION PLATFORM --- */}
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[6.4, 0.3, 4.4]} />
        <meshStandardMaterial color="#17191C" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* --- INFINITY POOL --- */}
      <mesh ref={poolRef} position={[1.8, -0.02, 1.2]}>
        <boxGeometry args={[2.4, 0.05, 1.6]} />
        <meshStandardMaterial
          color="#006699"
          roughness={0.1}
          metalness={0.9}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* --- POOL DECK (TRAVERTINE / CONCRETE) --- */}
      <mesh position={[1.8, -0.04, 1.2]}>
        <boxGeometry args={[2.7, 0.04, 1.9]} />
        <meshStandardMaterial color="#E5E0D8" roughness={0.4} />
      </mesh>

      {/* --- GROUND FLOOR GLASS LIVING ROOM --- */}
      <mesh position={[-0.8, 0.6, 0.2]}>
        <boxGeometry args={[3.6, 1.3, 2.8]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transmission={0.85}
          opacity={1}
          transparent
          roughness={0.05}
          ior={1.4}
          thickness={0.5}
        />
      </mesh>

      {/* Ground Floor Interior Floor (Warm Amber Glow) */}
      <mesh position={[-0.8, 0.02, 0.2]}>
        <boxGeometry args={[3.4, 0.02, 2.6]} />
        <meshStandardMaterial color="#D4AF37" roughness={0.3} metalness={0.5} />
      </mesh>

      {/* --- FIRST FLOOR CANTILEVERED UPPER SUITE --- */}
      <mesh position={[0.4, 1.8, -0.2]}>
        <boxGeometry args={[4.2, 1.1, 2.6]} />
        <meshStandardMaterial color="#0F1012" roughness={0.3} metalness={0.9} />
      </mesh>

      {/* Upper Suite Panoramic Front Glass Wall */}
      <mesh position={[0.4, 1.8, 1.11]}>
        <planeGeometry args={[4.0, 0.9]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transmission={0.9}
          transparent
          roughness={0.05}
          metalness={0.1}
        />
      </mesh>

      {/* Architectural Timber Louvers / Slats Accent */}
      <group position={[-1.7, 1.8, 1.12]}>
        {[-0.3, -0.1, 0.1, 0.3].map((x, i) => (
          <mesh key={i} position={[x, 0, 0]}>
            <boxGeometry args={[0.04, 0.9, 0.02]} />
            <meshStandardMaterial color="#C5A059" roughness={0.3} />
          </mesh>
        ))}
      </group>

      {/* --- STRUCTURAL STEEL SUPPORT COLUMNS --- */}
      <mesh position={[2.2, 0.6, 0.8]}>
        <cylinderGeometry args={[0.06, 0.06, 1.5, 12]} />
        <meshStandardMaterial color="#22252A" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[2.2, 0.6, -0.8]}>
        <cylinderGeometry args={[0.06, 0.06, 1.5, 12]} />
        <meshStandardMaterial color="#22252A" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* --- FLOATING ARCHITECTURAL ROOF SLAB --- */}
      <mesh position={[0.2, 2.45, -0.2]}>
        <boxGeometry args={[4.6, 0.15, 3.0]} />
        <meshStandardMaterial color="#1C1E22" roughness={0.3} metalness={0.7} />
      </mesh>

      {/* --- AMBIENT INTERIOR LIGHTING (WARM GOLD) --- */}
      <pointLight position={[-0.8, 0.7, 0.2]} intensity={2.5} color="#FFD700" distance={6} />
      <pointLight position={[0.4, 1.8, 0]} intensity={2.0} color="#FFA500" distance={5} />
      <pointLight position={[1.8, 0.2, 1.2]} intensity={1.5} color="#00E5FF" distance={4} />

      {/* --- FLOATING DECORATIVE GLASS CARDS --- */}
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.5}>
        <mesh position={[-2.8, 2.2, 1.5]} rotation={[0.2, 0.4, -0.1]}>
          <boxGeometry args={[1.2, 0.7, 0.04]} />
          <meshPhysicalMaterial
            color="#ffffff"
            transmission={0.9}
            transparent
            opacity={0.7}
            roughness={0.1}
          />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
        <mesh position={[2.8, 2.6, -1.2]} rotation={[-0.1, -0.3, 0.2]}>
          <boxGeometry args={[1.0, 0.6, 0.04]} />
          <meshPhysicalMaterial
            color="#D4AF37"
            transmission={0.6}
            transparent
            opacity={0.6}
            roughness={0.2}
          />
        </mesh>
      </Float>

      {/* --- AMBIENT LUXURY DUST PARTICLES --- */}
      <Sparkles count={45} scale={8} size={2.5} speed={0.4} opacity={0.6} color="#D4AF37" />
    </group>
  );
}
