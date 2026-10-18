import React from 'react';
import { MousePointerClick, PhoneCall, CalendarClock, LayoutDashboard, ArrowRight } from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/siteContent';

const stepIcons = [
  MousePointerClick,
  PhoneCall,
  CalendarClock,
  LayoutDashboard,
];

export const HowItWorks: React.FC<{ onOpenDemo: () => void }> = ({ onOpenDemo }) => {
  return (
    <section id="how-it-works" className="py-28 bg-black text-white relative border-t border-white/10">
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/20 bg-zinc-900 text-xs font-bold text-white uppercase tracking-wider">
            <span>Automated 4-Step Lifecycle</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            How It Works: From Click to Confirmed Appointment.
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-medium">
            A frictionless automated bridge between your website visitors and qualified business appointments.
          </p>
        </div>

        {/* Workflow Grid */}
        <div className="mt-20 relative">
          {/* Connecting Line on Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-12 right-12 h-0.5 bg-white/15 -translate-y-12 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {WORKFLOW_STEPS.map((step, idx) => {
              const Icon = stepIcons[idx] || PhoneCall;
              return (
                <div
                  key={step.step}
                  className="group rounded-2xl bg-zinc-950 border border-white/15 p-7 hover:border-white transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    {/* Top Step Badge + Icon */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-white text-black flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                        <Icon className="w-5 h-5 text-black" />
                      </div>
                      <span className="text-2xl font-black font-mono text-zinc-500 group-hover:text-white transition-colors">
                        {step.step}
                      </span>
                    </div>

                    <span className="text-xs font-bold text-white tracking-wider uppercase">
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
                    <p className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0"></span>
                      <span>{step.highlight}</span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Callout Banner */}
        <div className="mt-14 p-8 rounded-2xl bg-zinc-950 text-white border border-white/20 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-white">
              Ready to automate lead follow-up for your website?
            </h4>
            <p className="text-xs sm:text-sm text-zinc-400">
              See the complete 4-step workflow live using your business's real services.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenDemo}
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold text-black bg-white hover:bg-zinc-200 transition-all border border-white"
          >
            <span>Request Workflow Demo</span>
            <ArrowRight className="w-4 h-4 text-black" />
          </button>
        </div>
      </div>
    </section>
  );
};
