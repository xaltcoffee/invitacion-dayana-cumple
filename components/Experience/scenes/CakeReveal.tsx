'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Cylinder, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useScrollTimeline } from '@/hooks/useScrollTimeline';

export default function CakeReveal() {
  const groupRef = useRef<THREE.Group>(null);
  const candlesRef = useRef<THREE.Group>(null);
  const scrollProgress = React.useRef(0);

  useScrollTimeline('cake-section', (progress) => {
    scrollProgress.current = progress;
  });

  useFrame((state) => {
    if (!groupRef.current) return;

    const p = scrollProgress.current;

    groupRef.current.position.y = THREE.MathUtils.lerp(-2, 0, p);
    groupRef.current.position.z = THREE.MathUtils.lerp(-5, 2, p);
    groupRef.current.rotation.y += 0.005;

    if (candlesRef.current) {
      candlesRef.current.children.forEach((candle, i) => {
        const flame = candle.children[1];
        if (flame) {
          const trigger = (i + 1) / candlesRef.current.children.length;
          flame.visible = p > trigger * 0.5;
          flame.scale.setScalar(0.5 + Math.sin(state.clock.elapsedTime * 10 + i) * 0.1);
        }
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -10]}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        {/* Premium Cake Plate */}
        <mesh position={[0, -0.6, 0]} castShadow>
          <cylinderGeometry args={[1.6, 1.7, 0.1, 32]} />
          <meshStandardMaterial color="#ffffff" roughness={0} metalness={0.9} />
        </mesh>

        {/* Bottom Layer - KPop Purple */}
        <mesh position={[0, -0.1, 0]} castShadow>
          <cylinderGeometry args={[1, 1, 0.8, 32]} />
          <meshStandardMaterial color="#a020f0" emissive="#a020f0" emissiveIntensity={0.2} />
        </mesh>

        {/* Middle Layer - Neon Pink */}
        <mesh position={[0, 0.4, 0]} castShadow>
          <cylinderGeometry args={[0.7, 0.7, 0.6, 32]} />
          <meshStandardMaterial color="#ff00ff" />
        </mesh>

        {/* Top Layer - Turquoise Gloss */}
        <mesh position={[0, 0.8, 0]} castShadow>
          <cylinderGeometry args={[0.5, 0.5, 0.4, 32]} />
          <meshStandardMaterial color="#00ced1" roughness={0.1} metalness={0.1} />
        </mesh>

        {/* K-Pop Sprinkles */}
        {Array.from({ length: 40 }).map((_, i) => {
          const angle = Math.random() * Math.PI * 2;
          const radius = Math.random() * 0.4;
          return (
            <mesh key={`sprinkle-${i}`} position={[Math.cos(angle) * radius, 0.8, Math.sin(angle) * radius]}>
              <sphereGeometry args={[0.03]} />
              <meshStandardMaterial color={['#ffd700', '#ff00ff', '#00ced1', '#ffffff'][Math.floor(Math.random() * 4)]} />
            </mesh>
          );
        })}

        {/* Candles */}
        <group ref={candlesRef} position={[0, 1.1, 0]}>
          {Array.from({ length: 10 }).map((_, i) => {
            const angle = (i / 10) * Math.PI * 2;
            const x = Math.cos(angle) * 0.3;
            const z = Math.sin(angle) * 0.3;
            return (
              <group key={i} position={[x, 0, z]}>
                <mesh>
                  <cylinderGeometry args={[0.03, 0.03, 0.4, 8]} />
                  <meshStandardMaterial color="#FFFFFF" />
                </mesh>
                <mesh position={[0, 0.25, 0]}>
                  <sphereGeometry args={[0.07, 8, 8]} />
                  <meshStandardMaterial color="#ffd700" emissive="#ffd700" emissiveIntensity={8} />
                </mesh>
              </group>
            );
          })}
        </group>
      </Float>
    </group>
  );
}
