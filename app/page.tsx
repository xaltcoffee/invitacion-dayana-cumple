'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { CountdownTimer } from '../components/ui/CountdownTimer';
import { InvitationCard } from '../components/ui/InvitationCard';
import FlappyBird from '../components/Game/FlappyBird';

export default function Page() {
  return (
    <main className="relative w-full bg-black min-h-screen overflow-x-hidden">
      {/* Floating Background Glows */}
      <div className="fixed inset-0 bg-radial-gradient from-[#1a0033] to-black opacity-50 pointer-events-none"></div>
      <div className="fixed -inset-10 bg-[#ff00ff] opacity-10 blur-[120px] rounded-full"></div>

      {/* --- SECTION 1: HERO --- */}
      <section className="relative h-screen w-full flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative z-10 w-full max-w-md flex flex-col items-center space-y-8"
        >
          {/* Magic Photo Frame */}
          <div className="magic-photo-frame w-full aspect-[9/16] md:aspect-square overflow-hidden shadow-[0_0_60px_rgba(255,0,255,0.6)] group hover:scale-105 transition-transform duration-500">
            <video
              src="/img/fo.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            >
              Tu navegador no soporta videos.
            </video>
          </div>

          <div className="flex flex-col items-center space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-4xl md:text-5xl font-bungee neon-glow-pink text-center"
            >
              ✨ Dayana ✨
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="glass p-6 rounded-[2rem] border border-white/20 shadow-xl"
            >
              <div className="flex flex-col items-center gap-4">
                <h3 className="font-bungee text-lg text-white/80 flex items-center gap-2 uppercase tracking-widest">
                  <span className="text-turquoise-400">⏳</span> Faltan:
                </h3>
                <CountdownTimer targetDate="2026-06-28T23:59:59" />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Animated Scroll Down Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span className="text-white/50 text-[10px] uppercase tracking-[0.3em] font-bungee">Desliza</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-white text-2xl"
          >
            ↓
          </motion.div>
        </div>
      </section>

      {/* --- SECTION 2: DETAILS --- */}
      <section className="relative h-screen w-full flex items-center justify-center p-4">
        <div className="relative z-10 w-full max-w-lg flex justify-center">
          <InvitationCard />
        </div>
      </section>

      {/* --- SECTION 3: GAME --- */}
      <section className="relative h-screen w-full flex items-center justify-center text-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 glass p-8 max-w-sm w-full border-2 border-pink-500/50 bg-pink-500/10 rounded-[2.5rem] space-y-6"
        >
          <h3 className="font-bungee text-3xl neon-glow-pink mb-4">🎮 Mini Juego 🎮</h3>
          <p className="text-white/80 font-medium text-sm mb-6">
            ¡Diviértete un poco antes de la fiesta! <br/> Ayuda a Stitch a volar.
          </p>

          <div className="relative w-full aspect-[276/414] rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl group">
            <FlappyBird />
            <div className="absolute inset-0 pointer-events-none ring-inset ring-4 ring-pink-500/20 rounded-2xl"></div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
