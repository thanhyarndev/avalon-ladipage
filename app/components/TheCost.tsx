"use client";
import React from "react";
import { AlertTriangle, Clock, TrendingDown, UsersRound } from "lucide-react";
import { motion, Variants } from "framer-motion";

const gridContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } 
  }
};

export function TheCost() {
  const metrics = [
    {
      title: "Wasted time per employee",
      value: "520 hrs/year",
      desc: "(2 hrs/day × 260 working days)",
      icon: Clock,
      color: "text-amber-500",
      bg: "bg-amber-950/30",
      border: "border-amber-900/40"
    },
    {
      title: "Copy-paste error rate",
      value: "3-5%",
      desc: "Wrong SKU, wrong price, missed order.",
      icon: AlertTriangle,
      color: "text-rose-500",
      bg: "bg-rose-950/30",
      border: "border-rose-900/40"
    },
    {
      title: "Team of 5 total waste",
      value: "2,600 hrs/year",
      desc: "A full-time employee doing nothing but data transfer.",
      icon: UsersRound,
      color: "text-orange-500",
      bg: "bg-orange-950/30",
      border: "border-orange-900/40"
    },
    {
      title: "Opportunity cost",
      value: "Lost Growth",
      desc: "Staff doing manual data entry instead of customer service, strategy, growth.",
      icon: TrendingDown,
      color: "text-red-500",
      bg: "bg-red-950/30",
      border: "border-red-900/40"
    }
  ];

  return (
    <section className="bg-[#0a0a0a] py-24 md:py-32 px-6 md:px-12 border-t border-white/5 relative overflow-hidden">
      
      {/* Soft background glow - Animated pulse */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-full max-w-2xl aspect-square bg-rose-900/10 rounded-full blur-[120px] pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20"
        >
          <span className="text-rose-500 font-medium tracking-[0.3em] uppercase text-[10px] md:text-xs mb-6 font-[family-name:var(--font-mono)] border border-rose-900/50 px-4 py-2 rounded-full shadow-[0_0_15px_rgba(244,63,94,0.2)]">
            The Danger Line
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-8 font-[family-name:var(--font-outfit)] leading-[1.1] tracking-tight">
            The cost of doing nothing
          </h2>
          <p className="text-xl md:text-2xl text-slate-400 font-[family-name:var(--font-inter)] leading-relaxed font-light">
            These aren&apos;t edge cases — they&apos;re the core of daily operations. 
            When you add them up across a team, <span className="text-rose-400 font-normal">the numbers are staggering.</span>
          </p>
        </motion.div>

        {/* 2x2 Stats Grid - Cinematic Display */}
        <motion.div 
          variants={gridContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto"
        >
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <motion.div 
                variants={cardVariants}
                key={idx} 
                className="bg-[#111]/60 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_80px_rgba(244,63,94,0.05)] hover:-translate-y-1 hover:border-white/10 transition-all duration-500 relative overflow-hidden group hover:scale-[1.02]"
              >
                {/* Subtle highlight gradient on hover */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none blur-xl" />
                
                <div className="flex items-center gap-6 mb-10">
                  <div className={`p-4 rounded-2xl ${metric.bg} border ${metric.border} shadow-inner shadow-white/5 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-8 h-8 ${metric.color}`} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-light text-slate-400 font-[family-name:var(--font-outfit)] tracking-wide uppercase text-sm">
                    {metric.title}
                  </h3>
                </div>
                
                <div className="mb-6">
                  <span className={`text-5xl md:text-6xl font-light font-[family-name:var(--font-outfit)] tracking-tight ${metric.color} drop-shadow-[0_0_15px_rgba(255,255,255,0.05)]`}>
                    {metric.value}
                  </span>
                </div>
                
                <p className="text-lg text-slate-400 font-[family-name:var(--font-inter)] leading-relaxed font-light group-hover:text-slate-300 transition-colors">
                  {metric.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
