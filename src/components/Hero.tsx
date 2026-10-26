import React from 'react';
import {
  ArrowDown,
  ArrowRight,
  Phone,
  Users,
  Calendar,
  BarChart2,
  Shield,
  Sparkles,
} from 'lucide-react';
import { getSignupUrl, getAppUrl } from '../utils/aiToolUrls';

interface HeroProps {
  onOpenPrivacy?: () => void;
  onOpenQuote?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuote }) => {
  const scrollToNext = () => {
    const nextSection = document.querySelector('#platform') || document.querySelector('#problem-solution');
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
      icon: Phone,
      title: 'AI Voice Calling',
      desc: 'Automated inbound and outbound customer conversations.',
    },
    {
      icon: Users,
      title: 'Lead Qualification',
      desc: 'Capture customer requirements and qualify enquiries.',
    },
    {
      icon: Calendar,
      title: 'Appointment Scheduling',
      desc: 'Coordinate bookings and follow-ups.',
    },
    {
      icon: BarChart2,
      title: 'Call Analytics',
      desc: 'Access call history, outcomes, and performance reports.',
    },
  ];

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen bg-white text-black flex flex-col justify-center px-4 sm:px-8 lg:px-12 text-center overflow-hidden pt-16 sm:pt-20 lg:pt-0"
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

          {/* Action CTAs: Get Started & Launch App */}
          <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3">
            <a
              href={getSignupUrl()}
              className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-xs sm:text-sm font-bold text-white bg-black hover:bg-zinc-800 transition-all shadow-md active:scale-[0.99] cursor-pointer group"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Get Started Free</span>
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={getAppUrl()}
              className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-xs sm:text-sm font-bold text-zinc-900 bg-zinc-100 hover:bg-zinc-200 border border-zinc-200 transition-all active:scale-[0.99] cursor-pointer"
            >
              <span>Try Now / Launch App</span>
            </a>
          </div>
        </div>

        {/* Right Column: Premium Services & Pricing Card */}
        <div id="hero-card" className="w-full max-w-lg lg:max-w-[480px] xl:max-w-[510px] shrink-0">
          <div className="relative rounded-3xl bg-white border border-zinc-200/80 p-5 sm:p-6 shadow-2xl shadow-zinc-200/50 text-left text-black">
            {/* Top Row: Starting From badge & price (left) + Custom Enterprise Pricing (right) */}
            <div className="grid grid-cols-12 gap-3 sm:gap-4 items-center pb-4">
              {/* Left Sub-column: Badge + ₹4/min */}
              <div className="col-span-5 pr-3 border-r border-zinc-200">
                <span className="inline-block bg-[#E8E8FD] text-[#5551FF] text-[10px] sm:text-[11px] font-extrabold px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                  Starting From
                </span>
                <div className="mt-1 flex items-baseline">
                  <span className="text-4xl sm:text-5xl font-black text-black tracking-tight leading-none">
                    ₹4
                  </span>
                  <span className="text-base sm:text-lg font-bold text-black ml-0.5">
                    /min
                  </span>
                </div>
              </div>

              {/* Right Sub-column: Title + Subtitle + Description */}
              <div className="col-span-7 pl-1">
                <h3 className="text-sm sm:text-[15px] font-bold text-black leading-snug tracking-tight">
                  Custom Enterprise Pricing
                </h3>
                <div className="text-xs font-semibold text-zinc-700 mt-0.5">
                  Starting at ₹4/minute
                </div>
                <p className="mt-1 text-[11px] text-zinc-500 leading-relaxed font-normal">
                  Volume-based pricing tailored to your calling requirements. Higher usage may qualify for lower per-minute rates.
                </p>
              </div>
            </div>

            {/* 4 Feature Points in 2x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 mt-1">
              {services.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#F8F9FA] border border-zinc-100 p-2.5 sm:p-3 flex items-start gap-2.5 transition-colors hover:bg-zinc-100/70"
                  >
                    <div className="w-8 h-8 rounded-lg bg-zinc-200/70 flex items-center justify-center shrink-0 text-zinc-700 mt-0.5">
                      <Icon className="w-4 h-4 text-zinc-800" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-black tracking-tight">
                        {item.title}
                      </h4>
                      <p className="text-[10px] text-zinc-500 leading-snug mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Prominent CTA Button: Get Your Custom Quote */}
            <div className="mt-4">
              <button
                type="button"
                onClick={handleQuoteClick}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold text-white bg-black hover:bg-zinc-800 transition-all shadow-md active:scale-[0.99] cursor-pointer group"
              >
                <span>Get Your Custom Quote</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Short Disclaimer */}
            <div className="mt-3 flex items-start gap-2 text-[10px] sm:text-[10.5px] text-zinc-500 leading-snug">
              <Shield className="w-3.5 h-3.5 text-zinc-400 shrink-0 mt-0.5" />
              <p>
                <span className="font-medium text-zinc-600">Disclaimer:</span> Final pricing depends on call volume, AI configuration, integrations, and applicable usage charges.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle bottom scroll prompt (visible on desktop) */}
      <button
        type="button"
        onClick={scrollToNext}
        className="hidden lg:flex absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-0.5 text-black transition-colors cursor-pointer group z-10"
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
