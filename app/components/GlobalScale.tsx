"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { useScroll, useTransform, motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// Dynamically import react-globe.gl to completely avoid SSR DOM hydration issues with Three.js webGL
const Globe = dynamic(() => import("react-globe.gl"), { ssr: false });

export function GlobalScale() {
  const containerRef = useRef<HTMLDivElement>(null);
  const globeInstanceRef = useRef<any>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 600, height: 600 });
  const [isMounted, setIsMounted] = useState(false);

  // Mouse Light State Tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { currentTarget, clientX, clientY } = e;
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  // Measure container for responsive globe and center spotlight
  useEffect(() => {
    setIsMounted(true);
    
    // Center spotlight gracefully after hydration
    if (wrapperRef.current) {
      const { width, height } = wrapperRef.current.getBoundingClientRect();
      mouseX.set(width / 2);
      mouseY.set(height / 2);
    }

    if (!wrapperRef.current) return;
    const observer = new ResizeObserver((entries) => {
      if (entries[0]) {
        // Force square aspect ratio based on absolute width bounds
        const bounds = entries[0].contentRect;
        const size = Math.min(bounds.width, bounds.height, 800); // Cap max size
        setDimensions({ width: size, height: size });
      }
    });
    observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, []);

  // Removed the faulty useEffect that ran too early before controls were ready
  
  // Framer-motion scroll hooks for parallax effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Transform scroll progress to modulate elements
  const textY = useTransform(scrollYProgress, [0, 1], [150, -150]);
  
  // Fade side content in and out based on scroll
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const leftRightY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  // Generate elegant thin white "flight-path" style data arcs
  const arcsData = useMemo(() => {
    const N = 12;
    return [...Array(N).keys()].map(() => ({
      startLat: (Math.random() - 0.5) * 180,
      startLng: (Math.random() - 0.5) * 360,
      endLat: (Math.random() - 0.5) * 180,
      endLng: (Math.random() - 0.5) * 360,
      // Platinum/Silver colors to match Jesko Jets minimalist lines
      color: ['#ffffff', '#e2e8f0', '#94a3b8'][Math.floor(Math.random() * 3)] 
    }));
  }, []);

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative bg-[#050505] py-24 md:py-0 overflow-hidden border-t border-b border-white/[0.02] flex flex-col items-center justify-center min-h-[100vh]"
    >
      {/* Mouse Light Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 transition duration-300 mix-blend-screen opacity-60"
        style={{
          background: useMotionTemplate`radial-gradient(1000px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.04), transparent 80%)`
        }}
      />

      {/* Huge Background Text locked to scroll - Faded deeply into the background */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none z-0"
        style={{ y: textY }}
      >
        <h1 className="text-[12rem] md:text-[22rem] lg:text-[28rem] font-black text-white/[0.02] font-[family-name:var(--font-outfit)] leading-none tracking-tighter select-none">
          GLOBAL
        </h1>
      </motion.div>

      {/* Main Content Layout mimicking the provided luxury layout */}
      <div className="w-full max-w-[1800px] mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between h-auto md:h-screen">
        
        {/* Left Text Box (Shrunk to give Globe more priority) */}
        <motion.div 
          className="w-full md:w-[25%] z-20 mb-12 md:mb-0 text-center md:text-left flex flex-col justify-center pointer-events-none"
          style={{ opacity, y: leftRightY }}
        >
          <div className="max-w-sm mx-auto md:mx-0">
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-white font-[family-name:var(--font-outfit)] font-medium leading-[1.05] tracking-tight mb-6 pointer-events-auto cursor-default">
              Deploy everywhere with <span className="font-light text-transparent bg-clip-text bg-gradient-to-r from-slate-300 to-slate-500">total autonomy</span> and control
            </h2>
          </div>
        </motion.div>

        {/* Center 3D Interactive React Globe (Expanded dramatically) */}
        <div 
          className="w-full md:w-[50%] h-[500px] md:h-[800px] flex items-center justify-center relative z-10 cursor-grab active:cursor-grabbing"
          ref={wrapperRef}
        >
          {/* Very subtle minimalist backlight matching Jesko Jets (No neon) */}
          <div className="absolute inset-[-10%] bg-radial-gradient from-white/[0.02] to-transparent blur-[120px] rounded-full opacity-100 pointer-events-none z-0" />
          
          {/* Filter logic: brightness-[2.5] multiplies the dark grey continents of earth-dark.jpg to a visible mid-grey, but 0 * 2.5 = 0 so the black oceans stay perfectly pitch black! */}
          <div className="flex items-center justify-center w-full h-full relative z-10 overflow-visible grayscale brightness-[2.5] contrast-[1.1]">
            {isMounted && dimensions.width > 0 && (
              <Globe
                ref={globeInstanceRef}
                width={dimensions.width}
                height={dimensions.height}
                onGlobeReady={() => {
                  try {
                    const controls = globeInstanceRef.current.controls();
                    if (controls) {
                      controls.autoRotate = true;
                      controls.autoRotateSpeed = 0.5; // Very slow cinematic drift
                      controls.enableZoom = false; // Prevent unwanted scrolling zoom
                      controls.enablePan = false; 
                      controls.minPolarAngle = Math.PI / 3; // Restrict vertical dragging bounds
                      controls.maxPolarAngle = Math.PI - Math.PI / 3;
                      
                      // HARD LOCK: Strictly lock zoom distance. In react-globe, R=100. 
                      // Altitude 1.8 means camera is at 280 units from center.
                      controls.minDistance = 280;
                      controls.maxDistance = 280;
                    }
                    // Lock camera zoom level
                    globeInstanceRef.current.pointOfView({ altitude: 1.8 }, 0);
                  } catch (e) {
                    console.warn("Globe controls not ready yet", e);
                  }
                }}
                // The dark map has pitch black oceans and very dark grey landmasses
                globeImageUrl="https://unpkg.com/three-globe/example/img/earth-dark.jpg" 
                backgroundColor="rgba(0,0,0,0)" // Fully transparent to show parallax background
                showAtmosphere={true}
                atmosphereColor="#a3a3a3" // Very subtle matte grey atmosphere ring
                atmosphereAltitude={0.12} // Thin, tight atmosphere
                // Arc Configurations
                arcsData={arcsData}
                arcColor="color"
                arcDashLength={0.4}
                arcDashGap={0.2}
                arcDashInitialGap={() => Math.random() * 2}
                arcDashAnimateTime={4000} // Slower, elegant flight-paths
                arcAltitudeAutoScale={0.25}
                arcStroke={0.5} // Extremely thin elegant lines
              />
            )}
          </div>

          {/* Center floating button (Interactive overlay) - Minimalist styling */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-auto">
            <button className="group flex items-center gap-3 bg-white text-black px-6 md:px-8 py-3 md:py-4 rounded-full font-bold uppercase tracking-wider text-xs md:text-sm shadow-[0_4px_20px_rgba(255,255,255,0.1)] hover:scale-105 hover:bg-slate-200 transition-all duration-500 ring-2 ring-white/10 hover:ring-white/30 backdrop-blur-md">
              Initialize Avalon
              <div className="bg-black/10 rounded-full p-1.5 group-hover:rotate-45 group-hover:bg-slate-900/10 transition-all duration-300">
                <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 text-current" />
              </div>
            </button>
          </div>
        </div>

        {/* Right Text Box (Shrunk to give Globe more priority) */}
        <motion.div 
          className="w-full md:w-[25%] z-20 mt-12 md:mt-0 text-center md:text-right flex flex-col justify-center pointer-events-none"
          style={{ opacity, y: leftRightY }}
        >
          <div className="max-w-sm mx-auto md:ml-auto md:mr-0 flex flex-col items-center md:items-end pointer-events-auto">
            <div className="mb-10 text-center md:text-right">
              <p className="text-white font-[family-name:var(--font-inter)] font-medium text-xl lg:text-2xl tracking-wide mb-2">
                info@avalon.ai
              </p>
              <p className="text-slate-300 font-[family-name:var(--font-outfit)] text-lg lg:text-xl font-light">
                +1 800 555 0199
              </p>
            </div>
            
            <div className="relative pt-6 min-w-[200px] w-full md:w-auto overflow-hidden">
               {/* Decorative structural line matching screenshot */}
               <div className="absolute top-0 right-0 w-32 md:w-48 h-[1px] bg-gradient-to-r from-transparent to-white/30" />
               <div className="text-center md:text-right mt-2 flex flex-col items-center md:items-end">
                 <span className="block text-[9px] uppercase tracking-[0.3em] font-mono text-slate-500 font-bold mb-1">For Inquiries</span>
                 <span className="block text-sm text-slate-300 uppercase tracking-[0.2em] font-[family-name:var(--font-mono)]">Worldwide</span>
               </div>
            </div>
          </div>
        </motion.div>

      </div>

    </section>
  );
}
