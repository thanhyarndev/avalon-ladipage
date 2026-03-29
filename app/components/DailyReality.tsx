"use client";
import React from "react";
import { ArrowRight, Clock, Zap } from "lucide-react";
import { motion, Variants } from "framer-motion";

const tableContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    }
  }
};

const rowVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" } 
  }
};

export function DailyReality() {
  const workflows = [
    {
      name: "Inventory check & reorder",
      systems: ["WMS", "ERP", "Vendor portal", "Storefront"],
      manualTime: "40 min/day",
      avalonTime: "30 seconds"
    },
    {
      name: "Order reconciliation",
      systems: ["Shopify", "Warehouse", "Accounting"],
      manualTime: "35 min/day",
      avalonTime: "30 seconds"
    },
    {
      name: "Returns processing",
      systems: ["CRM", "Carrier portal", "Inventory", "Refund"],
      manualTime: "15-20 min per return",
      avalonTime: "1 minute"
    },
    {
      name: "Vendor price updates",
      systems: ["Email", "Vendor portal", "ERP", "Storefront"],
      manualTime: "2-3 hours when it happens",
      avalonTime: "1 minute"
    },
    {
      name: "Customer data sync",
      systems: ["Website", "CRM", "Shipping", "Accounting"],
      manualTime: "10 min per customer",
      avalonTime: "30 seconds"
    },
    {
      name: "Compliance reporting",
      systems: ["3 systems", "Government portal", "File"],
      manualTime: "4+ hours monthly",
      avalonTime: "30 seconds"
    }
  ];

  return (
    <section className="bg-[#030712] py-24 md:py-32 px-6 md:px-12 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-4xl mx-auto mb-16 md:mb-24"
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-white mb-8 font-[family-name:var(--font-outfit)] leading-[1.1] tracking-tight">
            The daily reality: <br className="hidden md:block" />
            <span className="text-slate-500 italic">copy-paste across 8 browser tabs</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-400 font-[family-name:var(--font-inter)] leading-relaxed mb-6 font-light">
            A typical operations team member performs the same cross-system workflows every day. 
            Each step is manual — log in, navigate, copy a value, switch tabs, paste it, click submit, wait, repeat.
          </p>
          <div className="inline-flex items-center gap-3 bg-rose-950/20 border border-rose-900/30 px-6 py-3 rounded-full text-rose-400 font-medium font-[family-name:var(--font-inter)] mt-4 shadow-[0_0_20px_rgba(244,63,94,0.1)]">
            <Clock className="w-5 h-5 text-rose-500" />
            This isn&apos;t one workflow. It&apos;s dozens, every day.
          </div>
        </motion.div>

        {/* Workflow Comparison Table Container */}
        <motion.div 
          initial={{ opacity: 0, y: 60, scale: 0.95, rotateX: 10 }}
          whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full mx-auto relative group perspective-[1000px]"
        >
          {/* Decorative blur beneath table */}
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-900/20 via-sky-900/10 to-emerald-900/20 opacity-30 blur-2xl rounded-[2.5rem] pointer-events-none" />

          {/* Table Card */}
          <div className="bg-[#0a0a0a]/80 backdrop-blur-2xl border border-white/5 rounded-3xl shadow-[0_30px_100px_rgba(0,0,0,0.8)] overflow-hidden relative z-10">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[900px]">
                <thead>
                  <tr className="border-b border-white/5 bg-white/5">
                    <th className="py-5 px-6 font-[family-name:var(--font-outfit)] font-semibold text-slate-300 w-[25%] uppercase tracking-widest text-xs">
                      Workflow
                    </th>
                    <th className="py-5 px-6 font-[family-name:var(--font-outfit)] font-semibold text-slate-300 w-[40%] uppercase tracking-widest text-xs">
                      Systems involved
                    </th>
                    <th className="py-5 px-6 font-[family-name:var(--font-outfit)] font-semibold text-slate-500 w-[17%] uppercase tracking-widest text-xs text-center border-l border-white/5">
                      Manual Time
                    </th>
                    <th className="py-5 px-6 font-[family-name:var(--font-outfit)] font-bold text-emerald-400 w-[18%] uppercase tracking-widest text-xs text-center bg-emerald-950/30 border-l border-emerald-900/30">
                      <div className="flex items-center justify-center gap-2">
                        <Zap className="w-4 h-4 fill-emerald-500 text-emerald-500" />
                        With Avalon
                      </div>
                    </th>
                  </tr>
                </thead>
                <motion.tbody 
                  variants={tableContainerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  className="divide-y divide-white/5"
                >
                  {workflows.map((flow, i) => (
                    <motion.tr 
                      variants={rowVariants}
                      key={i} 
                      className="hover:bg-white/5 transition-colors group/row"
                    >
                      {/* Name Column */}
                      <td className="py-6 px-6 font-[family-name:var(--font-inter)] font-medium text-white align-middle">
                        {flow.name}
                      </td>
                      
                      {/* Systems Column with Arrows - Cinematic Badges */}
                      <td className="py-6 px-6 align-middle">
                        <div className="flex flex-wrap items-center gap-2">
                          {flow.systems.map((sys, idx) => (
                            <React.Fragment key={idx}>
                              <span className="inline-flex items-center px-3 py-1 bg-[#111] border border-white/10 rounded-md text-slate-300 text-sm font-medium whitespace-nowrap font-[family-name:var(--font-mono)] shadow-inner shadow-white/5 group-hover/row:border-white/20 transition-colors">
                                {sys}
                              </span>
                              {idx < flow.systems.length - 1 && (
                                <ArrowRight className="w-4 h-4 text-slate-600 stroke-[3]" />
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </td>
                      
                      {/* Manual Time Column */}
                      <td className="py-6 px-6 align-middle text-center border-l border-white/5">
                        <span className="inline-flex items-center text-slate-500 font-medium font-[family-name:var(--font-inter)] text-sm">
                          {flow.manualTime}
                        </span>
                      </td>
                      
                      {/* Avalon Time Column */}
                      <td className="py-6 px-6 align-middle text-center bg-emerald-950/10 border-l border-emerald-900/30 group-hover/row:bg-emerald-950/40 transition-colors">
                        <span className="inline-flex items-center text-emerald-400 font-bold font-[family-name:var(--font-inter)] text-base drop-shadow-[0_0_10px_rgba(52,211,153,0.3)]">
                          {flow.avalonTime}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </motion.tbody>
              </table>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
