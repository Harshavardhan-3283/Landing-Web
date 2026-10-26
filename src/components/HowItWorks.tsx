import React from 'react';
import { MousePointerClick, PhoneCall, CalendarClock, LayoutDashboard, ArrowRight } from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/siteContent';
import { getSignupUrl } from '../utils/aiToolUrls';

const stepIcons = [
  MousePointerClick,
  PhoneCall,
  CalendarClock,
  LayoutDashboard,
];

const stepColors = [
  {
    iconBg: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    tagColor: 'text-blue-400',
    dotColor: 'bg-blue-400',
    hoverBorder: 'hover:border-blue-500/50',
  },
  {
    iconBg: 'bg-violet-500/20 text-violet-400 border-violet-500/30',
    tagColor: 'text-violet-400',
    dotColor: 'bg-violet-400',
    hoverBorder: 'hover:border-violet-500/50',
  },
  {
    iconBg: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    tagColor: 'text-amber-400',
    dotColor: 'bg-amber-400',
    hoverBorder: 'hover:border-amber-500/50',
  },
  {
    iconBg: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    tagColor: 'text-emerald-400',
    dotColor: 'bg-emerald-400',
    hoverBorder: 'hover:border-emerald-500/50',
  },
];

export const HowItWorks: React.FC<{ onOpenDemo: () => void }> = ({ onOpenDemo }) => {
  return (
    <section id="how-it-works" className="py-28 bg-black text-white relative border-t border-white/10">
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-xs font-bold text-blue-400 uppercase tracking-wider">
            <span>Automated 4-Step Lifecycle</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            How It Works:{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-400 bg-clip-text text-transparent">
              From Click to Confirmed Appointment.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-medium">
            A frictionless automated bridge between your website visitors and qualified business appointments.
          </p>
        </div>

        {/* Workflow Grid */}
        <div className="mt-20 relative">
          {/* Connecting Line on Desktop with colored gradient */}
          <div className="hidden lg:block absolute top-1/2 left-12 right-12 h-0.5 bg-gradient-to-r from-blue-500 via-violet-500 via-amber-500 to-emerald-500 -translate-y-12 z-0 opacity-40" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {WORKFLOW_STEPS.map((step, idx) => {
              const Icon = stepIcons[idx] || PhoneCall;
              const color = stepColors[idx] || stepColors[0];
              return (
                <div
                  key={step.step}
                  className={`group rounded-2xl bg-zinc-950 border border-white/15 p-7 ${color.hoverBorder} transition-all duration-300 hover:shadow-xl hover:shadow-black/50 flex flex-col justify-between`}
                >
                  <div>
                    {/* Top Step Badge + Colored Icon */}
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${color.iconBg} group-hover:scale-110 transition-transform duration-200 shadow-md`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-2xl font-black font-mono text-zinc-600 group-hover:text-zinc-300 transition-colors">
                        {step.step}
                      </span>
                    </div>

                    <span className={`text-xs font-bold tracking-wider uppercase ${color.tagColor}`}>
                      {step.tagline}
                    </span>

                    <h3 className="text-lg font-bold text-white mt-1 mb-3">
                      {step.title}
                    </h3>

                    <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                      {step.description}
                    </p>
                  </div>

                  {/* Highlight */}
                  <div className="mt-6 pt-4 border-t border-white/10">
                    <p className="text-xs font-semibold text-zinc-300 flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${color.dotColor} shrink-0 animate-pulse`}></span>
                      <span>{step.highlight}</span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Callout Banner */}
        <div className="mt-14 p-8 rounded-2xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 text-white border border-blue-500/30 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-white">
              Ready to automate lead follow-up for your website?
            </h4>
            <p className="text-xs sm:text-sm text-zinc-400">
              See the complete 4-step workflow live using your business's real services.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={getSignupUrl()}
              className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all border border-blue-400/30 shadow-md shadow-blue-500/25"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </a>
            <button
              type="button"
              onClick={onOpenDemo}
              className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold text-zinc-300 bg-zinc-900 hover:bg-zinc-800 transition-all border border-white/10"
            >
              <span>Request Workflow Demo</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
