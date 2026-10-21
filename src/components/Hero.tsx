import React from 'react';
import {
  ArrowDown,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

interface HeroProps {
  onOpenPrivacy?: () => void;
  onOpenQuote?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuote }) => {
  const scrollToNext = () => {
    const nextSection = document.querySelector('#problem-solution');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleQuoteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onOpenQuote) {
      onOpenQuote();
      return;
    }
    const demo = document.querySelector('#demo-form');
    if (demo) {
      demo.scrollIntoView({ behavior: 'smooth' });
      const input = document.getElementById('fullName');
      if (input) {
        setTimeout(() => input.focus(), 500);
      }
    }
  };

  const services = [
    {
      title: 'AI Voice Calling',
      desc: 'automated inbound and outbound customer conversations.',
    },
    {
      title: 'Lead Qualification',
      desc: 'capture customer requirements and qualify enquiries.',
    },
    {
      title: 'Appointment Scheduling',
      desc: 'coordinate bookings and follow-ups.',
    },
    {
      title: 'Call Analytics',
      desc: 'access call history, outcomes, and performance reports.',
    },
    {
      title: 'Business Integrations',
      desc: 'connect website enquiry forms and supported APIs.',
    },
  ];

  return (
    <section
      id="hero"
      className="relative w-full min-h-[calc(100vh-4rem)] lg:h-[calc(100vh-4rem)] lg:min-h-[640px] lg:max-h-[860px] bg-white text-black flex flex-col justify-center px-4 sm:px-8 lg:px-12 text-center overflow-hidden"
    >
      {/* Main 2-Column Container */}
      <div className="relative z-10 w-full max-w-7xl xl:max-w-[1360px] mx-auto py-4 sm:py-6 lg:py-6 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10">
        {/* Left Column: Headline on crisp white */}
        <div className="flex-1 text-left w-full max-w-2xl lg:max-w-xl xl:max-w-2xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[2.65rem] xl:text-[3.15rem] font-black text-black tracking-tight flex flex-col space-y-1 sm:space-y-1.5 leading-none">
            <div className="whitespace-nowrap">Never Miss a</div>
            <div className="whitespace-nowrap">
              <span className="inline-block bg-[#86efac] text-black px-3 sm:px-4 py-0.5 rounded-xl sm:rounded-2xl shadow-xs">
                Lead
              </span>{' '}
              .
            </div>
            <div className="whitespace-nowrap">
              Let{' '}
              <span className="inline-block bg-[#9c9dd9] text-black px-3 sm:px-4 py-0.5 rounded-xl sm:rounded-2xl shadow-xs">
                AI Handle
              </span>{' '}
              The
            </div>
            <div className="whitespace-nowrap">
              <span className="inline-block bg-[#f6ad55] text-black px-3 sm:px-4 py-0.5 rounded-xl sm:rounded-2xl shadow-xs">
                Follow-Up
              </span>{' '}
              .
            </div>
          </h1>

          {/* Subheading / Description */}
          <div className="mt-3.5 sm:mt-4 space-y-1.5 text-xs sm:text-sm lg:text-[0.95rem] text-zinc-600 font-normal leading-relaxed max-w-lg">
            <p>
              Transform customer communication with enterprise-ready AI voice automation that streamlines inbound and outbound calls, qualifies leads, and coordinates appointments at scale.
            </p>
            <p className="hidden sm:block">
              Unify calling operations, customer interactions, and performance insights through intelligent automation — built to help your business operate smarter.
            </p>
          </div>
        </div>

        {/* Right Column: Premium Services & Pricing Card */}
        <div id="hero-card" className="w-full max-w-md lg:max-w-[420px] xl:max-w-[450px] shrink-0">
          <div className="relative rounded-2xl bg-zinc-950 border border-white/20 p-4 sm:p-5 shadow-2xl shadow-black/50 overflow-hidden text-left text-white">
            <div className="relative z-10 space-y-2.5">
              {/* Category Pill & Status Tag */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/25 flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5 text-emerald-400" />
                  Services &amp; Pricing
                </span>
                <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                  Starting at ₹3/min
                </span>
              </div>

              {/* Pricing Presentation & Headline */}
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-none">
                    ₹3<span className="text-emerald-400 text-lg sm:text-xl font-bold">/min</span>
                  </span>
                  <h3 className="text-sm sm:text-[15px] font-bold text-white tracking-tight leading-tight">
                    AI Calling Starting at ₹3/Minute
                  </h3>
                </div>

                {/* Supporting Description */}
                <p className="mt-1.5 text-[11px] sm:text-xs text-zinc-300 leading-snug font-normal">
                  Automate inbound and outbound calls, qualify leads, manage customer follow-ups, and schedule appointments with intelligent AI voice automation built for growing businesses and enterprise operations.
                </p>
              </div>

              {/* Divider */}
              <div className="border-t border-white/10" />

              {/* 5 Services Included */}
              <div className="space-y-1.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-semibold flex items-center justify-between">
                  <span>Services Included</span>
                  <span className="text-[9px] text-zinc-500 lowercase">5 capabilities</span>
                </div>

                <ul className="space-y-1 text-xs text-zinc-300">
                  {services.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-[11px] sm:text-[11.5px] leading-snug">
                        <strong className="text-white font-semibold">{item.title}</strong>{' '}
                        <span className="text-zinc-400">— {item.desc}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Short Disclaimer & Distinguishing Usage Rate */}
              <div className="space-y-0.5 pt-1.5 border-t border-white/10 text-[9.5px] sm:text-[10px] text-zinc-400 leading-snug">
                <p>
                  * <strong className="text-zinc-300">Disclaimer:</strong> Final pricing depends on call volume, AI configuration, integrations, and applicable usage charges.
                </p>
                <p className="text-zinc-500 text-[9px]">
                  Starting usage rate covers active call minutes. Additional setup, platform, telephony, or integration charges are scoped per deployment.
                </p>
              </div>

              {/* Prominent CTA Button: Get Your Custom Quote */}
              <div className="pt-0.5">
                <button
                  type="button"
                  onClick={handleQuoteClick}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-black bg-white hover:bg-zinc-200 transition-all shadow-md active:scale-[0.99] cursor-pointer group"
                >
                  <span>Get Your Custom Quote</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-black group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle bottom scroll prompt (visible on desktop) */}
      <button
        type="button"
        onClick={scrollToNext}
        className="hidden lg:flex absolute bottom-2 left-1/2 -translate-x-1/2 flex-col items-center gap-0.5 text-black transition-colors cursor-pointer group z-10"
        aria-label="Scroll to next section"
      >
        <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500 group-hover:text-black">
          Scroll
        </span>
        <ArrowDown className="w-3 h-3 animate-bounce text-zinc-600 group-hover:text-black" />
      </button>
    </section>
  );
};
