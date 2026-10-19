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
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);

  return (
    <section id="industries" className="py-20 sm:py-24 bg-white text-black relative border-t border-black/10 overflow-hidden">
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

        {/* End-to-End Left-to-Right Bands (Full Page Width) */}
        <div
          className="mt-12 sm:mt-14 w-full space-y-4 px-0"
          onMouseLeave={() => setHoveredId(null)}
        >
          {INDUSTRIES.map((ind, index) => {
            const Icon = industryIcons[ind.icon as keyof typeof industryIcons] || Sparkles;
            const style = industryStyles[ind.id] || {
              iconBg: 'bg-zinc-100 border border-zinc-200',
              iconText: 'text-black',
            };

            const isHovered = hoveredId === ind.id;
            const isAnyHovered = hoveredId !== null;

            return (
              <div
                key={ind.id}
                onMouseEnter={() => setHoveredId(ind.id)}
                onClick={onOpenDemo}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenDemo();
                  }
                }}
                className={`group relative w-full min-h-[100px] sm:min-h-[105px] transition-all duration-300 ease-out cursor-pointer overflow-hidden ${
                  isHovered
                    ? 'scale-[1.003] shadow-2xl z-20'
                    : isAnyHovered
                    ? 'opacity-85 z-10'
                    : 'z-10'
                }`}
              >
                {/* SVG Scooped Cutout Silhouette across full page width end-to-end with black border */}
                <svg
                  className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none transition-all duration-300"
                  preserveAspectRatio="none"
                  viewBox="0 0 1000 100"
                  fill="none"
                >
                  <path
                    d="M 0 6 H 460 C 476 6, 486 20, 496 34 C 506 46, 518 52, 534 52 H 915 C 928 52, 936 46, 944 34 C 952 20, 960 6, 974 6 H 1000 V 96 C 1000 98, 998 100, 996 100 H 4 C 2 100, 0 98, 0 96 Z"
                    fill={isHovered ? '#18181b' : '#09090b'}
                    stroke="#000000"
                    strokeWidth="2"
                    className="transition-colors duration-300"
                  />
                </svg>

                {/* Mobile Fallback Container (< sm) */}
                <div className="sm:hidden absolute inset-0 bg-zinc-950 border-y-2 border-black" />

                {/* Content Layer Spanning Left to Right */}
                <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-16 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {/* Left Block (High Tab): Index + Icon + Heading + Matter */}
                  <div className="flex-1 min-w-0 sm:max-w-[48%] xl:max-w-[46%] pr-2">
                    {/* Row 1: Index Number + Icon + Heading */}
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs sm:text-sm font-bold text-zinc-500 group-hover:text-white transition-colors w-6 shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <div
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${style.iconBg} flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 shadow-md`}
                      >
                        <Icon className={`w-4.5 h-4.5 ${style.iconText}`} />
                      </div>

                      <h3 className="text-base sm:text-lg xl:text-xl font-bold text-white tracking-tight truncate">
                        {ind.title}
                      </h3>
                    </div>

                    {/* Row 2: Matter (Workflow Description) */}
                    <div className="mt-2 sm:pl-9">
                      <p className="text-xs sm:text-[13px] text-zinc-300 group-hover:text-zinc-100 font-normal leading-relaxed line-clamp-2 transition-colors">
                        {ind.workflowDescription}
                      </p>
                    </div>
                  </div>

                  {/* Right Block (Lower Shelf): Tags + Action Circle */}
                  <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0 sm:pt-4 lg:pt-5">
                    {/* Tags nestled on the shelf */}
                    <div className="hidden lg:flex items-center gap-2">
                      {ind.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono font-medium px-3.5 py-1.5 rounded-xl bg-zinc-900 text-zinc-200 border border-white/15 shadow-sm whitespace-nowrap group-hover:border-white/35 group-hover:text-white transition-all"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {/* Tablet: 2 Tags */}
                    <div className="hidden sm:flex lg:hidden items-center gap-1.5">
                      {ind.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono font-medium px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-200 border border-white/15 shadow-sm whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {/* Mobile: 1 Tag */}
                    <div className="flex sm:hidden items-center gap-1">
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
