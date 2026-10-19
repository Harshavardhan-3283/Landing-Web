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
      className="relative min-h-screen w-full bg-white text-black flex flex-col items-center justify-center px-4 sm:px-8 lg:px-12 text-center overflow-hidden"
    >
      {/* Main 2-Column Container */}
      <div className="relative z-10 w-full max-w-7xl xl:max-w-[1450px] mx-auto my-auto py-20 sm:py-24 lg:py-28 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
        {/* Left Column: Headline on crisp white */}
        <div className="flex-1 text-left w-full max-w-3xl lg:max-w-4xl xl:max-w-5xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5.25rem] 2xl:text-[6rem] font-black text-black tracking-tight flex flex-col space-y-3.5 sm:space-y-5 lg:space-y-6 leading-none">
            <div className="whitespace-nowrap">Never Miss a</div>
            <div className="whitespace-nowrap">
              <span className="inline-block bg-[#86efac] text-black px-3 sm:px-5 py-0.5 sm:py-1 rounded-xl sm:rounded-2xl shadow-sm">
                Lead
              </span>{' '}
              .
            </div>
            <div className="whitespace-nowrap">
              Let{' '}
              <span className="inline-block bg-[#9c9dd9] text-black px-3 sm:px-5 py-0.5 sm:py-1 rounded-xl sm:rounded-2xl shadow-sm">
                AI Handle
              </span>{' '}
              The
            </div>
            <div className="whitespace-nowrap">
              <span className="inline-block bg-[#f6ad55] text-black px-3 sm:px-5 py-0.5 sm:py-1 rounded-xl sm:rounded-2xl shadow-sm">
                Follow-Up
              </span>{' '}
              .
            </div>
          </h1>
        </div>

        {/* Right Column: Pricing & Turn-Key Setup Highlight Card */}
        <div className="w-full max-w-lg lg:max-w-[490px] xl:max-w-[520px] shrink-0">
          <div className="relative rounded-2xl bg-white border border-black/15 p-7 sm:p-8 xl:p-9 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.12),0_4px_16px_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.06)] overflow-hidden text-left">
            {/* Dotted background pattern strictly inside the rate card - clear & crisp */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.28) 1.5px, transparent 1.5px)',
                backgroundSize: '18px 18px',
              }}
            />

            <div className="relative z-10 space-y-6">
              {/* Rate Highlight: ₹4/min (No dividing connection line) */}
              <div className="pb-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl sm:text-6xl font-black text-black tracking-tight">
                    ₹4<span className="text-emerald-600 text-2xl sm:text-3xl font-bold">/min</span>
                  </span>
                </div>
              </div>

              {/* Turn-key Setup Highlight: Up to Full Setup at Once */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4.5 h-4.5 text-blue-600" />
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-black leading-tight">
                    Up to Full Setup at Once
                  </h4>
                </div>

                <ul className="text-sm sm:text-base text-black space-y-2.5 pt-1 font-medium">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Custom AI voice prompts &amp; dialogues</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>WhatsApp business &amp; calendar sync</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>End-to-end CRM lead triage configured</span>
                  </li>
                </ul>
              </div>

              {/* Direct Demo Trigger Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={scrollToDemo}
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-xl text-sm sm:text-base font-bold text-white bg-black hover:bg-zinc-800 transition-colors shadow-lg cursor-pointer"
                >
                  <span>Book Free Setup Demo</span>
                  <ArrowRight className="w-4 h-4 text-white" />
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
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-black transition-colors cursor-pointer group z-10"
        aria-label="Scroll to next section"
      >
        <span className="text-[11px] font-mono uppercase tracking-widest text-black">
          Scroll
        </span>
        <ArrowDown className="w-4 h-4 animate-bounce text-black" />
      </button>
    </section>
  );
};
