'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Image } from '@react-three/drei';
import * as THREE from 'three';
import { useScrollTimeline } from '@/hooks/useScrollTimeline';

const MEMORIES = [
  { url: 'https://picsum.photos/id/10/400/600', pos: [-3, 1, -2], rotation: [0.1, 0, 0], text: 'Un momento especial' },
  { url: 'https://picsum.photos/id/20/400/600', pos: [3, 0, -3], rotation: [-0.1, 0, 0.1], text: 'Risas infinitas' },
  { url: 'https://picsum.photos/id/30/400/600', pos: [0, -1, -5], rotation: [0, 0.2, -0.1], text: 'Aventuras juntos' },
  { url: 'https://picsum.photos/id/40/400/600', pos: [-4, -2, -4], rotation: [0.2, 0, 0.2], text: 'Sigue sonriendo' },
  { url: 'https://picsum.photos/id/50/400/600', pos: [4, 1, -6], rotation: [-0.2, 0, -0.2], text: 'El mejor día' },
  { url: 'https://picsum.photos/id/60/400/600', pos: [-2, -3, -7], rotation: [0, 0.1, 0.1], text: 'Diversión total' },
  { url: 'https://picsum.photos/id/70/400/600', pos: [2, -2, -8], rotation: [0.1, 0, -0.1], text: 'Momentos mágicos' },
  { url: 'https://picsum.photos/id/80/400/600', pos: [0, 2, -9], rotation: [-0.1, 0, 0], text: 'Celebrando la vida' },
] as const;

export default function MemoryWall() {
  const groupRef = useRef<THREE.Group>(null);
  const scrollProgress = React.useRef(0);

  useScrollTimeline('memory-section', (progress) => {
    scrollProgress.current = progress;
  });

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.position.z = THREE.MathUtils.lerp(-12, 2, scrollProgress.current);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(0, 0.4, scrollProgress.current);
  });

  return (
    <group ref={groupRef} position={[0, 0, -10]}>
      {MEMORIES.map((mem, i) => (
        <Float key={i} speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <group position={mem.pos as [number, number, number]} rotation={mem.rotation as [number, number, number]}>
            <mesh castShadow>
              <planeGeometry args={[1.4, 1.8]} />
              <meshStandardMaterial color="#ffffff" roughness={0.3} />
            </mesh>
            <Image
              url={mem.url}
              position={[0, 0.1, 0.02]}
              scale={[1.2, 1.2, 1] as any}
              transparent
            />
            <mesh position={[0, -0.4, 0.03]}>
              <planeGeometry args={[0.8, 0.1]} />
              <meshStandardMaterial color="#eee" />
            </mesh>
          </group>
        </Float>
      ))}
    </group>
  );
}
