import React from 'react';
import {
  HeartPulse,
  Building2,
  GraduationCap,
  Headphones,
  Wrench,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { INDUSTRIES } from '../data/siteContent';

const industryIcons = {
  HeartPulse: HeartPulse,
  Building2: Building2,
  GraduationCap: GraduationCap,
  Headphones: Headphones,
  Wrench: Wrench,
  Sparkles: Sparkles,
};

const industryStyles: Record<
  string,
  {
    iconBg: string;
    iconText: string;
  }
> = {
  healthcare: {
    iconBg: 'bg-teal-500/10 border border-teal-500/20',
    iconText: 'text-teal-400',
  },
  'real-estate': {
    iconBg: 'bg-blue-500/10 border border-blue-500/20',
    iconText: 'text-blue-400',
  },
  education: {
    iconBg: 'bg-violet-500/10 border border-violet-500/20',
    iconText: 'text-violet-400',
  },
  'sales-support': {
    iconBg: 'bg-amber-500/10 border border-amber-500/20',
    iconText: 'text-amber-400',
  },
  'service-businesses': {
    iconBg: 'bg-rose-500/10 border border-rose-500/20',
    iconText: 'text-rose-400',
  },
  'other-lead-driven': {
    iconBg: 'bg-cyan-500/10 border border-cyan-500/20',
    iconText: 'text-cyan-400',
  },
};

export const Industries: React.FC<{ onOpenDemo: () => void }> = ({ onOpenDemo }) => {
  return (
    <section id="industries" className="py-20 sm:py-24 bg-white text-black relative border-t border-black/10">
      <div className="absolute inset-0 bg-grid-light opacity-60 pointer-events-none" />

      <div className="relative z-10 w-full">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-mono font-bold tracking-widest uppercase text-zinc-500 bg-zinc-100 px-3.5 py-1 rounded-full border border-zinc-200">
            Industries We Serve
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black text-black tracking-tight leading-tight">
            Built for Businesses That Depend on Follow-Ups.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-600 max-w-2xl mx-auto">
            Configured AI voice workflows and instant WhatsApp automations tailored for high-conversion industry funnels.
          </p>
        </div>

        {/* Full-Screen Left-to-Right Bands */}
        <div className="mt-12 sm:mt-14 w-full px-3 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 space-y-3.5 sm:space-y-4">
          {INDUSTRIES.map((ind, index) => {
            const Icon = industryIcons[ind.icon as keyof typeof industryIcons] || Sparkles;
            const style = industryStyles[ind.id] || {
              iconBg: 'bg-zinc-100 border border-zinc-200',
              iconText: 'text-black',
            };

            return (
              <div
                key={ind.id}
                onClick={onOpenDemo}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenDemo();
                  }
                }}
                className="group relative w-full rounded-2xl bg-zinc-950 border border-white/15 hover:border-white/35 hover:scale-[1.004] transition-all duration-300 cursor-pointer overflow-hidden p-5 sm:px-7 sm:py-5 lg:py-6 shadow-xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 xl:gap-8 items-center">
                  {/* Col 1: Index + Icon + Heading + Problem (lg:col-span-4 xl:col-span-4) */}
                  <div className="lg:col-span-4 xl:col-span-4 flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <span className="font-mono text-xs sm:text-sm font-bold text-zinc-500 group-hover:text-white transition-colors w-6 shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div
                      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl ${style.iconBg} flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 shadow-md`}
                    >
                      <Icon className={`w-5 h-5 ${style.iconText}`} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg xl:text-xl font-bold text-white tracking-tight truncate">
                        {ind.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-zinc-400 font-medium truncate mt-0.5">
                        {ind.problemSolved}
                      </p>
                    </div>
                  </div>

                  {/* Col 2: Matter (Description) (lg:col-span-5 xl:col-span-5) */}
                  <div className="lg:col-span-5 xl:col-span-5 min-w-0">
                    <p className="text-xs sm:text-sm xl:text-base text-zinc-300 group-hover:text-zinc-100 font-normal leading-relaxed transition-colors">
                      {ind.workflowDescription}
                    </p>
                  </div>

                  {/* Col 3: Tags + Arrow (lg:col-span-3 xl:col-span-3) */}
                  <div className="lg:col-span-3 xl:col-span-3 flex items-center justify-between lg:justify-end gap-2.5 shrink-0">
                    {/* Desktop & Tablet: Tags */}
                    <div className="hidden sm:flex items-center gap-1.5 xl:gap-2 flex-wrap lg:flex-nowrap">
                      {ind.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] xl:text-[11px] font-mono font-medium px-2.5 xl:px-3 py-1 rounded-lg bg-zinc-900 text-zinc-200 border border-white/15 shadow-sm whitespace-nowrap group-hover:border-white/35 group-hover:text-white transition-all"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {/* Mobile (< sm): 1 Tag */}
                    <div className="flex sm:hidden items-center">
                      <span className="text-[10px] font-mono font-medium px-2.5 py-0.5 rounded-lg bg-zinc-900 text-zinc-200 border border-white/15 shadow-sm whitespace-nowrap">
                        {ind.tags[0]}
                      </span>
                    </div>

                    {/* Arrow Action Circle */}
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-zinc-900 border border-white/20 flex items-center justify-center text-zinc-300 group-hover:text-white group-hover:border-white/50 group-hover:bg-zinc-800 group-hover:translate-x-1 transition-all shrink-0 ml-1 shadow-sm">
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={onOpenDemo}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold text-white bg-black hover:bg-zinc-800 transition-all border border-black shadow-md hover:shadow-blue-500/20"
          >
            <span>Discuss Your Industry Workflow</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </section>
  );
};
