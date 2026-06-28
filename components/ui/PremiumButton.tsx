'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface PremiumButtonProps {
  text: string;
  onClick: () => void;
  variant?: 'blue' | 'pink' | 'white';
  className?: string;
}

export function PremiumButton({ text, onClick, variant = 'blue', className = '' }: PremiumButtonProps) {
  const variants = {
    blue: 'bg-gradient-to-r from-[#00ced1] to-[#a020f0] text-white shadow-lg shadow-[#00ced1]/30 hover:shadow-[#00ced1]/50',
    pink: 'bg-gradient-to-r from-[#ff00ff] to-[#a020f0] text-white shadow-lg shadow-[#ff00ff]/30 hover:shadow-[#ff00ff]/50',
    white: 'bg-white text-[#a020f0] shadow-[0_0_30px_rgba(255,255,255,0.5)]',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.1, rotate: [0, -1, 1, 0] }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className={`px-8 py-4 rounded-full font-black transition-all ${variants[variant]} ${className}`}
    >
      {text}
    </motion.button>
  );
}
