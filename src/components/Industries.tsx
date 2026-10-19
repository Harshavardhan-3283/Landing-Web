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
    <section id="industries" className="py-24 sm:py-28 bg-white text-black relative border-t border-black/10">
      <div className="absolute inset-0 bg-grid-light opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black tracking-tight leading-tight">
            Built for Businesses That Depend on Follow-Ups.
          </h2>

          <p className="text-base sm:text-lg text-zinc-600 font-medium">
            Tailored voice dialogues and WhatsApp workflows calibrated to the exact customer journey of your industry.
          </p>
        </div>

        {/* 6 Industry Bars (Stacked Line by Line) */}
        <div
          className="mt-14 space-y-4 max-w-5xl mx-auto"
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
                className={`group relative rounded-2xl bg-zinc-950 border transition-all duration-300 ease-out cursor-pointer overflow-hidden p-5 sm:px-7 sm:py-5 ${
                  isHovered
                    ? 'border-white/30 scale-[1.015] sm:scale-[1.02] shadow-2xl shadow-black/50 z-20'
                    : isAnyHovered
                    ? 'border-white/10 opacity-75 z-10'
                    : 'border-white/15 hover:border-white/25 z-10'
                }`}
              >
                <div className="flex items-start sm:items-center justify-between gap-4">
                  {/* Left Block: Index Number + Icon + Heading + Description Below */}
                  <div className="flex items-start gap-3.5 sm:gap-4.5 flex-1 min-w-0">
                    {/* Index Number */}
                    <span className="font-mono text-xs sm:text-sm font-bold text-zinc-500 group-hover:text-white transition-colors w-6 shrink-0 pt-1.5">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    {/* Main Content: Heading on top, Description below */}
                    <div className="flex-1 min-w-0">
                      {/* Row 1: Icon + Heading */}
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl ${style.iconBg} flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}
                        >
                          <Icon className={`w-4.5 h-4.5 ${style.iconText}`} />
                        </div>

                        <h3 className="text-base sm:text-xl font-bold text-white tracking-tight truncate">
                          {ind.title}
                        </h3>
                      </div>

                      {/* Row 2: Below Description (Expands smoothly on hover) */}
                      <div
                        className={`overflow-hidden transition-all duration-300 ease-out ${
                          isHovered
                            ? 'max-h-28 opacity-100 mt-2 sm:mt-2.5'
                            : 'max-h-0 opacity-0 mt-0 pointer-events-none'
                        }`}
                      >
                        <p className="text-xs sm:text-sm text-zinc-400 group-hover:text-zinc-200 font-normal leading-relaxed max-w-2xl sm:pl-12 transition-colors">
                          {ind.workflowDescription}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Block: Tags raised at the same height with original border radius */}
                  <div className="flex items-center gap-2 shrink-0 self-center">
                    {/* Desktop (lg and up): 3 Tags */}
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
                    {/* Tablet (sm to md): 2 Tags */}
                    <div className="hidden sm:flex lg:hidden items-center gap-2">
                      {ind.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono font-medium px-3.5 py-1.5 rounded-xl bg-zinc-900 text-zinc-200 border border-white/15 shadow-sm whitespace-nowrap group-hover:border-white/35 group-hover:text-white transition-all"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {/* Mobile (< sm): 1 Tag */}
                    <div className="flex sm:hidden items-center gap-1">
                      <span className="text-[10px] font-mono font-medium px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-200 border border-white/15 shadow-sm whitespace-nowrap">
                        {ind.tags[0]}
                      </span>
                    </div>

                    {/* Arrow Action Circle */}
                    <div className="w-8 h-8 rounded-full bg-zinc-900 border border-white/20 flex items-center justify-center text-zinc-300 group-hover:text-white group-hover:border-white/50 group-hover:bg-zinc-800 group-hover:translate-x-0.5 transition-all shrink-0 ml-1 shadow-sm">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Non-restriction disclaimer */}
        <div className="mt-12 text-center max-w-2xl mx-auto p-4 rounded-xl bg-zinc-100 border border-zinc-200 text-xs text-zinc-600">
          <p>
            <strong className="text-black">Custom Lead Intake Integration:</strong> DevDoes is not restricted to these six industries. Any business that receives website inquiries, booking forms, or ads leads can configure a custom conversational voice and WhatsApp workflow.
          </p>
        </div>

        <div className="mt-8 text-center">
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
