'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '@/store/useStore';
import { useScrollTimeline } from '@/hooks/useScrollTimeline';

export default function BlowCandles() {
  const groupRef = useRef<THREE.Group>(null);
  const { candlesBlown, setCandlesBlown } = useStore();
  const scrollProgress = React.useRef(0);

  useScrollTimeline('candles-section', (progress) => {
    scrollProgress.current = progress;
  });

  useFrame((state) => {
    if (!groupRef.current) return;

    const p = scrollProgress.current;
    groupRef.current.position.z = THREE.MathUtils.lerp(-5, 0, p * 2);
    groupRef.current.rotation.y += 0.002;
  });

  return (
    <group ref={groupRef} position={[0, 0, -5]}>
      {/* We'll use a simplified representation of the cake here too,
          or a separate focused model for the interaction */}
      <mesh castShadow position={[0, 0, 0]}>
        <cylinderGeometry args={[1, 1, 1.2, 32]} />
        <meshStandardMaterial color="#f5d0ce" />
      </mesh>

      <group position={[0, 1.2, 0]}>
        {Array.from({ length: 5 }).map((_, i) => {
          const angle = (i / 5) * Math.PI * 2;
          const x = Math.cos(angle) * 0.4;
          const z = Math.sin(angle) * 0.4;
          return (
            <group key={i} position={[x, 0, z]}>
              <mesh>
                <cylinderGeometry args={[0.03, 0.03, 0.4, 8]} />
                <meshStandardMaterial color="#fff" />
              </mesh>
              {/* Flame that disappears when candlesBlown is true */}
              <mesh position={[0, 0.25, 0]} visible={!candlesBlown}>
                <sphereGeometry args={[0.06, 8, 8]} />
                <meshStandardMaterial color="#ffaa00" emissive="#ffaa00" emissiveIntensity={2} />
              </mesh>
              {/* Smoke particle appears when blown */}
              {candlesBlown && (
                <mesh position={[0, 0.3, 0]}>
                  <sphereGeometry args={[0.03]} />
                  <meshStandardMaterial color="#ccc" transparent opacity={0.5} />
                </mesh>
              )}
            </group>
          );
        })}
      </group>
    </group>
  );
}
