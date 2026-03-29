import React from "react";
import { Clock, Zap, MessageSquare, ArrowRight, CheckCircle2, Bot } from "lucide-react";

export function EvaluateImpact() {
  const aiQueries = [
    "Check which products are below reorder point and create purchase orders",
    "Reconcile today's shipped orders between Shopify and the warehouse",
    "Find all returns from last week and update inventory accordingly"
  ];

  return (
    <section className="bg-[#030712] py-24 md:py-32 px-6 md:px-12 relative overflow-hidden border-t border-slate-800">
      
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-600/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <span className="text-cyan-400 font-bold tracking-[0.2em] uppercase text-sm mb-6 font-[family-name:var(--font-mono)] bg-cyan-500/10 px-4 py-2 rounded-full border border-cyan-500/20">
            The Final Verdict
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 font-[family-name:var(--font-outfit)] leading-tight mt-6">
            How to evaluate the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">impact</span>
          </h2>
        </div>

        {/* Before / After Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-24 max-w-6xl mx-auto">
          
          {/* Before Column */}
          <div className="bg-[#0d1117] rounded-3xl p-8 md:p-10 border border-slate-800 flex flex-col relative overflow-hidden group hover:border-slate-700 transition-colors">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-rose-500 to-amber-500 opacity-50" />
            <div className="flex items-center gap-3 text-rose-400 font-bold uppercase tracking-wider text-sm mb-8">
              <Clock className="w-5 h-5" /> Before Avalon
            </div>
            <p className="text-xl text-slate-300 font-[family-name:var(--font-inter)] leading-relaxed mb-6">
              A staff member spends <strong className="text-rose-400 font-bold">2-3 hours daily</strong> on cross-system tasks:
            </p>
            <ul className="space-y-4 text-slate-400 font-[family-name:var(--font-inter)] mb-8">
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-2 shrink-0" />
                Checking inventory in the WMS
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-2 shrink-0" />
                Creating purchase orders in the vendor portal
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-2 shrink-0" />
                Updating stock in Shopify & filing shipping requests
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-2 shrink-0" />
                Reconciling orders
              </li>
            </ul>
            <div className="mt-auto bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
              <p className="text-sm text-slate-500 leading-relaxed">
                Each task involves logging into a system, navigating to the right page, copying data, switching tabs, and pasting.
              </p>
            </div>
          </div>

          {/* After Column */}
          <div className="bg-gradient-to-b from-[#111827] to-[#0d1117] rounded-3xl p-8 md:p-10 border border-cyan-900/50 shadow-[0_20px_60px_rgba(8,145,178,0.1)] flex flex-col relative overflow-hidden group hover:border-cyan-700 transition-colors">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-500" />
            <div className="flex items-center gap-3 text-cyan-400 font-bold uppercase tracking-wider text-sm mb-8">
              <Zap className="w-5 h-5 fill-cyan-400" /> After Avalon
            </div>
            <p className="text-xl text-slate-200 font-[family-name:var(--font-inter)] leading-relaxed mb-8">
              The same staff member records each workflow once <span className="text-slate-400">(30 minutes total)</span>. Now they just say:
            </p>
            
            {/* AI Chat Bubbles Simulation */}
            <div className="space-y-4 mb-8">
              {aiQueries.map((query, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-slate-800 shrink-0 flex items-center justify-center border border-slate-700 mt-1">
                    <MessageSquare className="w-4 h-4 text-slate-400" />
                  </div>
                  <div className="bg-blue-500/10 border border-blue-500/20 text-blue-100 p-4 rounded-2xl rounded-tl-sm text-sm font-[family-name:var(--font-inter)] leading-relaxed">
                    &quot;{query}&quot;
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-auto bg-cyan-950/30 p-6 rounded-2xl border border-cyan-900/50 flex flex-col sm:flex-row items-center gap-6 justify-between">
              <div className="text-slate-400 text-sm">
                Each previously took <br/>
                <span className="text-slate-300 font-semibold line-through">20-40 minutes</span>
              </div>
              <ArrowRight className="w-5 h-5 text-cyan-500 hidden sm:block" />
              <div className="text-cyan-100 text-sm text-right">
                With Avalon: <br/>
                <span className="text-cyan-400 font-bold text-2xl tracking-tight">30-60 seconds</span>
              </div>
            </div>
          </div>

        </div>

        {/* The Final Massive CTA / Conclusion Block */}
        <div className="mt-20 max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-[2.5rem] p-10 md:p-16 lg:p-20 text-center relative overflow-hidden shadow-2xl">
            {/* Abstract background rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/10 rounded-full" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/10 rounded-full" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md mb-8 border border-white/20 shadow-lg">
                <Bot className="w-8 h-8 text-white" />
              </div>
              <p className="text-2xl md:text-3xl lg:text-4xl text-white font-[family-name:var(--font-outfit)] font-semibold leading-relaxed max-w-3xl mx-auto mb-10">
                The fastest path to AI-powered operations isn&apos;t rebuilding your tools. 
              </p>
              <p className="text-3xl md:text-4xl lg:text-5xl text-white font-[family-name:var(--font-outfit)] font-black leading-tight max-w-4xl mx-auto">
                It&apos;s teaching AI to use the ones you <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-emerald-200">already have.</span>
              </p>

              <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6">
                <button className="bg-white text-blue-600 hover:bg-slate-50 font-bold py-4 px-10 rounded-full transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.5)] font-[family-name:var(--font-inter)] text-lg w-full sm:w-auto">
                  Start Automating Today
                </button>
                <button className="bg-transparent border border-white/30 text-white hover:bg-white/10 font-bold py-4 px-10 rounded-full transition-colors duration-300 font-[family-name:var(--font-inter)] text-lg w-full sm:w-auto">
                  Book a Demo
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
