import React from 'react';
import { ArrowDown, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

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
      <div className="absolute inset-0 bg-grid-dark opacity-50 pointer-events-none" />

      {/* Main 2-Column Container */}
      <div className="relative z-10 w-full max-w-7xl xl:max-w-[1450px] mx-auto my-auto py-20 sm:py-24 lg:py-28 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
        {/* Left Column: Enlarged headline fitted cleanly to left side of the screen */}
        <div className="flex-1 text-left w-full max-w-3xl lg:max-w-4xl xl:max-w-5xl">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[5.5rem] 2xl:text-[6.5rem] font-black text-white tracking-tight leading-[1.02]">
            Never Miss a Lead.
            <br />
            <span className="text-zinc-200">
              Let AI Handle the Follow-Up.
            </span>
          </h1>
        </div>

        {/* Right Column: Pricing & Turn-Key Setup Highlight Card (Enlarged, Dotted Background, Clean Non-Neon) */}
        <div className="w-full max-w-lg lg:max-w-[490px] xl:max-w-[520px] shrink-0">
          <div className="relative rounded-2xl bg-zinc-950 border border-white/20 hover:border-white/35 p-7 sm:p-8 xl:p-9 shadow-2xl overflow-hidden transition-colors text-left group">
            {/* Dotted background pattern strictly inside the rate card: balanced brightness, fades softly on hover */}
            <div
              className="absolute inset-0 pointer-events-none opacity-100 group-hover:opacity-15 transition-opacity duration-500 ease-out"
              style={{
                backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.28) 1.35px, transparent 1.35px)',
                backgroundSize: '18px 18px',
              }}
            />

            <div className="relative z-10 space-y-6">
              {/* Rate Highlight: ₹4/min */}
              <div className="border-b border-white/10 pb-5">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl sm:text-6xl font-black text-white tracking-tight">
                    ₹4<span className="text-emerald-400 text-2xl sm:text-3xl font-bold">/min</span>
                  </span>
                </div>
              </div>

              {/* Turn-key Setup Highlight: Up to Full Setup at Once */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4.5 h-4.5 text-blue-400" />
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-white leading-tight">
                    Up to Full Setup at Once
                  </h4>
                </div>

                <ul className="text-sm sm:text-base text-zinc-300 space-y-2.5 pt-1 font-medium">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Custom AI voice prompts &amp; dialogues</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>WhatsApp business &amp; calendar sync</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>End-to-end CRM lead triage configured</span>
                  </li>
                </ul>
              </div>

              {/* Direct Demo Trigger Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={scrollToDemo}
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-xl text-sm sm:text-base font-bold text-black bg-white hover:bg-zinc-200 transition-colors shadow-lg cursor-pointer"
                >
                  <span>Book Free Setup Demo</span>
                  <ArrowRight className="w-4 h-4 text-black" />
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
