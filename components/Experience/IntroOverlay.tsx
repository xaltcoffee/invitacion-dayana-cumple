'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { PremiumButton } from '@/components/ui/PremiumButton';

export default function CinematicIntro() {
  const { setExperienceState } = useStore();
  const [videoFinished, setVideoFinished] = useState(true); // Default to true to skip video

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden">
      <AnimatePresence>
        {videoFinished && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10 flex flex-col items-center justify-center text-center p-4 space-y-6"
          >
            <h1 className="text-5xl md:text-7xl font-bold neon-glow-blue italic">
              ✨ You're Invited ✨
            </h1>
            <p className="text-xl md:text-2xl text-white/70 font-light tracking-wide">
              To a very special birthday celebration
            </p>
            <div className="pt-10">
              <PremiumButton
                text="Begin the Journey"
                onClick={() => {
                  setExperienceState('JOURNEY');
                  const audio = new Audio('/music/hbd.mpeg');
                  audio.loop = true;
                  audio.volume = 0.5;
                  audio.play().catch(e => console.log("Audio playback failed:", e));
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
