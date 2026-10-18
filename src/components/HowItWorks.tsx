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
    <section id="how-it-works" className="py-24 bg-[#080c16] relative border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-indigo-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-xs font-semibold text-indigo-300">
            <span>Automated 4-Step Lifecycle</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            How It Works:{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-violet-400 bg-clip-text text-transparent">
              From Click to Confirmed Appointment.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300">
            A frictionless automated bridge between your website visitors and qualified business appointments.
          </p>
        </div>

        {/* Desktop Horizontal Workflow & Mobile Vertical Timeline */}
        <div className="mt-20 relative">
          {/* Desktop Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-12 right-12 h-0.5 bg-gradient-to-r from-blue-500/30 via-indigo-500/50 to-purple-500/30 -translate-y-12 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {WORKFLOW_STEPS.map((step, idx) => {
              const Icon = stepIcons[idx] || PhoneCall;
              return (
                <div
                  key={step.step}
                  className="group rounded-2xl bg-[#0c111e] border border-white/10 p-6 hover:border-indigo-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 flex flex-col justify-between"
                >
                  <div>
                    {/* Top Step Badge + Icon */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600/20 to-blue-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform duration-200">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-2xl font-black font-mono text-slate-400 group-hover:text-indigo-400/60 transition-colors">
                        {step.step}
                      </span>
                    </div>

                    <span className="text-xs font-semibold text-indigo-400 tracking-wider uppercase">
                      {step.tagline}
                    </span>

                    <h3 className="text-lg font-bold text-white mt-1 mb-3 group-hover:text-indigo-200 transition-colors">
                      {step.title}
                    </h3>

                    <p className="text-sm text-slate-400 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Highlight pill */}
                  <div className="mt-6 pt-4 border-t border-white/5">
                    <p className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0"></span>
                      <span>{step.highlight}</span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Callout Banner */}
        <div className="mt-14 p-6 rounded-2xl bg-gradient-to-r from-blue-950/40 via-indigo-950/40 to-slate-900 border border-indigo-500/30 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-base font-bold text-white">
              Ready to automate lead follow-up for your website?
            </h4>
            <p className="text-xs sm:text-sm text-slate-300">
              See the complete 4-step workflow live using your business's real services.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenDemo}
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/20 transition-all border border-indigo-400/30"
          >
            <span>Request Workflow Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
