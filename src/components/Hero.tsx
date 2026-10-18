import React from 'react';
import { ArrowDown, Zap, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToNext = () => {
    const nextSection = document.querySelector('#problem-solution');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToDemo = (e: React.MouseEvent) => {
    e.preventDefault();
    const demo = document.querySelector('#demo-form');
    if (demo) {
      demo.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full bg-black flex flex-col items-center justify-center px-4 sm:px-8 lg:px-12 text-center select-none overflow-hidden"
    >
      {/* Subtle monochrome dot grid */}
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto my-auto py-20 flex flex-col items-center justify-center">
        {/* Center Headline */}
        <div className="max-w-3xl xl:max-w-4xl mx-auto space-y-6">
          {/* Sleek status pill with emerald priority indicator */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-md text-xs font-mono tracking-wider text-emerald-300 shadow-lg shadow-emerald-500/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>AUTONOMOUS TELEPHONY AGENT</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white tracking-tighter leading-[1.08]">
            Never Miss a Lead.<br />
            <span className="bg-gradient-to-r from-zinc-200 via-blue-200 to-indigo-200 bg-clip-text text-transparent">
              Let AI Handle the Follow-Up.
            </span>
          </h1>
        </div>

        {/* Right-Side Pricing & Setup Highlight Card (Floating on desktop right, centered below on mobile) */}
        <div className="mt-10 lg:mt-0 lg:absolute lg:right-6 xl:right-12 2xl:right-16 lg:top-1/2 lg:-translate-y-1/2 z-20 w-full max-w-xs sm:max-w-sm">
          <div className="relative rounded-2xl bg-zinc-950/90 border border-white/20 p-5 sm:p-6 shadow-2xl backdrop-blur-xl hover:border-emerald-500/60 transition-all duration-300 group text-left">
            {/* Ambient soft glow */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500/20 via-blue-500/20 to-indigo-500/20 rounded-2xl blur-md opacity-40 group-hover:opacity-80 transition-opacity pointer-events-none" />

            <div className="relative z-10 space-y-4">
              {/* Badge */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider">
                  <Zap className="w-3 h-3 text-emerald-400" />
                  <span>Transparent Rate</span>
                </span>
                <span className="text-[10px] font-mono text-zinc-500 font-medium">Turn-Key Setup</span>
              </div>

              {/* Highlight 1: Starts from 4rs Talk time */}
              <div className="border-b border-white/10 pb-3.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block mb-1">
                  AI Calling Talk Time
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                    ₹4<span className="text-emerald-400 text-lg sm:text-xl font-bold">/min</span>
                  </span>
                  <span className="text-xs text-zinc-400 font-semibold">(4 Rs) Talk Time</span>
                </div>
                <p className="text-xs text-zinc-400 mt-1 leading-snug">
                  Starts from <strong>4 Rs Talk Time</strong> per minute. No hidden platform markups.
                </p>
              </div>

              {/* Highlight 2: Upto full setup at once */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center shrink-0">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white leading-tight">
                      Up to Full Setup at Once
                    </h4>
                    <span className="text-[10px] text-zinc-400">Zero-friction single deployment</span>
                  </div>
                </div>

                <ul className="text-xs text-zinc-400 space-y-1.5 pt-1 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Custom AI voice prompts &amp; dialogues</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>WhatsApp business &amp; calendar sync</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>End-to-end CRM lead triage configured</span>
                  </li>
                </ul>
              </div>

              {/* Direct Demo Trigger Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={scrollToDemo}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-black bg-white hover:bg-zinc-200 transition-colors shadow-md cursor-pointer"
                >
                  <span>Book Free Setup Demo</span>
                  <ArrowRight className="w-3.5 h-3.5 text-black" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle bottom scroll prompt */}
      <button
        type="button"
        onClick={scrollToNext}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-400 hover:text-white transition-colors cursor-pointer group z-10"
        aria-label="Scroll to next section"
      >
        <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 group-hover:text-blue-300">
          Scroll
        </span>
        <ArrowDown className="w-4 h-4 animate-bounce text-zinc-400 group-hover:text-blue-400" />
      </button>
    </section>
  );
};
