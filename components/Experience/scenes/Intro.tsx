'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';

export default function Intro() {
  const [step, setStep] = useState(0);
  const lightRef = useRef<THREE.PointLight>(null);
  const cakeRef = useRef<THREE.Group>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { setExperienceState } = useStore();

  useEffect(() => {
    // Initialize audio
    audioRef.current = new Audio('/music/hbd.mpeg');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    // Most browsers block autoplay. We will try to play, but we'll
    // primarily rely on the "Begin Journey" button to ensure it plays.
    const playMusic = async () => {
      try {
        await audioRef.current?.play();
      } catch (e) {
        console.log("Autoplay blocked, waiting for user interaction");
      }
    };
    playMusic();

    const timer = setInterval(() => {
      setStep((prev) => (prev < 3 ? prev + 1 : prev));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useFrame((state) => {
    if (lightRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
      lightRef.current.intensity = 2 * scale;
    }
    if (cakeRef.current) {
      cakeRef.current.rotation.y += 0.005;
    }
    // Candle flickering effect
    if (step === 2) {
       const candle = cakeRef.current?.children[1]?.children[1] as THREE.Mesh;
       if (candle && candle.material) {
         (candle.material as THREE.MeshStandardMaterial).emissiveIntensity = 2 + Math.sin(state.clock.elapsedTime * 10) * 0.5;
       }
    }
  });

  return (
    <group>
      <Particles count={200} />

      <mesh position={[0, 0, 0]} visible={step >= 1}>
        <sphereGeometry args={[0.1, 32, 32]} />
        <meshStandardMaterial color="#0077be" emissive="#0077be" emissiveIntensity={10} />
        <pointLight ref={lightRef} color="#0077be" intensity={5} distance={10} />
      </mesh>

      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
        <group ref={cakeRef} position={[0, -1, 0]} scale={step === 2 ? 1 : 0}>
          <mesh castShadow>
            <cylinderGeometry args={[0.5, 0.5, 0.8, 32]} />
            <meshStandardMaterial color="#a2d2ff" />
          </mesh>
          <group position={[0, 0.5, 0]}>
             <mesh position={[0,0,0]}><cylinderGeometry args={[0.02, 0.02, 0.3]} /><meshStandardMaterial color="white" /></mesh>
             <mesh position={[0,0.2,0]}><sphereGeometry args={[0.05]} /><meshStandardMaterial color="#ffcc00" emissive="#ffcc00" emissiveIntensity={2} /></mesh>
          </group>
        </group>
      </Float>
    </group>
  );
}

function Particles({ count }: { count: number }) {
  const points = React.useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) p[i] = (Math.random() - 0.5) * 20;
    return p;
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={points}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#ffffff" transparent opacity={0.4} sizeAttenuation />
    </points>
  );
}
