"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, MotionValue, useSpring } from "framer-motion";
import { 
  Crosshair, MessageSquare, CalendarCheck, 
  Megaphone, FileText, BarChart3, Bot, ChevronDown, ArrowRight 
} from "lucide-react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import { AIAgentShowcase } from "./components/AIAgentShowcase";
import { TheProblem } from "./components/TheProblem";
import { DailyReality } from "./components/DailyReality";
import { TheCost } from "./components/TheCost";
import { TheThreePaths } from "./components/TheThreePaths";
import { TheHiddenInsight } from "./components/TheHiddenInsight";
import { ThreePhasePipeline } from "./components/ThreePhasePipeline";
import { ApiVsScreenshot } from "./components/ApiVsScreenshot";
import { AutonomousExploration } from "./components/AutonomousExploration";
import { RoiCalculation } from "./components/RoiCalculation";
import { GlobalScale } from "./components/GlobalScale";
import { EvaluateImpact } from "./components/EvaluateImpact";

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}


export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 25,
    restDelta: 0.001
  });

  // ELEGANT AI PARALLAX EFFECT
  // Headline: Moves up slightly, scales down in a refined way, blurs and fades.
  const headlineScale = useTransform(smoothProgress, [0, 0.5], [1, 0.95]);
  const headlineY = useTransform(smoothProgress, [0, 0.5], ["0%", "-20%"]);
  const headlineOpacity = useTransform(smoothProgress, [0, 0.4], [1, 0]);
  const headlineBlur = useTransform(smoothProgress, [0, 0.4], [0, 12]);

  // The Portal/AI Core: Parallax pushing into the background gracefully.
  const portalScale = useTransform(smoothProgress, [0, 0.6], [1, 0.8]);
  const portalY = useTransform(smoothProgress, [0, 0.6], ["0%", "10%"]);
  const portalOpacity = useTransform(smoothProgress, [0.1, 0.5], [1, 0]);
  
  // Particles: Moving slightly opposite or staying static and fading to add depth.
  const nodesScale = useTransform(smoothProgress, [0, 0.5], [1, 1.2]);
  const nodesY = useTransform(smoothProgress, [0, 0.5], ["0%", "-10%"]);
  const nodesOpacity = useTransform(smoothProgress, [0.1, 0.4], [1, 0]);
  
  // Floor grid: Sinks down and fades out.
  const gridY = useTransform(smoothProgress, [0, 0.5], ["0vh", "20vh"]);
  const gridOpacity = useTransform(smoothProgress, [0, 0.4], [1, 0]);

  return (
    <main className="bg-black text-white selection:bg-white/20 overflow-x-hidden">
      {/* Reduced scroll depth from 250vh to 200vh for a tighter, elegant transition */}
      <div ref={containerRef} className="h-[200vh] relative">
        
          {/* Fixed Camera Viewport */}
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center perspective-[1000px] bg-black">
          
          {/* Cinematic Base Environment - Depth & Elegance */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03)_0%,#000_100%)]" />

          {/* 3D Cinematic Perspective Grid */}
          <motion.div 
            style={{ y: gridY, opacity: gridOpacity }}
            className="absolute inset-x-0 bottom-0 top-[50%] z-0 pointer-events-none transform-style-3d will-change-transform"
          >
             <div className="absolute inset-x-0 top-0 h-[200%] w-full bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:linear-gradient(to_bottom,transparent_0%,black_40%,transparent_90%)] border-t border-white/5" 
                  style={{ transform: "rotateX(75deg) scale(2)", transformOrigin: "top center" }} />
          </motion.div>

          {/* SCENE 1 & 2: THE PORTAL / VORTEX (Cinematic Luxury Theme) */}
          <motion.div 
            style={{ 
              scale: portalScale,
              y: portalY,
              opacity: portalOpacity
            }}
            className="absolute inset-0 flex items-center justify-center origin-center z-10 pointer-events-none will-change-transform"
          >
            {/* Elegant Outer Halos */}
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.02, 1] }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="absolute w-[45vw] h-[45vw] rounded-full border-t border-r border-white/10"
            />
            {/* Outer rings of the portal */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
              className="absolute w-[40vw] h-[40vw] rounded-full border border-white/5 shadow-[0_0_40px_rgba(255,255,255,0.02)]"
            />
            {/* Thin Mid ring representing precision data */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
              className="absolute w-[35vw] h-[35vw] rounded-full border-[1px] border-dashed border-white/20 shadow-[0_0_20px_rgba(255,255,255,0.05)]"
            >
               {/* Luxurious Metallic Accents */}
               <div className="absolute top-0 left-1/2 w-3 h-3 bg-white rounded-full blur-[2px] -translate-x-1/2 -translate-y-1/2 shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
               <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-slate-300 rounded-full blur-[1px] -translate-x-1/2 translate-y-1/2 shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
            </motion.div>
            {/* The deep void / event horizon - High contrast */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute w-[25vw] h-[25vw] rounded-full border-[2px] border-white/5 shadow-[0_0_50px_rgba(255,255,255,0.03)] flex items-center justify-center bg-[conic-gradient(from_0deg,transparent_0%,rgba(255,255,255,0.02)_50%,transparent_100%)] backdrop-blur-[1px]"
            >
              <div className="w-[100%] h-[100%] rounded-full shadow-[inset_0_0_40px_rgba(0,0,0,1)] bg-black/40" />
            </motion.div>
          </motion.div>

          {/* ZOOMING STARFIELD (Cinematic Elegance) */}
          <motion.div 
            style={{ 
              scale: nodesScale,
              y: nodesY,
              opacity: nodesOpacity 
            }}
            className="absolute inset-0 flex items-center justify-center z-15 pointer-events-none will-change-transform"
          >
             {[...Array(30)].map((_, i) => {
               // Deterministic positioning with strict decimal rounding to prevent hydration errors
               const angle = i * 2.4; 
               const radius = 10 + (Math.abs(Math.sin(i * 10)) * 30);
               const x = (Math.cos(angle) * radius).toFixed(2);
               const y = (Math.sin(angle) * radius).toFixed(2);
               const size = (Math.abs(Math.cos(i))*3 + 1).toFixed(2); // Smaller, discrete pure white stars
               const opacityVal = Math.abs(Math.cos(i * 3)).toFixed(3); // Fixed precision for hydration compatibility
               
               return (
                 <div
                   key={i}
                   className="absolute rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                   style={{
                     width: `${size}px`, 
                     height: `${size}px`,
                     left: '50%',
                     top: '50%',
                     marginLeft: `${x}vw`,
                     marginTop: `${y}vh`,
                     opacity: Number(opacityVal)
                   }}
                 />
               )
             })}
          </motion.div>

          {/* HEADLINE: Cinematic Luxury Typography */}
          <motion.div 
            style={{ 
              scale: headlineScale,
              y: headlineY,
              opacity: headlineOpacity,
              filter: useTransform(headlineBlur, (v) => `blur(${v}px)`),
              zIndex: 30
            }}
            className="absolute flex flex-col items-center justify-center text-center px-6 w-full max-w-5xl pointer-events-none will-change-transform"
          >
             <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-slate-400 mb-6 font-[family-name:var(--font-inter)] font-medium">
               The Pinnacle of Automation
             </span>
            <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-light tracking-tight mb-8 font-[family-name:var(--font-outfit)] text-white drop-shadow-[0_0_40px_rgba(255,255,255,0.1)] leading-[1.1]">
              Enter the Future of <br className="hidden md:block"/> Business Workflow
            </h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl font-[family-name:var(--font-inter)] font-light leading-relaxed tracking-wide">
              Avalon transforms leads, automates workflows, and unlocks intelligent growth with unparalleled precision.
            </p>
          </motion.div>

          {/* Permanent HUD Indicator (Scroll) - Elegant */}
          <div className="absolute bottom-12 flex flex-col items-center gap-3 z-[100] pointer-events-none opacity-40">
            <span className="text-[9px] uppercase tracking-[0.4em] text-white font-[family-name:var(--font-inter)]">Discover</span>
            <motion.div 
              animate={{ y: [0, 10, 0] }} 
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            >
              <div className="w-[1px] h-8 bg-gradient-to-b from-white/50 to-transparent" />
            </motion.div>
          </div>

        </div>
      </div>
      <AIAgentShowcase />
      <TheProblem />
      <DailyReality />
      <TheCost />
      <TheThreePaths />
      <TheHiddenInsight />
      <ThreePhasePipeline />
      <ApiVsScreenshot />
      <AutonomousExploration />
      <RoiCalculation />
      <GlobalScale />
      <EvaluateImpact />
    </main>
  );
}
