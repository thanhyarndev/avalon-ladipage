"use client";
import React from "react";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export function TheProblem() {
  const saasTools = ["Slack", "Shopify", "Salesforce", "Notion", "Stripe"];

  const legacyTools = [
    { title: "ERP systems", desc: "SAP, Oracle, custom-built" },
    { title: "Internal admin panels", desc: "Built by contractors, no docs" },
    { title: "Vendor/supplier portals", desc: "Login, check status, reorder" },
    { title: "Warehouse / WMS", desc: "Inventory, picking, shipping" },
    { title: "Legacy CRMs", desc: "Team refuses to migrate" },
    { title: "Government portals", desc: "Compliance, tax, licenses" },
    { title: "Accounting software", desc: "Invoicing, reconciliation" },
    { title: "Shipping platforms", desc: "Track, label, dispatch" },
    { title: "Industry vertical SaaS", desc: "Healthcare, logistics, MFG" }
  ];

  return (
    <section className="bg-black py-24 md:py-32 px-6 md:px-12 relative overflow-hidden border-t border-white/5">
      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Top Header Section */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <span className="text-white/60 font-medium tracking-[0.3em] uppercase text-xs md:text-sm mb-6 font-[family-name:var(--font-mono)] border border-white/10 px-4 py-2 rounded-full">
            The Problem
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white font-[family-name:var(--font-outfit)] leading-[1.2] tracking-tight text-balance">
            The business tool landscape — <br className="hidden md:block"/>
            <span className="text-white/40">what has AI access vs. what doesn&apos;t</span>
          </h2>
        </div>

        {/* The Diagram Block */}
        <motion.div 
          className="flex flex-col lg:flex-row gap-6 max-w-6xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          
          {/* Left Column (Has AI integrations) */}
          <motion.div 
            variants={itemVariants}
            className="lg:w-[32%] flex flex-col bg-gradient-to-b from-emerald-950/20 to-black border-2 border-emerald-900/30 rounded-3xl p-6 lg:p-8 relative overflow-hidden group hover:border-emerald-800/50 transition-colors duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[80px] rounded-full pointer-events-none group-hover:bg-emerald-500/20 transition-colors duration-1000" />
            
            <div className="text-center mb-8 relative z-10">
              <h3 className="text-emerald-400 font-semibold text-xl md:text-2xl font-[family-name:var(--font-outfit)] mb-2 tracking-wide">
                Has AI integrations
              </h3>
              <p className="text-emerald-500/60 text-sm font-[family-name:var(--font-inter)] tracking-wide font-medium">
                (~1% of all business tools)
              </p>
            </div>

            <div className="flex-1 flex flex-col gap-3 relative z-10 mb-8">
              {saasTools.map((tool, idx) => (
                <motion.div 
                  variants={itemVariants}
                  key={idx} 
                  className="bg-[#05110c]/80 backdrop-blur-md border border-emerald-900/50 rounded-2xl py-4 text-center text-emerald-100 font-light font-[family-name:var(--font-inter)] shadow-[0_0_15px_rgba(16,185,129,0.05)] hover:bg-[#05110c] hover:border-emerald-800/80 transition-colors"
                >
                  {tool}
                </motion.div>
              ))}
            </div>

            <div className="text-center relative z-10 mt-auto">
              <p className="text-emerald-400/80 text-sm font-[family-name:var(--font-inter)] font-light tracking-wide">
                Modern SaaS with public APIs
              </p>
            </div>
          </motion.div>

          {/* Right Column (No AI integrations) */}
          <motion.div 
            variants={itemVariants}
            className="lg:w-[68%] flex flex-col bg-gradient-to-b from-rose-950/20 to-black border-2 border-rose-900/30 rounded-3xl p-6 lg:p-10 relative overflow-hidden group hover:border-rose-900/50 transition-colors duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          >
            {/* Rose ambient background */}
            <motion.div 
              animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-rose-500/5 blur-[120px] rounded-full pointer-events-none group-hover:bg-rose-500/10 transition-colors duration-1000" 
            />
            
            <div className="text-center mb-10 relative z-10 flex flex-col items-center">
              <h3 className="text-rose-400 font-semibold text-xl md:text-2xl font-[family-name:var(--font-outfit)] mb-2 tracking-wide">
                No AI integrations — <span className="text-rose-400/60 font-medium">invisible to AI agents</span>
              </h3>
              <p className="text-rose-500/60 text-sm font-[family-name:var(--font-inter)] tracking-wide font-medium">
                (~99% of all business tools)
              </p>
            </div>

            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 relative z-10 mb-12">
              {legacyTools.map((tool, idx) => (
                <motion.div 
                  variants={itemVariants}
                  key={idx} 
                  className="bg-[#110505]/60 backdrop-blur-md border border-rose-900/40 rounded-2xl p-6 text-center flex flex-col justify-center shadow-[0_0_15px_rgba(244,63,94,0.02)] xl:aspect-[3/2] hover:border-rose-800/60 hover:bg-[#110505]/90 transition-all duration-300 group/card"
                >
                  <h4 className="text-rose-100 font-medium text-base mb-2 font-[family-name:var(--font-inter)] group-hover/card:text-rose-50 transition-colors">
                    {tool.title}
                  </h4>
                  <p className="text-rose-200/50 text-xs md:text-xs font-light font-[family-name:var(--font-inter)] leading-relaxed group-hover/card:text-rose-200/80 transition-colors">
                    {tool.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="text-center relative z-10 bg-rose-950/20 border border-rose-900/30 rounded-2xl p-6 md:p-8 backdrop-blur-md mt-auto shadow-inner">
              <p className="text-rose-200/70 text-sm md:text-base font-[family-name:var(--font-inter)] mb-3 leading-relaxed font-light">
                All have web UIs. All make HTTP API calls under the hood. None are accessible to AI.
              </p>
              <p className="text-rose-400 font-bold text-lg md:text-xl font-[family-name:var(--font-outfit)] tracking-wide">
                This is where Avalon operates.
              </p>
            </div>
          </motion.div>
          
        </motion.div>

      </div>
    </section>
  );
}
