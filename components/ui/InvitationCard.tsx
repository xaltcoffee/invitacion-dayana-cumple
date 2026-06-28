'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function InvitationCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="relative group"
    >
      {/* K-Pop Neon Ambient Glow */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-[#ff00ff] via-[#a020f0] to-[#00ced1] rounded-[3rem] blur-3xl opacity-30 group-hover:opacity-50 transition-all duration-1000"></div>

      {/* Elegant Frame Ornamentals - Tropical & Chic */}
      <div className="absolute -top-6 -left-6 text-4xl opacity-80 group-hover:rotate-12 transition-transform duration-500">🌸</div>
      <div className="absolute -bottom-6 -right-6 text-4xl opacity-80 group-hover:-rotate-12 transition-transform duration-500">⭐</div>
      <div className="absolute top-1/2 -right-8 text-3xl opacity-60 group-hover:translate-x-2 transition-transform duration-700">✨</div>
      <div className="absolute top-1/2 -left-8 text-3xl opacity-60 group-hover:-translate-x-2 transition-transform duration-700">💎</div>

      {/* The Luxury Glass Card */}
      <div className="relative glass p-8 md:p-16 rounded-[2.5rem] max-w-lg w-full text-center border border-white/30 shadow-[0_0_60px_rgba(160,32,240,0.4)] overflow-hidden">

        {/* Subtle Texture Overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/carbon-fibre.png')]"></div>

        {/* Top Neon Accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1.5 bg-gradient-to-r from-transparent via-[#ff00ff] to-transparent rounded-full opacity-100"></div>

        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-2 uppercase tracking-[0.5em] text-[#00ced1] text-xs font-black"
          >
            Súper Invitación Especial
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-b from-white via-white to-[#a020f0] bg-clip-text text-transparent italic tracking-tighter"
          >
            🎉 ¡ESTÁS <br/> INVITADA! 🎉
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mb-10"
          >
            <span className="relative inline-block">
              <span className="text-3xl md:text-4xl font-black text-[#ff00ff] relative z-10 drop-shadow-sm">Dayana cumple 10 años</span>
              <div className="absolute -bottom-1 left-0 w-full h-2 bg-[#ff00ff]/30 rounded-full blur-sm"></div>
            </span>
          </motion.div>

          <p className="text-white/80 mb-12 text-lg italic font-medium leading-relaxed px-6">
            "Ven a celebrar una tarde llena de <span className="text-[#00ced1] font-bold">estilo</span>, <span className="text-[#ff00ff] font-bold">brillos</span> y muchas <span className="text-[#ffd700] font-bold">sorpresas</span>"
          </p>

          <div className="grid grid-cols-1 gap-4 text-white font-medium">
            <div className="flex items-center gap-5 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all group-item">
              <div className="bg-[#00ced1]/20 p-3 rounded-xl text-2xl group-hover:scale-110 transition-transform">📅</div>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-widest text-white/40">Fecha</p>
                <p className="text-lg font-bold">Domingo, 28 de Junio</p>
              </div>
            </div>

            <div className="flex items-center gap-5 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all group-item">
              <div className="bg-[#ff00ff]/20 p-3 rounded-xl text-2xl group-hover:scale-110 transition-transform">🕒</div>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-widest text-white/40">Hora</p>
                <p className="text-lg font-bold">14:00 PM</p>
              </div>
            </div>

            <div className="flex items-center gap-5 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all group-item">
              <div className="bg-[#ffd700]/20 p-3 rounded-xl text-2xl group-hover:scale-110 transition-transform">📍</div>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-widest text-white/40">Lugar</p>
                <p className="text-lg font-bold">
                  <a href="https://maps.app.goo.gl/A7eGU6ZhM3WCHt49A" target="_blank" rel="noopener noreferrer" className="text-[#00ced1] hover:text-white underline decoration-[#00ced1]/50 transition-colors">
                    Xalt Coffee
                  </a>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all group-item">
              <div className="bg-[#a020f0]/20 p-3 rounded-xl text-2xl group-hover:scale-110 transition-transform">📱</div>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-widest text-white/40">Consultas</p>
                <p className="text-lg font-bold">76489479</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Accent */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#a020f0] to-transparent opacity-100"></div>
      </div>
    </motion.div>
  );
}
