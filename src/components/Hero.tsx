import React from 'react';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToNext = () => {
    const nextSection = document.querySelector('#problem-solution');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full bg-black flex flex-col items-center justify-center px-6 sm:px-12 text-center select-none"
    >
      {/* Subtle monochrome dot grid */}
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />

      {/* ONLY these text in the middle */}
      <div className="relative z-10 max-w-5xl mx-auto my-auto py-20 space-y-6">
        {/* Sleek status pill with emerald priority indicator */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-md text-xs font-mono tracking-wider text-emerald-300 shadow-lg shadow-emerald-500/10">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>AUTONOMOUS TELEPHONY AGENT</span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[1.08]">
          Never Miss a Lead.<br />
          <span className="bg-gradient-to-r from-zinc-200 via-blue-200 to-indigo-200 bg-clip-text text-transparent">
            Let AI Handle the Follow-Up.
          </span>
        </h1>
      </div>

      {/* Subtle bottom scroll prompt */}
      <button
        type="button"
        onClick={scrollToNext}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-400 hover:text-white transition-colors cursor-pointer group"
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
