import React from "react";
import { Terminal, MousePointer2, ArrowRightLeft, LockKeyholeOpen } from "lucide-react";

export function TheHiddenInsight() {
  return (
    <section className="bg-[#030712] py-24 md:py-32 px-6 md:px-12 relative overflow-hidden">
      
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-cyan-500/10 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Text Content */}
          <div className="order-2 lg:order-1 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 font-semibold font-[family-name:var(--font-mono)] text-sm mb-8">
              <LockKeyholeOpen className="w-4 h-4" />
              The Hidden Insight
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold text-white mb-8 font-[family-name:var(--font-outfit)] leading-tight">
              Every web app <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">already has an API.</span>
            </h2>
            
            <div className="space-y-6 text-lg md:text-xl text-slate-300 font-[family-name:var(--font-inter)] leading-relaxed font-light">
              <p>
                When you click <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 rounded-md text-white font-medium text-sm mx-1 shadow-sm"><MousePointer2 className="w-3 h-3" /> Submit Order</span> in your vendor portal, your browser doesn&apos;t send a mechanical click event to the server.
              </p>
              <p>
                It literally sends the raw data payload: <br/>
                <code className="text-sm font-[family-name:var(--font-mono)] bg-slate-800/80 px-2 py-1 rounded text-emerald-400 border border-slate-700/50 mt-2 inline-block">POST /api/v2/orders &#123; items: [...], shipping: &quot;express&quot; &#125;</code>
              </p>
              <p className="border-l-2 border-cyan-500 pl-6 text-slate-200 mt-8 italic font-medium">
                That HTTP call <strong className="text-cyan-400 font-bold">IS the API</strong> — it&apos;s just not documented, not public, and not designed for external use. Avalon captures those hidden calls and makes them usable.
              </p>
            </div>
          </div>

          {/* Right Visual / Code Block */}
          <div className="order-1 lg:order-2 relative w-full perspective-[1000px]">
            {/* The Floating UI Button */}
            <div className="absolute -top-6 -left-6 z-30 animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="bg-white rounded-xl shadow-2xl p-4 flex items-center gap-4 border border-slate-100 transform -rotate-6">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <MousePointer2 className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">User Action</div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-colors text-sm">
                    Submit Order
                  </button>
                </div>
              </div>
            </div>

            <div className="absolute top-12 -left-8 z-20 text-cyan-400/50 rotate-90 lg:rotate-0 lg:left-0 lg:-translate-x-12">
               <ArrowRightLeft className="w-12 h-12" />
            </div>

            {/* Code Window */}
            <div className="relative rounded-2xl bg-[#0d1117] border border-slate-700/60 shadow-[0_30px_100px_rgba(0,0,0,0.6)] overflow-hidden transform rotate-2 hover:rotate-0 transition-transform duration-500">
              
              {/* Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#161b22] border-b border-slate-700/60">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center gap-2 text-slate-500 text-xs font-[family-name:var(--font-mono)] font-medium">
                  <Terminal className="w-3 h-3" /> network_payload.log
                </div>
                <div className="w-10" /> {/* Spacer */}
              </div>

              {/* Code Content */}
              <div className="p-6 font-[family-name:var(--font-mono)] text-sm md:text-base leading-relaxed overflow-x-auto">
                <div className="line text-slate-400 mb-4">
                  <span className="text-emerald-400 font-bold">POST</span> <span className="text-blue-300">/api/v2/orders</span> <span className="text-slate-500">HTTP/2</span>
                  <br />
                  <span className="text-indigo-300">Host:</span> <span className="text-slate-300">vendor-internal.app.com</span>
                  <br />
                  <span className="text-indigo-300">Content-Type:</span> <span className="text-slate-300">application/json</span>
                  <br />
                  <span className="text-indigo-300">Authorization:</span> <span className="text-slate-300">Bearer eyJhbG...</span>
                </div>
                
                <div className="line text-slate-300">
                  <span className="text-amber-300">&#123;</span>
                  <div className="pl-4">
                    <span className="text-sky-300">&quot;items&quot;</span><span className="text-slate-400">:</span> <span className="text-amber-300">[</span>
                    <div className="pl-4">
                      <span className="text-amber-300">&#123;</span> <span className="text-sky-300">&quot;id&quot;</span><span className="text-slate-400">:</span> <span className="text-emerald-300">&quot;sku-842&quot;</span><span className="text-slate-400">,</span> <span className="text-sky-300">&quot;qty&quot;</span><span className="text-slate-400">:</span> <span className="text-purple-400">50</span> <span className="text-amber-300">&#125;</span><span className="text-slate-400">,</span>
                      <br/>
                      <span className="text-amber-300">&#123;</span> <span className="text-sky-300">&quot;id&quot;</span><span className="text-slate-400">:</span> <span className="text-emerald-300">&quot;sku-199&quot;</span><span className="text-slate-400">,</span> <span className="text-sky-300">&quot;qty&quot;</span><span className="text-slate-400">:</span> <span className="text-purple-400">12</span> <span className="text-amber-300">&#125;</span>
                    </div>
                    <span className="text-amber-300">]</span><span className="text-slate-400">,</span>
                    <br />
                    <span className="text-sky-300">&quot;shipping&quot;</span><span className="text-slate-400">:</span> <span className="text-emerald-300">&quot;express_overnight&quot;</span><span className="text-slate-400">,</span>
                    <br />
                    <span className="text-sky-300">&quot;urgent_flag&quot;</span><span className="text-slate-400">:</span> <span className="text-rose-400">true</span>
                  </div>
                  <span className="text-amber-300">&#125;</span>
                </div>
                
                {/* Simulated Terminal Cursor */}
                <div className="mt-4 w-2 h-4 bg-cyan-400 animate-pulse" />
              </div>
            </div>
            
            {/* Avalon Intercept Label */}
            <div className="absolute -bottom-6 right-6 z-30">
              <div className="bg-cyan-500/10 backdrop-blur-md rounded-xl shadow-lg p-3 border border-cyan-500/30 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center">
                  <LockKeyholeOpen className="w-4 h-4 text-white" />
                </div>
                <div className="text-sm font-semibold text-cyan-400 font-[family-name:var(--font-inter)]">
                  Avalon <span className="text-white">API Generated!</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
