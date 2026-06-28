'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function CountdownTimer({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = new Date(targetDate).getTime() - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const format = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="flex gap-2 sm:gap-6 font-black text-7xl sm:text-8xl md:text-9xl text-white scale-110 sm:scale-100">
      <div className="flex flex-col items-center min-w-[60px] sm:min-w-fit">
        <motion.span
          key={timeLeft.days}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-white neon-glow-blue"
        >
          {format(timeLeft.days)}
        </motion.span>
        <span className="text-[10px] sm:text-xs uppercase tracking-widest text-white/60 mt-2 font-bungee">Días</span>
      </div>
      <div className="flex items-center justify-center text-4xl sm:text-6xl md:text-7xl opacity-50 neon-glow-blue font-bold">:</div>
      <div className="flex flex-col items-center min-w-[60px] sm:min-w-fit">
        <motion.span
          key={timeLeft.hours}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-white neon-glow-blue"
        >
          {format(timeLeft.hours)}
        </motion.span>
        <span className="text-[10px] sm:text-xs uppercase tracking-widest text-white/60 mt-2 font-bungee">Horas</span>
      </div>
      <div className="flex items-center justify-center text-4xl sm:text-6xl md:text-7xl opacity-50 neon-glow-blue font-bold">:</div>
      <div className="flex flex-col items-center min-w-[60px] sm:min-w-fit">
        <motion.span
          key={timeLeft.minutes}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-white neon-glow-blue"
        >
          {format(timeLeft.minutes)}
        </motion.span>
        <span className="text-[10px] sm:text-xs uppercase tracking-widest text-white/60 mt-2 font-bungee">Mins</span>
      </div>
      <div className="flex items-center justify-center text-4xl sm:text-6xl md:text-7xl opacity-50 neon-glow-blue font-bold">:</div>
      <div className="flex flex-col items-center min-w-[60px] sm:min-w-fit">
        <motion.span
          key={timeLeft.seconds}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-white neon-glow-blue"
        >
          {format(timeLeft.seconds)}
        </motion.span>
        <span className="text-[10px] sm:text-xs uppercase tracking-widest text-white/60 mt-2 font-bungee">Segs</span>
      </div>
    </div>
  );
}
