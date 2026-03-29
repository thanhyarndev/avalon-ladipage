import React from "react";
import { Compass, Globe, Search, Camera, LayoutList, MousePointerClick, ListChecks, CheckCircle2 } from "lucide-react";

export function AutonomousExploration() {
  const steps = [
    { text: "Opens a new browser tab to the URL", icon: Globe },
    { text: "Takes a screenshot and analyzes the page visually", icon: Camera },
    { text: "Extracts the navigation menu structure", icon: LayoutList },
    { text: "Hovers over each menu item to reveal dropdowns", icon: MousePointerClick },
    { text: "Screenshots each expanded state to read contents", icon: Camera },
    { text: "Compiles a structured list of everything found", icon: ListChecks },
    { text: "Closes the tab and returns results", icon: CheckCircle2 }
  ];

  return (
    <section className="bg-[#030712] py-24 md:py-32 px-6 md:px-12 relative overflow-hidden border-t border-slate-800">
      
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-20">
          <span className="text-purple-400 font-bold tracking-[0.2em] uppercase text-sm mb-6 font-[family-name:var(--font-mono)] bg-purple-500/10 px-4 py-2 rounded-full border border-purple-500/20">
            Explorer Mode
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold text-white mb-8 font-[family-name:var(--font-outfit)] leading-tight">
            Autonomous <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">exploration</span>
          </h2>
          <p className="text-xl text-slate-300 font-[family-name:var(--font-inter)] leading-relaxed font-light">
            Beyond recording, Avalon supports completely autonomous browser exploration. 
            The AI sees the page as a human would, reasons about what to explore next, and systematically extracts information.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left: The Prompt and Step List */}
          <div className="order-2 lg:order-1">
            {/* The Prompt Box */}
            <div className="bg-[#111827] rounded-2xl p-6 border border-slate-700/60 shadow-[0_10px_40px_rgba(0,0,0,0.4)] mb-8">
              <div className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-3">User Prompt</div>
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
                  <Search className="w-5 h-5 text-purple-400" />
                </div>
                <div className="text-lg text-white font-[family-name:var(--font-inter)]">
                  &quot;Find all product categories on nike.com&quot;
                </div>
              </div>
            </div>

            {/* Stepper List */}
            <div className="relative pl-6">
              {/* Connecting Line */}
              <div className="absolute top-4 bottom-4 left-[2.3rem] w-[2px] bg-slate-800" />
              
              <div className="space-y-6">
                {steps.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div key={idx} className="relative flex items-center gap-6 group">
                      <div className="relative z-10 w-10 h-10 rounded-full bg-[#111827] border-2 border-slate-700 flex items-center justify-center group-hover:border-purple-500 transition-colors">
                        <Icon className="w-4 h-4 text-slate-400 group-hover:text-purple-400" />
                      </div>
                      <div className="text-slate-300 font-[family-name:var(--font-inter)] group-hover:text-white transition-colors">
                        {step.text}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div className="mt-12 text-slate-400 italic text-sm border-l-2 border-purple-500/50 pl-4 py-1">
              Perfect for competitive research, catalogue mapping, site auditing, and reconnaissance before recording.
            </div>
          </div>

          {/* Right: The Browser Vision Mock */}
          <div className="order-1 lg:order-2">
            <div className="relative bg-[#0d1117] rounded-2xl border border-slate-700/60 shadow-2xl overflow-hidden aspect-[4/3] transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
              {/* Browser Chrome */}
              <div className="flex items-center gap-4 px-4 py-3 bg-[#161b22] border-b border-slate-800">
                <div className="flex gap-2 shrink-0">
                  <div className="w-3 h-3 rounded-full bg-slate-600" />
                  <div className="w-3 h-3 rounded-full bg-slate-600" />
                  <div className="w-3 h-3 rounded-full bg-slate-600" />
                </div>
                <div className="flex-1 bg-[#0d1117] rounded-md border border-slate-700/50 px-3 py-1 flex items-center gap-2 text-xs text-slate-400 font-mono">
                  <Globe className="w-3 h-3 text-slate-500" /> https://nike.com
                </div>
              </div>
              
              {/* Content Area - Simulated AI Vision */}
              <div className="relative w-full h-full p-6 flex flex-col items-center justify-center bg-[#070a0f]">
                {/* Simulated webpage wireframe heavily annotated by AI */}
                <div className="w-full h-12 border-b border-slate-800 flex items-center justify-center gap-8 mb-8 relative">
                   {/* Bounding box annotations */}
                   <div className="absolute inset-0 border border-purple-500/30 bg-purple-500/5">
                     <span className="absolute -top-3 left-2 bg-purple-500 text-white text-[9px] px-1 rounded font-mono">NavArea: 0.99</span>
                   </div>
                   <div className="w-16 h-2 bg-slate-700 rounded relative group">
                     {/* Hover Interaction Simulation */}
                     <div className="absolute -bottom-24 -left-10 w-40 h-20 border border-emerald-500/50 bg-[#0d1117] rounded shadow-xl hidden group-hover:block" />
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400 opacity-50 animate-ping">
                       <MousePointerClick className="w-4 h-4" />
                     </div>
                   </div>
                   <div className="w-16 h-2 bg-slate-700 rounded" />
                   <div className="w-16 h-2 bg-slate-700 rounded" />
                   <div className="w-16 h-2 bg-slate-700 rounded" />
                </div>

                <div className="w-3/4 h-32 bg-slate-800/30 rounded-xl border border-slate-700/50 relative">
                    <div className="absolute inset-0 border-2 border-amber-500/30 border-dashed animate-[spin_10s_linear_infinite]" />
                    <div className="absolute top-2 left-2 flex items-center gap-1">
                      <Camera className="w-3 h-3 text-amber-500" />
                      <span className="text-[10px] text-amber-500 font-mono">Vision Pass</span>
                    </div>
                </div>
                
                {/* AI Overlay text */}
                <div className="absolute bottom-16 right-6 bg-slate-900/80 border border-slate-700 p-3 rounded-xl backdrop-blur-md">
                   <div className="text-[10px] text-purple-400 font-mono mb-1">Status: Exploring Dropdowns</div>
                   <div className="w-32 h-1 bg-slate-800 rounded-full overflow-hidden">
                     <div className="w-[60%] h-full bg-purple-500" />
                   </div>
                </div>

                <div className="absolute inset-0 bg-blue-500/5 mix-blend-screen pointer-events-none" />
              </div>
            </div>
            
          </div>
        </div>

      </div>
    </section>
  );
}
