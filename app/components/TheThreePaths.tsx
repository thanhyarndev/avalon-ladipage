import React from "react";
import { XCircle, CheckCircle2, Code2, MonitorPlay, Zap } from "lucide-react";

export function TheThreePaths() {
  return (
    <section className="bg-black py-24 md:py-32 px-6 md:px-12 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <span className="text-white/60 font-medium tracking-[0.3em] uppercase text-xs md:text-sm mb-6 font-[family-name:var(--font-mono)] border border-white/10 px-4 py-2 rounded-full inline-block backdrop-blur-sm">
            Comparable AI Agent Mode
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-8 font-[family-name:var(--font-outfit)] leading-[1.1] mt-6 tracking-tight">
            The three paths to AI-powered operations
            <span className="block text-slate-500 font-light mt-4 text-2xl md:text-3xl">and why two of them fail</span>
          </h2>
        </div>

        {/* The 3 Paths Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-7xl mx-auto">
          
          {/* PATH 1 */}
          <div className="bg-[#111]/80 backdrop-blur-xl rounded-3xl p-8 md:p-10 border border-white/5 flex flex-col opacity-60 hover:opacity-100 transition-opacity duration-500 group">
            <div className="flex items-start justify-between mb-8">
              <div className="p-3 bg-white/5 rounded-xl shadow-sm border border-white/10 group-hover:bg-white/10 transition-colors">
                <Code2 className="w-6 h-6 text-slate-400 group-hover:text-white" />
              </div>
              <span className="inline-flex items-center gap-1.5 text-rose-500 bg-rose-950/30 border border-rose-900/50 px-3 py-1 rounded-full text-xs uppercase tracking-widest font-[family-name:var(--font-mono)]">
                <XCircle className="w-4 h-4" /> Fail
              </span>
            </div>
            
            <h3 className="text-2xl font-light text-white mb-2 font-[family-name:var(--font-outfit)]">
              Path 1: Custom API integration
            </h3>
            
            <p className="text-slate-400 font-[family-name:var(--font-inter)] leading-relaxed mb-8 flex-grow font-light">
              Reverse-engineer each tool&apos;s API, build a middleware layer, handle auth and edge cases, write tests, maintain it when the tool updates.
            </p>
            
            <div className="bg-black/50 rounded-2xl p-6 border border-white/5 mb-8 space-y-4">
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-slate-500 font-mono mb-1">Engineering Cost</span>
                <span className="text-slate-200 font-medium text-lg">$15-30K <span className="text-slate-500 font-light text-base">per tool</span></span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-slate-500 font-mono mb-1">Time to Value</span>
                <span className="text-slate-200 font-medium text-lg">4-8 weeks <span className="text-slate-500 font-light text-base">per tool</span></span>
              </div>
              <div className="pt-4 border-t border-white/5">
                <span className="block text-slate-500 text-sm font-light">
                  For 10 tools, that&apos;s $150-300K and 6-12 months before AI works.
                </span>
              </div>
            </div>
            
            <div className="text-center font-medium text-slate-500 text-sm uppercase tracking-widest font-[family-name:var(--font-mono)]">
               Too slow, too expensive.
            </div>
          </div>

          {/* PATH 2 */}
          <div className="bg-[#111]/80 backdrop-blur-xl rounded-3xl p-8 md:p-10 border border-white/5 flex flex-col opacity-60 hover:opacity-100 transition-opacity duration-500 group">
            <div className="flex items-start justify-between mb-8">
              <div className="p-3 bg-white/5 rounded-xl shadow-sm border border-white/10 group-hover:bg-white/10 transition-colors">
                <MonitorPlay className="w-6 h-6 text-slate-400 group-hover:text-white" />
              </div>
              <span className="inline-flex items-center gap-1.5 text-rose-500 bg-rose-950/30 border border-rose-900/50 px-3 py-1 rounded-full text-xs uppercase tracking-widest font-[family-name:var(--font-mono)]">
                <XCircle className="w-4 h-4" /> Fail
              </span>
            </div>
            
            <h3 className="text-2xl font-light text-white mb-2 font-[family-name:var(--font-outfit)]">
              Path 2: Screenshot agents
            </h3>
            
            <p className="text-slate-400 font-[family-name:var(--font-inter)] leading-relaxed mb-8 flex-grow font-light">
              The AI looks at screenshots (Anthropic Computer Use, OpenAI Operator) and simulates mouse clicks. Sounds magical until the UI changes, shows a CAPTCHA, or renders a loading spinner.
            </p>
            
            <div className="bg-black/50 rounded-2xl p-6 border border-white/5 mb-8 space-y-4">
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-slate-500 font-mono mb-1">Execution Speed</span>
                <span className="text-slate-200 font-medium text-lg">8-15 seconds <span className="text-slate-500 font-light text-base">per action</span></span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-slate-500 font-mono mb-1">Running Cost</span>
                <span className="text-slate-200 font-medium text-lg">$0.02-0.04 <span className="text-slate-500 font-light text-base">in vision tokens</span></span>
              </div>
              <div className="pt-4 border-t border-white/5">
                <span className="block text-slate-500 text-sm font-light">
                  Breaks instantly on UI updates or minor latency variations.
                </span>
              </div>
            </div>
            
            <div className="text-center font-medium text-slate-500 text-sm uppercase tracking-widest font-[family-name:var(--font-mono)]">
               Too slow, brittle, costly.
            </div>
          </div>

          {/* PATH 3 - AVALON (Highlight - Cinematic Luxury Edition) */}
          <div className="bg-[#050f0c] rounded-3xl p-8 md:p-10 border border-emerald-500/30 shadow-[0_30px_80px_rgba(16,185,129,0.1)] flex flex-col relative transform lg:-translate-y-4 z-10 group overflow-hidden">
            {/* Cinematic subtle glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.1)_0%,transparent_70%)] pointer-events-none" />
            <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />

            {/* Glowing badge */}
            <div className="absolute top-0 right-10 -translate-y-1/2 bg-emerald-950/80 border border-emerald-500/50 text-emerald-400 px-4 py-1.5 rounded-full text-[10px] uppercase font-[family-name:var(--font-mono)] shadow-[0_0_20px_rgba(16,185,129,0.3)] backdrop-blur-md tracking-widest">
              The Path
            </div>

            <div className="flex items-start justify-between mb-8 relative z-10">
              <div className="p-3 bg-emerald-500 rounded-xl shadow-[0_0_30px_rgba(16,185,129,0.4)] border border-emerald-400 relative">
                <div className="absolute inset-0 bg-white/20 rounded-xl mix-blend-overlay" />
                <Zap className="w-6 h-6 text-white fill-white relative z-10" />
              </div>
              <span className="inline-flex items-center gap-1.5 text-emerald-400 bg-emerald-950/40 border border-emerald-900/50 px-3 py-1 rounded-full text-xs uppercase tracking-widest font-[family-name:var(--font-mono)] shadow-[inset_0_0_10px_rgba(16,185,129,0.1)]">
                <CheckCircle2 className="w-4 h-4" /> Success
              </span>
            </div>
            
            <h3 className="text-3xl font-light text-white mb-2 font-[family-name:var(--font-outfit)] relative z-10 tracking-tight">
              Path 3: Avalon
            </h3>
            
            <p className="text-emerald-100/70 font-[family-name:var(--font-inter)] leading-relaxed mb-8 flex-grow font-light relative z-10">
              Record yourself using the tool for 5 minutes. Avalon captures the HTTP calls, reverse-engineers the API, and generates definitions the AI calls directly.
            </p>
            
            <div className="bg-[#020806]/50 backdrop-blur-sm rounded-2xl p-6 border border-emerald-500/20 mb-8 space-y-4 relative z-10 shadow-inner shadow-black/50">
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-emerald-500/80 font-mono mb-1">Setup Time</span>
                <span className="text-emerald-50 font-medium text-xl">5 minutes <span className="text-emerald-500 font-light text-base">per tool</span></span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-emerald-500/80 font-mono mb-1">Execution Speed</span>
                <span className="text-emerald-50 font-medium text-xl">0.2-0.5s <span className="text-emerald-500 font-light text-base">per action</span></span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-emerald-500/80 font-mono mb-1">Running Cost</span>
                <span className="text-emerald-50 font-medium text-xl">$0.003 <span className="text-emerald-500 font-light text-base">per action</span></span>
              </div>
            </div>
            
            <div className="text-center font-medium text-emerald-500 text-sm uppercase tracking-widest font-[family-name:var(--font-mono)] relative z-10">
               Fast, cheap, reliable.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
