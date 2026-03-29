import React from "react";
import { AlertCircle, CheckCircle2, XCircle, Infinity as InfinityIcon, Sparkles } from "lucide-react";

export function ApiVsScreenshot() {
  const comparisons = [
    {
      scenario: "Website redesign",
      screenshot: "Breaks — buttons moved",
      api: "Unaffected — API unchanged",
    },
    {
      scenario: "A/B test variant",
      screenshot: "May see different layout",
      api: "Unaffected",
    },
    {
      scenario: "Loading spinner",
      screenshot: "Must wait and retry",
      api: "Instant API response",
    },
    {
      scenario: "Pop-up / cookie banner",
      screenshot: "Gets confused",
      api: "Unaffected",
    },
    {
      scenario: "Anti-bot / CAPTCHA",
      screenshot: "Blocked entirely",
      api: "Normal API traffic",
    },
    {
      scenario: "Scale to 100 parallel",
      screenshot: "100 browser instances needed",
      api: "100 HTTP calls (trivial)",
    }
  ];

  return (
    <section className="bg-[#0a0a0a] py-24 md:py-32 px-6 md:px-12 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <span className="text-emerald-400 font-medium tracking-[0.3em] uppercase text-[10px] md:text-sm mb-6 font-[family-name:var(--font-mono)] border border-emerald-900/50 px-4 py-2 rounded-full inline-block backdrop-blur-sm shadow-[0_0_15px_rgba(16,185,129,0.1)]">
            The Advantage
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-light text-white mb-8 font-[family-name:var(--font-outfit)] leading-[1.1] tracking-tight">
            Why API-level beats <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">screenshot-level</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-400 font-[family-name:var(--font-inter)] leading-relaxed font-light">
            Products like browser automation agents take a different approach: they look at screenshots and simulate mouse clicks. 
            <span className="text-white font-normal block mt-2 relative inline-flex items-center gap-2"> Avalon&apos;s API-level approach is fundamentally superior. <Sparkles className="w-5 h-5 text-emerald-400" /></span>
          </p>
        </div>

        {/* Cost Comparison High-level Card - Cinematic Luxury */}
        <div className="bg-[#111] rounded-3xl p-8 md:p-12 border border-white/5 shadow-[0_30px_80px_rgba(0,0,0,0.8)] max-w-4xl mx-auto mb-24 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none group-hover:bg-emerald-500/20 transition-colors duration-1000" />
          
          <h3 className="text-2xl md:text-3xl font-light text-white mb-6 font-[family-name:var(--font-outfit)] flex flex-wrap items-center gap-4 relative z-10">
            Cost: Screenshot agent vs Avalon <span className="hidden md:inline text-slate-700">—</span> 
            <span className="text-emerald-400 bg-emerald-950/40 border border-emerald-900/50 px-4 py-1.5 rounded-full text-base uppercase tracking-widest font-mono shadow-[inset_0_0_15px_rgba(16,185,129,0.2)]">10x cheaper</span>
          </h3>
          <p className="text-slate-400 text-lg leading-relaxed font-[family-name:var(--font-inter)] font-light relative z-10">
            Screenshot analysis requires sending high-resolution images to a vision model for <em className="text-white">every step</em>. 
            API-level automation sends only structured text. <strong className="text-white font-normal border-b border-white/20 pb-0.5">The gap compounds at scale.</strong>
          </p>
        </div>

        {/* The VS Table - Dark Mode Elegance */}
        <div className="max-w-5xl mx-auto mb-24 relative">
          <div className="absolute -left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent hidden lg:block" />
          <h4 className="text-3xl font-light text-white mb-10 font-[family-name:var(--font-outfit)] tracking-tight">
            Full comparison
          </h4>
          
          <div className="bg-[#0a0a0a] rounded-[2rem] border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.8)] overflow-hidden relative">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-white/[0.02] border-b border-white/10">
                    <th className="py-6 px-8 font-[family-name:var(--font-outfit)] font-light text-slate-300 w-[30%] uppercase tracking-widest text-xs">
                      Failure scenario
                    </th>
                    <th className="py-6 px-8 font-[family-name:var(--font-outfit)] font-light text-slate-400 w-[35%] uppercase tracking-widest text-xs border-l border-white/5">
                      <div className="flex items-center justify-between">
                        Screenshot agent
                        <AlertCircle className="w-4 h-4 text-slate-500" />
                      </div>
                    </th>
                    <th className="py-6 px-8 font-[family-name:var(--font-outfit)] font-semibold text-emerald-400 w-[35%] uppercase tracking-widest text-xs bg-emerald-950/20 border-l border-emerald-900/30">
                      <div className="flex items-center justify-between">
                        Avalon (API)
                        <Sparkles className="w-4 h-4 text-emerald-500" />
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {comparisons.map((row, i) => (
                    <tr key={i} className="hover:bg-white/5 transition-colors group">
                      
                      {/* Scenario Column */}
                      <td className="py-6 px-8 font-[family-name:var(--font-inter)] font-light text-white align-middle">
                        {row.scenario}
                      </td>
                      
                      {/* Screenshot Agent (Negative) */}
                      <td className="py-6 px-8 align-middle border-l border-white/5">
                        <div className="flex items-start gap-3">
                          <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                          <span className="text-slate-400 font-light font-[family-name:var(--font-inter)] group-hover:text-slate-300 transition-colors">
                            {row.screenshot}
                          </span>
                        </div>
                      </td>
                      
                      {/* Avalon (Positive) */}
                      <td className="py-6 px-8 align-middle border-l border-emerald-900/30 bg-emerald-950/10 group-hover:bg-emerald-950/30 transition-colors relative">
                        {/* Hover subtle glow on the winning side */}
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                        <div className="flex items-start gap-3 relative z-10">
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5 drop-shadow-[0_0_5px_rgba(52,211,153,0.5)]" />
                          <span className="text-emerald-300 font-medium font-[family-name:var(--font-inter)] tracking-wide">
                            {row.api}
                          </span>
                        </div>
                      </td>
                      
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Final Design Principle Box - Cinematic Deep Glow */}
        <div className="bg-[#051114] border border-cyan-900/50 rounded-3xl p-8 md:p-14 text-center max-w-4xl mx-auto shadow-[0_40px_100px_rgba(0,0,0,0.8)] relative overflow-hidden group">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.1)_0%,transparent_70%)] pointer-events-none group-hover:scale-110 transition-transform duration-1000" />
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
          
          <h4 className="text-sm md:text-base text-cyan-400 font-[family-name:var(--font-mono)] uppercase tracking-[0.3em] mb-8 relative z-10">
            The design principle
          </h4>
          <p className="text-3xl md:text-5xl lg:text-5xl font-light text-white mb-10 font-[family-name:var(--font-outfit)] leading-tight relative z-10">
            Use <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 italic">vision</span> to learn, use <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 italic">APIs</span> to execute.
          </p>
          <p className="text-lg md:text-xl text-slate-400 font-[family-name:var(--font-inter)] leading-relaxed font-light max-w-3xl mx-auto relative z-10">
            Avalon uses screenshots during exploration and recording (to understand the UI), but <strong className="text-white font-normal underline decoration-white/20 underline-offset-4">all execution happens at the API level</strong> — fast, cheap, and reliable.
          </p>
        </div>

      </div>
    </section>
  );
}
