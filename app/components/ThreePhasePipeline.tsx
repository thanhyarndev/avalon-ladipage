"use client";
import React, { useRef } from "react";
import { 
  Video, 
  Network, 
  MousePointerClick, 
  Image as ImageIcon, 
  Filter, 
  BrainCircuit, 
  Link, 
  Database, 
  KeyRound, 
  GitBranch, 
  GitMerge,
  Bot
} from "lucide-react";
import { motion, useScroll, useTransform, Variants } from "framer-motion";

const phaseVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" } 
  }
};

export function ThreePhasePipeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end 80%"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const filters = [
    { name: "Content-type gate", removed: "Images, CSS, fonts, HTML pages", reduction: "~60% removed" },
    { name: "Origin + URL pattern", removed: "Analytics, ads, CDN, third-party scripts", reduction: "~80% removed" },
    { name: "Dedup + throttle", removed: "Polling, heartbeats, duplicate requests", reduction: "~90% removed" },
    { name: "Result", removed: "Clean API calls per session", reduction: "15-25 calls", highlight: true }
  ];

  const analysisSteps = [
    { title: "Endpoint normalization", desc: "/api/users/482 and /api/users/1057 → GET /api/users/{id}", icon: Link },
    { title: "Schema inference", desc: "Infers parameter types, required fields, enums, and defaults from samples", icon: Database },
    { title: "Auth detection", desc: "Identifies Bearer tokens, API keys, cookies, CSRF tokens safely", icon: KeyRound },
    { title: "Intent mapping", desc: "\"user clicked Submit Order\" → \"Place a new order with line items\"", icon: BrainCircuit },
    { title: "Workflow discovery", desc: "Sequential actions grouped into multi-step workflows with data flow", icon: GitBranch },
    { title: "Merge on re-recording", desc: "New discoveries merged into existing profiles, not duplicated", icon: GitMerge },
  ];

  return (
    <section className="bg-[#030712] py-24 md:py-32 px-6 md:px-12 relative overflow-hidden border-t border-white/5">
      <div ref={containerRef} className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-20 md:mb-32"
        >
          <span className="text-cyan-400 font-medium tracking-[0.3em] uppercase text-[10px] md:text-sm mb-6 font-[family-name:var(--font-mono)] border border-cyan-900/50 px-4 py-2 rounded-full inline-block backdrop-blur-sm shadow-[0_0_15px_rgba(34,211,238,0.1)]">
            Technology
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-light text-white mb-8 font-[family-name:var(--font-outfit)] leading-[1.1] tracking-tight mt-6">
            The three-phase pipeline:<br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400 tracking-normal mt-2 block">Capture <span className="text-slate-600 font-light mx-2">→</span> Learn <span className="text-slate-600 font-light mx-2">→</span> Use</span>
          </h2>
        </motion.div>

        <div className="relative max-w-6xl mx-auto z-10">
          {/* Vertical connecting line - Cinematic Scroll Fill */}
          <div className="hidden md:block absolute left-12 top-10 bottom-10 w-[1px] bg-white/5">
            <motion.div 
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-cyan-400 via-indigo-400 to-emerald-400 shadow-[0_0_15px_rgba(34,211,238,0.5)] origin-top"
            />
          </div>

          {/* PHASE 1: CAPTURE */}
          <motion.div 
            variants={phaseVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="relative mb-24 md:mb-32 flex flex-col md:flex-row gap-8 lg:gap-16 group/phase1"
          >
            <div className="md:w-24 shrink-0 flex justify-center z-10 hidden md:flex">
              <div className="w-16 h-16 rounded-full bg-[#0a1128] border border-cyan-500/30 shadow-[0_0_30px_rgba(34,211,238,0.2)] flex items-center justify-center relative overflow-hidden group-hover/phase1:shadow-[0_0_40px_rgba(34,211,238,0.4)] transition-shadow duration-500">
                <div className="absolute inset-0 bg-cyan-500/10" />
                <Video className="w-7 h-7 text-cyan-400 relative z-10" />
              </div>
            </div>
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 text-cyan-400 font-mono uppercase tracking-[0.2em] text-xs mb-4">
                Phase 1 <span className="w-12 h-[1px] bg-gradient-to-r from-cyan-500/80 to-transparent" />
              </div>
              <h3 className="text-3xl md:text-5xl font-light text-white mb-6 font-[family-name:var(--font-outfit)] tracking-tight">
                Capture &mdash; <span className="text-slate-500 italic font-light">&quot;Show the AI what you do&quot;</span>
              </h3>
              <p className="text-lg md:text-xl text-slate-400 font-[family-name:var(--font-inter)] focus/font-light leading-relaxed mb-10 max-w-3xl">
                The user installs a Chrome extension and clicks &quot;Record&quot; before performing their workflow. While the user works normally, the extension captures <strong className="text-white font-normal border-b border-white/20 pb-0.5">three streams simultaneously</strong>, correlated by timestamp:
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
                <div className="bg-[#111]/60 backdrop-blur-md border border-white/5 p-8 rounded-3xl hover:bg-[#1a1a1a]/80 transition-colors shadow-lg">
                  <div className="w-12 h-12 bg-cyan-950/40 rounded-xl border border-cyan-900/50 flex items-center justify-center mb-6 text-cyan-400 shadow-[inset_0_0_15px_rgba(34,211,238,0.1)]">
                    <Network className="w-5 h-5" />
                  </div>
                  <h4 className="font-light text-xl mb-3 text-white tracking-wide font-[family-name:var(--font-outfit)]">Network capture</h4>
                  <p className="text-sm text-slate-400 leading-relaxed font-light">
                    Intercepts every HTTP request via Chrome DevTools Protocol. Records URL, method, headers, request body, status, and response body.
                  </p>
                </div>
                <div className="bg-[#111]/60 backdrop-blur-md border border-white/5 p-8 rounded-3xl hover:bg-[#1a1a1a]/80 transition-colors shadow-lg">
                  <div className="w-12 h-12 bg-rose-950/40 rounded-xl border border-rose-900/50 flex items-center justify-center mb-6 text-rose-400 shadow-[inset_0_0_15px_rgba(244,63,94,0.1)]">
                    <MousePointerClick className="w-5 h-5" />
                  </div>
                  <h4 className="font-light text-xl mb-3 text-white tracking-wide font-[family-name:var(--font-outfit)]">DOM event tracking</h4>
                  <p className="text-sm text-slate-400 leading-relaxed font-light">
                    Listens for clicks, form submissions, text input, and navigation. Captures CSS path, visible text, and surrounding HTML context.
                  </p>
                </div>
                <div className="bg-[#111]/60 backdrop-blur-md border border-white/5 p-8 rounded-3xl hover:bg-[#1a1a1a]/80 transition-colors shadow-lg">
                  <div className="w-12 h-12 bg-amber-950/40 rounded-xl border border-amber-900/50 flex items-center justify-center mb-6 text-amber-400 shadow-[inset_0_0_15px_rgba(251,191,36,0.1)]">
                    <ImageIcon className="w-5 h-5" />
                  </div>
                  <h4 className="font-light text-xl mb-3 text-white tracking-wide font-[family-name:var(--font-outfit)]">Screenshot capture</h4>
                  <p className="text-sm text-slate-400 leading-relaxed font-light">
                    Takes a ~30-50KB JPEG screenshot on each meaningful user action, providing visual context for understanding complex UIs.
                  </p>
                </div>
              </div>

              {/* The Noise Problem Table - Dark Mode */}
              <div className="bg-[#0a0f18] rounded-3xl p-8 md:p-12 shadow-[0_30px_60px_rgba(0,0,0,0.8)] border border-cyan-900/30 relative overflow-hidden backdrop-blur-xl">
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-900/10 blur-[100px] rounded-full pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-indigo-900/10 blur-[80px] rounded-full pointer-events-none" />
                
                <h4 className="text-2xl md:text-3xl font-light text-white mb-6 font-[family-name:var(--font-outfit)] flex items-center gap-4 relative z-10">
                  <div className="p-2 bg-cyan-950/50 rounded-lg border border-cyan-800/50">
                    <Filter className="w-5 h-5 text-cyan-400" />
                  </div>
                  The noise problem &mdash; and how we solve it
                </h4>
                <p className="text-slate-400 mb-10 max-w-2xl text-base md:text-lg leading-relaxed font-light relative z-10">
                  A single page load fires 200+ HTTP requests (CSS, images, tracking pixels). Avalon&apos;s multi-stage filter keeps only the real API calls.
                </p>

                <div className="overflow-x-auto relative z-10">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                      <tr className="border-b border-white/10 uppercase tracking-widest bg-white/[0.02]">
                        <th className="py-4 px-6 font-semibold text-slate-500 text-[10px] font-mono">Filter stage</th>
                        <th className="py-4 px-6 font-semibold text-slate-500 text-[10px] font-mono">What it removes</th>
                        <th className="py-4 px-6 font-semibold text-slate-500 text-[10px] font-mono text-right">Cumulative reduction</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filters.map((f, i) => (
                        <tr key={i} className={f.highlight ? "bg-cyan-950/20 relative" : "hover:bg-white/5 transition-colors"}>
                          {f.highlight && (
                            <td colSpan={3} className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent pointer-events-none border-l-2 border-cyan-500" />
                          )}
                          <td className={`py-5 px-6 font-mono text-sm relative z-10 ${f.highlight ? "text-cyan-300 font-medium" : "text-slate-300"}`}>{f.name}</td>
                          <td className={`py-5 px-6 text-sm font-light relative z-10 ${f.highlight ? "text-slate-200" : "text-slate-400"}`}>{f.removed}</td>
                          <td className={`py-5 px-6 text-sm text-right relative z-10 ${f.highlight ? "text-emerald-400 font-semibold" : "text-slate-500 font-mono text-xs tracking-wider"}`}>{f.reduction}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          </motion.div>

          {/* PHASE 2: LEARN */}
          <motion.div 
            variants={phaseVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="relative mb-24 md:mb-32 flex flex-col md:flex-row gap-8 lg:gap-16 group/phase2"
          >
            <div className="md:w-24 shrink-0 flex justify-center z-10 hidden md:flex">
              <div className="w-16 h-16 rounded-full bg-[#0a0518] border border-indigo-500/30 shadow-[0_0_30px_rgba(99,102,241,0.2)] flex items-center justify-center relative overflow-hidden group-hover/phase2:shadow-[0_0_40px_rgba(99,102,241,0.4)] transition-shadow duration-500">
                <div className="absolute inset-0 bg-indigo-500/10" />
                <BrainCircuit className="w-7 h-7 text-indigo-400 relative z-10" />
              </div>
            </div>
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 text-indigo-400 font-mono uppercase tracking-[0.2em] text-xs mb-4">
                Phase 2 <span className="w-12 h-[1px] bg-gradient-to-r from-indigo-500/80 to-transparent" />
              </div>
              <h3 className="text-3xl md:text-5xl font-light text-white mb-6 font-[family-name:var(--font-outfit)] tracking-tight">
                Learn &mdash; <span className="text-slate-500 italic font-light">&quot;The AI figures out the API&quot;</span>
              </h3>
              <p className="text-lg md:text-xl text-slate-400 font-[family-name:var(--font-inter)] leading-relaxed mb-10 max-w-3xl font-light">
                The recorded session is sent to Claude for analysis. The LLM receives the structured action data and outputs a site profile — a JSON document with tool definitions in JSON Schema format, fully ready for <span className="text-white font-mono text-sm tracking-wider">MCP</span>.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {analysisSteps.map((step, i) => {
                  const Icon = step.icon;
                  return (
                     <div key={i} className="flex gap-5 items-start p-6 rounded-2xl bg-[#0a0a0a] border border-white/5 hover:bg-[#111] hover:border-white/10 transition-all duration-300 group shadow-lg">
                      <div className="w-12 h-12 rounded-xl bg-indigo-950/30 border border-indigo-900/50 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(99,102,241,0.05)] group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5 text-indigo-400" />
                      </div>
                      <div>
                        <h4 className="font-light text-lg text-white mb-2 tracking-wide font-[family-name:var(--font-outfit)]">{step.title}</h4>
                        <p className="text-sm text-slate-400 leading-relaxed font-light">{step.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* PHASE 3: USE */}
          <motion.div 
            variants={phaseVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="relative flex flex-col md:flex-row gap-8 lg:gap-16 group/phase3"
          >
            <div className="md:w-24 shrink-0 flex justify-center z-10 hidden md:flex">
              <div className="w-16 h-16 rounded-full bg-[#05140e] border border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.2)] flex items-center justify-center relative overflow-hidden group-hover/phase3:shadow-[0_0_40px_rgba(16,185,129,0.4)] transition-shadow duration-500">
                 <div className="absolute inset-0 bg-emerald-500/10" />
                <Bot className="w-7 h-7 text-emerald-400 relative z-10" />
              </div>
            </div>
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 text-emerald-400 font-mono uppercase tracking-[0.2em] text-xs mb-4">
                Phase 3 <span className="w-12 h-[1px] bg-gradient-to-r from-emerald-500/80 to-transparent" />
              </div>
              <h3 className="text-3xl md:text-5xl font-light text-white mb-6 font-[family-name:var(--font-outfit)] tracking-tight">
                Use &mdash; <span className="text-slate-500 italic font-light">&quot;The AI can now automate it&quot;</span>
              </h3>
              <p className="text-lg md:text-xl text-slate-400 font-[family-name:var(--font-inter)] leading-relaxed mb-10 max-w-3xl font-light">
                The site profile&apos;s tools are served as a local MCP (Model Context Protocol) server. When a user chats, the AI sees the discovered tools alongside built-in tools and can call them directly.
              </p>

              {/* IDE Simulator Block - Deep Dark Edition */}
              <div className="bg-[#050505] rounded-3xl overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.8)] border border-white/10 hover:border-emerald-500/30 transition-colors duration-700">
                <div className="flex items-center justify-between px-6 py-4 bg-[#111] border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-white/20" />
                    <div className="w-3 h-3 rounded-full bg-white/20" />
                    <div className="w-3 h-3 rounded-full bg-white/20" />
                    <span className="ml-4 text-[10px] uppercase font-mono tracking-widest text-slate-500">mcp_execution_log</span>
                  </div>
                </div>
                <div className="p-8 font-mono text-sm md:text-base leading-[2] overflow-x-auto">
                  <div className="text-slate-400 mb-6">
                     <span className="text-emerald-400 font-bold uppercase tracking-wider text-xs mr-2 border border-emerald-500/30 px-2 py-1 rounded bg-emerald-500/10">AI Input</span> 
                     <span className="text-blue-300">call</span> <span className="text-amber-300">search_products</span>(&#123; query: <span className="text-emerald-300">&quot;wireless keyboard&quot;</span>, in_stock: <span className="text-rose-400">true</span> &#125;)
                  </div>
                  <div className="text-slate-500 mb-6 flex items-center gap-3 tracking-wide text-xs">
                     <span className="w-4 h-4 border-2 border-emerald-500/50 border-t-emerald-400 rounded-full animate-spin" />
                     Local MCP Server resolving endpoint...
                  </div>
                  <div className="text-slate-300 pl-6 border-l-[1px] border-white/10 font-light space-y-2">
                    <div><span className="text-emerald-400 block sm:inline">✔ Applied Auth</span> <span className="text-slate-500">(Bearer eyJ...)</span></div>
                    <div><span className="text-emerald-400 block sm:inline">✔ Constructed Request</span> <span className="text-slate-500">(GET /api/v1/inventory?q=wireless+keyboard&amp;stock=1)</span></div>
                    <div><span className="text-emerald-400 block sm:inline">✔ HTTP Call SUCCESS</span> <span className="text-cyan-400">[200 OK]</span> <span className="text-slate-500">(214ms)</span></div>
                  </div>
                  <div className="mt-8">
                    <span className="text-emerald-400 border border-emerald-400/30 tracking-widest bg-emerald-950/30 inline-block px-4 py-2 rounded-lg shadow-[0_0_20px_rgba(16,185,129,0.1)] text-xs uppercase">
                      Result returned to AI successfully!
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
