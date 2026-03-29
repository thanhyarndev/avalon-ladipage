"use client";
import React from "react";
import { Database, Mail, Layout, MessageSquare, Calendar } from "lucide-react";
import { motion, Variants } from "framer-motion";

const icons = [Database, Mail, Layout, MessageSquare, Calendar];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
  }
};

export function AIAgentShowcase() {
  return (
    <section className="relative min-h-screen bg-[#030712] py-32 px-6 md:px-12 flex flex-col items-center justify-center overflow-hidden z-10 border-t border-slate-800">
      {/* Background Glow */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[50vw] bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.1)_0%,transparent_70%)] blur-[120px] pointer-events-none" 
      />

      {/* Header Text */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-20 text-center max-w-3xl mb-16 md:mb-24 flex flex-col items-center"
      >
        <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-slate-500 mb-6 font-[family-name:var(--font-inter)] font-medium">
          The Bridge
        </span>
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-light tracking-tight mb-6 font-[family-name:var(--font-outfit)] text-white drop-shadow-[0_0_40px_rgba(255,255,255,0.1)]">
          Your business AI agent
        </h2>
        <p className="text-lg md:text-2xl text-slate-400 font-[family-name:var(--font-inter)] font-light leading-relaxed max-w-2xl mx-auto">
          The bridge between your existing business tools and AI &mdash; <span className="text-white">without rebuilding anything.</span>
        </p>
      </motion.div>

      {/* Video Showcase Container */}
      <motion.div 
        initial={{ opacity: 0, y: 100, scale: 0.85, rotateX: 15 }}
        whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
        viewport={{ once: true, margin: "-150px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-6xl mx-auto z-20 group perspective-[1000px]"
      >
        {/* Glowing border effect behind */}
        <div className="absolute -inset-[1px] rounded-[1.5rem] md:rounded-[2.5rem] bg-gradient-to-b from-white/20 to-transparent opacity-30 blur-[2px] pointer-events-none" />
        
        {/* Main Window */}
        <div className="relative rounded-[1.5rem] md:rounded-[2.5rem] border border-white/10 bg-[#0a0a0a]/80 backdrop-blur-2xl shadow-[0_40px_100px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col">
          
          {/* OS-style Header Bar - Minimalist */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#111]">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-white/20" />
              <div className="w-3 h-3 rounded-full bg-white/20" />
              <div className="w-3 h-3 rounded-full bg-white/20" />
            </div>
            <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Avalon Kernel</div>
            <div className="w-10" />
          </div>

          {/* Video Content */}
          <div className="relative w-full aspect-[16/10] md:aspect-video bg-black overflow-hidden object-cover flex items-center justify-center">
            {/* Fallback pattern while waiting for video */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.1)_0%,transparent_100%)] pointer-events-none" />
            
            <video
              src="/videos/demo.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover opacity-90"
            />
            {/* Inner shadow/gradient for depth */}
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/80 to-transparent pointer-events-none backdrop-blur-[1px]" />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 to-transparent pointer-events-none backdrop-blur-[1px]" />
            <div className="absolute inset-0 border border-black/50 pointer-events-none mix-blend-overlay" />
          </div>
        </div>

        {/* Floating decoration to mimic the screenshot's depth (Optional "Dock" or "Widget") */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="absolute -bottom-8 md:-bottom-12 left-1/2 -translate-x-1/2 px-8 py-4 rounded-3xl border border-white/10 bg-black/60 backdrop-blur-xl shadow-[0_30px_60px_rgba(0,0,0,0.8)] flex items-center gap-6"
        >
          {icons.map((Icon, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-sm hover:scale-110 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:bg-white/10 transition-all cursor-pointer"
            >
              <Icon className="w-6 h-6 text-slate-300" strokeWidth={1.5} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

