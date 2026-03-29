import React from "react";
import { Briefcase, ArrowRight, Zap, Calculator, BarChart4, TrendingUp, AlertTriangle, XCircle, CheckCircle2 } from "lucide-react";

export function RoiCalculation() {
  const tableData = [
    { approach: "Manual labor (status quo)", cost: "$78,000/year", time: "N/A", reliability: "Human error rate 3-5%", type: "manual" },
    { approach: "Custom API integrations", cost: "$35,000/year", time: "6-12 months", reliability: "High, but costly to maintain", type: "api" },
    { approach: "Screenshot agents", cost: "$14,000/year", time: "1-2 weeks", reliability: "Brittle — breaks on UI changes", type: "screenshot" },
    { approach: "Avalon", cost: "$4,000/year", time: "1 day", reliability: "API-level — immune to changes", type: "avalon" },
  ];

  return (
    <section className="bg-black py-24 md:py-32 px-6 md:px-12 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Top Feature Header */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <span className="text-emerald-400 font-medium tracking-[0.3em] uppercase text-[10px] md:text-sm mb-6 font-[family-name:var(--font-mono)] border border-emerald-900/50 px-4 py-2 rounded-full inline-block backdrop-blur-sm shadow-[0_0_15px_rgba(16,185,129,0.1)]">
            Business Impact
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-light text-white mb-8 font-[family-name:var(--font-outfit)] leading-[1.1] tracking-tight">
            A concrete <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">example</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-400 font-[family-name:var(--font-inter)] leading-relaxed max-w-3xl font-light">
            A mid-size e-commerce company uses <strong className="font-normal text-white border-b border-white/20 pb-0.5">8 web-based tools</strong> daily: 
            Shopify admin, warehouse WMS, shipping portal, accounting software, customer support tool, analytics dashboard, vendor portal, and returns management.
          </p>
        </div>

        {/* Before / After Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-24">
          <div className="bg-[#111] rounded-3xl p-8 md:p-10 border border-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.8)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 blur-[80px] rounded-full pointer-events-none group-hover:bg-rose-500/15 transition-colors duration-1000" />
            <div className="inline-flex items-center gap-2 text-rose-500 font-mono uppercase tracking-[0.2em] text-xs mb-6 px-3 py-1 bg-rose-950/30 border border-rose-900/50 rounded-full">
              Before Avalon
            </div>
            <p className="text-xl md:text-2xl text-slate-300 font-light font-[family-name:var(--font-inter)] leading-relaxed">
              <span className="text-rose-400 font-medium text-3xl md:text-4xl">5</span> operations staff spend 
              <br/><span className="text-white font-medium text-2xl md:text-3xl border-b border-white/20 pb-0.5">2 hours/day</span> each on cross-system manual workflows.
            </p>
          </div>

          <div className="bg-[#05110c] rounded-3xl p-8 md:p-10 border border-emerald-500/30 shadow-[0_30px_80px_rgba(16,185,129,0.15)] relative overflow-hidden transform md:-translate-y-4 group">
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none group-hover:bg-emerald-500/20 transition-colors duration-1000" />
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />
            
            <div className="inline-flex items-center gap-2 text-emerald-400 font-mono uppercase tracking-[0.2em] text-xs mb-6 px-3 py-1 bg-emerald-950/40 border border-emerald-900/50 rounded-full shadow-[inset_0_0_10px_rgba(16,185,129,0.1)]">
              <Zap className="w-3.5 h-3.5 fill-emerald-400" /> After Avalon
            </div>
            <p className="text-2xl md:text-3xl text-slate-300 font-light font-[family-name:var(--font-inter)] leading-relaxed relative z-10">
              Same workflows completed via natural language in <strong className="font-medium text-4xl text-emerald-300 tracking-tight block mt-2 relative inline-block"><span className="relative z-10">minutes.</span><span className="absolute bottom-1 left-0 right-0 h-3 bg-emerald-500/20 -rotate-2 z-0"></span></strong>
            </p>
          </div>
        </div>

        {/* Financial Table */}
        <div className="max-w-6xl mx-auto mb-24 relative">
          <div className="absolute -left-8 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent hidden lg:block" />
          <div className="flex items-center gap-4 mb-10 pl-2">
            <div className="w-12 h-12 rounded-xl bg-cyan-950/30 border border-cyan-900/50 flex items-center justify-center">
              <Calculator className="w-5 h-5 text-cyan-400" />
            </div>
            <h3 className="text-3xl font-light text-white font-[family-name:var(--font-outfit)] tracking-tight">
              Annual cost to automate 8 business tools
            </h3>
          </div>
          
          <div className="bg-[#0a0a0a] rounded-[2rem] border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.8)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr className="bg-white/[0.02] border-b border-white/10">
                    <th className="py-6 px-8 font-[family-name:var(--font-outfit)] font-light text-slate-400 w-[25%] uppercase tracking-widest text-xs">
                      Approach
                    </th>
                    <th className="py-6 px-8 font-[family-name:var(--font-outfit)] font-light text-slate-400 w-[25%] uppercase tracking-widest text-xs border-l border-white/5">
                      Annual cost
                    </th>
                    <th className="py-6 px-8 font-[family-name:var(--font-outfit)] font-light text-slate-400 w-[20%] uppercase tracking-widest text-xs border-l border-white/5">
                      Time to deploy
                    </th>
                    <th className="py-6 px-8 font-[family-name:var(--font-outfit)] font-light text-slate-400 w-[30%] uppercase tracking-widest text-xs border-l border-white/5">
                      Reliability
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {tableData.map((row, i) => (
                    <tr 
                      key={i} 
                      className={`transition-colors group ${
                        row.type === 'avalon' 
                          ? 'bg-emerald-950/10 hover:bg-emerald-950/20 relative' 
                          : 'hover:bg-white/5'
                      }`}
                    >
                      {row.type === 'avalon' && (
                        <td colSpan={4} className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/5 to-transparent pointer-events-none border-l-2 border-emerald-500 z-0" />
                      )}
                      <td className="py-6 px-8 font-[family-name:var(--font-inter)] font-light text-slate-300 align-middle relative z-10">
                        <div className="flex items-center gap-3">
                          {row.type === 'manual' && <AlertTriangle className="w-4 h-4 text-amber-500" />}
                          {row.type === 'api' && <ArrowRight className="w-4 h-4 text-cyan-400" />}
                          {row.type === 'screenshot' && <XCircle className="w-4 h-4 text-rose-500" />}
                          {row.type === 'avalon' && <CheckCircle2 className="w-4 h-4 text-emerald-400 drop-shadow-[0_0_5px_rgba(52,211,153,0.5)]" />}
                          <span className={row.type === 'avalon' ? 'text-emerald-300 font-medium' : ''}>{row.approach}</span>
                        </div>
                      </td>
                      <td className={`py-6 px-8 font-[family-name:var(--font-mono)] text-lg align-middle border-l border-white/5 relative z-10 ${
                        row.type === 'avalon' ? 'text-emerald-400 font-semibold tracking-wide' : 'text-slate-400 font-light'
                      }`}>
                        {row.cost}
                      </td>
                      <td className={`py-6 px-8 font-[family-name:var(--font-inter)] text-sm align-middle border-l border-white/5 relative z-10 tracking-wide ${
                        row.type === 'avalon' ? 'text-emerald-200 font-medium' : 'text-slate-500 font-light'
                      }`}>
                        {row.time}
                      </td>
                      <td className={`py-6 px-8 font-[family-name:var(--font-inter)] text-sm align-middle border-l border-white/5 relative z-10 leading-relaxed ${
                        row.type === 'avalon' ? 'text-emerald-300 font-medium' : 'text-slate-500 font-light'
                      }`}>
                        {row.reliability}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ROI Showdown - Deep Cinematic Glow */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#030712] rounded-3xl p-8 md:p-14 border border-cyan-900/30 relative overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.8)]">
            {/* Background design */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(34,211,238,0.1)_0%,transparent_60%)] pointer-events-none" />
            <div className="absolute right-0 bottom-0 pointer-events-none opacity-5">
              <TrendingUp className="w-[400px] h-[400px] text-cyan-500 transform translate-x-32 translate-y-32" />
            </div>

            <div className="flex items-center gap-4 mb-12 border-b border-white/10 pb-8 relative z-10">
              <div className="p-3 bg-cyan-950/50 rounded-xl border border-cyan-800/50">
                <BarChart4 className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="text-3xl md:text-4xl font-light text-white font-[family-name:var(--font-outfit)] tracking-tight">
                ROI calculation
              </h3>
            </div>

            <div className="space-y-8 md:space-y-10 relative z-10 font-[family-name:var(--font-inter)]">
              
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-8 group">
                <div className="text-slate-500 text-xs uppercase tracking-[0.2em] font-mono mb-2 md:mb-0 group-hover:text-slate-400 transition-colors">Labor saved</div>
                <div className="text-slate-300 md:text-right">
                  <span className="block text-xs font-mono text-slate-500 mb-2">2 hrs/day &times; 5 staff &times; 260 days &times; $30/hr</span>
                  <span className="text-3xl md:text-4xl font-light text-white tracking-tight">$78,000<span className="text-slate-600 text-xl font-light tracking-normal">/year</span></span>
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-8 group">
                <div className="text-slate-500 text-xs uppercase tracking-[0.2em] font-mono mb-2 md:mb-0 group-hover:text-slate-400 transition-colors">Avalon cost</div>
                <div className="text-slate-300 md:text-right">
                  <span className="block text-xs font-mono text-slate-500 mb-2">LLM tokens ~$200/month + infrastructure</span>
                  <span className="text-3xl md:text-4xl font-light text-emerald-400 tracking-tight">$4,000<span className="text-emerald-700/60 text-xl font-light tracking-normal">/year</span></span>
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-end justify-between pt-6">
                <div>
                   <div className="text-cyan-500/80 text-xs uppercase tracking-[0.3em] font-mono mb-4">Net savings</div>
                   <div className="text-5xl md:text-7xl font-light text-white tracking-tighter">
                     $74,000<span className="text-3xl md:text-4xl text-slate-600 font-light tracking-tight">/yr</span>
                   </div>
                </div>
                <div className="mt-8 md:mt-0 text-left md:text-right">
                   <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 text-emerald-300 px-6 py-3 rounded-full font-mono uppercase tracking-widest text-sm border border-white/10 shadow-[0_0_30px_rgba(16,185,129,0.1)] backdrop-blur-md">
                     <TrendingUp className="w-4 h-4 text-cyan-400" /> ROI 20x
                   </div>
                   <div className="text-slate-500 font-mono text-[10px] uppercase tracking-widest mt-3 opacity-60">in the first year</div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
