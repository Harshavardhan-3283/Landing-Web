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
    borderActive: string;
    borderHover: string;
    badgeBg: string;
    badgeText: string;
    tagBg: string;
    tagText: string;
    tagBorder: string;
    accentBar: string;
    glowShadow: string;
    arrowHover: string;
  }
> = {
  healthcare: {
    iconBg: 'bg-teal-500/15 border border-teal-500/30',
    iconText: 'text-teal-400',
    borderActive: 'border-teal-400/80',
    borderHover: 'hover:border-teal-500/50',
    badgeBg: 'bg-teal-500/10 border-teal-500/30',
    badgeText: 'text-teal-300',
    tagBg: 'bg-teal-500/10',
    tagText: 'text-teal-300',
    tagBorder: 'border-teal-500/20',
    accentBar: 'bg-teal-400',
    glowShadow: 'shadow-teal-500/15',
    arrowHover: 'group-hover:bg-teal-400 group-hover:text-black group-hover:border-teal-400',
  },
  'real-estate': {
    iconBg: 'bg-blue-500/15 border border-blue-500/30',
    iconText: 'text-blue-400',
    borderActive: 'border-blue-400/80',
    borderHover: 'hover:border-blue-500/50',
    badgeBg: 'bg-blue-500/10 border-blue-500/30',
    badgeText: 'text-blue-300',
    tagBg: 'bg-blue-500/10',
    tagText: 'text-blue-300',
    tagBorder: 'border-blue-500/20',
    accentBar: 'bg-blue-400',
    glowShadow: 'shadow-blue-500/15',
    arrowHover: 'group-hover:bg-blue-400 group-hover:text-black group-hover:border-blue-400',
  },
  education: {
    iconBg: 'bg-violet-500/15 border border-violet-500/30',
    iconText: 'text-violet-400',
    borderActive: 'border-violet-400/80',
    borderHover: 'hover:border-violet-500/50',
    badgeBg: 'bg-violet-500/10 border-violet-500/30',
    badgeText: 'text-violet-300',
    tagBg: 'bg-violet-500/10',
    tagText: 'text-violet-300',
    tagBorder: 'border-violet-500/20',
    accentBar: 'bg-violet-400',
    glowShadow: 'shadow-violet-500/15',
    arrowHover: 'group-hover:bg-violet-400 group-hover:text-black group-hover:border-violet-400',
  },
  'sales-support': {
    iconBg: 'bg-amber-500/15 border border-amber-500/30',
    iconText: 'text-amber-400',
    borderActive: 'border-amber-400/80',
    borderHover: 'hover:border-amber-500/50',
    badgeBg: 'bg-amber-500/10 border-amber-500/30',
    badgeText: 'text-amber-300',
    tagBg: 'bg-amber-500/10',
    tagText: 'text-amber-300',
    tagBorder: 'border-amber-500/20',
    accentBar: 'bg-amber-400',
    glowShadow: 'shadow-amber-500/15',
    arrowHover: 'group-hover:bg-amber-400 group-hover:text-black group-hover:border-amber-400',
  },
  'service-businesses': {
    iconBg: 'bg-rose-500/15 border border-rose-500/30',
    iconText: 'text-rose-400',
    borderActive: 'border-rose-400/80',
    borderHover: 'hover:border-rose-500/50',
    badgeBg: 'bg-rose-500/10 border-rose-500/30',
    badgeText: 'text-rose-300',
    tagBg: 'bg-rose-500/10',
    tagText: 'text-rose-300',
    tagBorder: 'border-rose-500/20',
    accentBar: 'bg-rose-400',
    glowShadow: 'shadow-rose-500/15',
    arrowHover: 'group-hover:bg-rose-400 group-hover:text-black group-hover:border-rose-400',
  },
  'other-lead-driven': {
    iconBg: 'bg-cyan-500/15 border border-cyan-500/30',
    iconText: 'text-cyan-400',
    borderActive: 'border-cyan-400/80',
    borderHover: 'hover:border-cyan-500/50',
    badgeBg: 'bg-cyan-500/10 border-cyan-500/30',
    badgeText: 'text-cyan-300',
    tagBg: 'bg-cyan-500/10',
    tagText: 'text-cyan-300',
    tagBorder: 'border-cyan-500/20',
    accentBar: 'bg-cyan-400',
    glowShadow: 'shadow-cyan-500/15',
    arrowHover: 'group-hover:bg-cyan-400 group-hover:text-black group-hover:border-cyan-400',
  },
};

export const Industries: React.FC<{ onOpenDemo: () => void }> = ({ onOpenDemo }) => {
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);

  return (
    <section id="industries" className="py-24 sm:py-28 bg-black text-white relative border-t border-white/10">
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Built for Businesses That Depend on Follow-Ups.
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-medium">
            Tailored voice dialogues and WhatsApp workflows calibrated to the exact customer journey of your industry.
          </p>
        </div>

        {/* 6 Industry Bars (Stacked Line by Line) */}
        <div
          className="mt-14 space-y-3.5 max-w-5xl mx-auto"
          onMouseLeave={() => setHoveredId(null)}
        >
          {INDUSTRIES.map((ind, index) => {
            const Icon = industryIcons[ind.icon as keyof typeof industryIcons] || Sparkles;
            const style = industryStyles[ind.id] || {
              iconBg: 'bg-zinc-800 border border-zinc-700',
              iconText: 'text-white',
              borderActive: 'border-white/50',
              borderHover: 'hover:border-white/40',
              tagBg: 'bg-zinc-800',
              tagText: 'text-zinc-300',
              tagBorder: 'border-zinc-700',
              accentBar: 'bg-white',
              glowShadow: 'shadow-white/10',
              arrowHover: 'group-hover:bg-white group-hover:text-black group-hover:border-white',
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
                className={`group relative rounded-2xl border transition-all duration-300 ease-out cursor-pointer overflow-hidden ${
                  isHovered
                    ? `bg-zinc-900 ${style.borderActive} scale-[1.02] sm:scale-[1.025] shadow-2xl ${style.glowShadow} z-20 py-6 sm:py-7 px-5 sm:px-8`
                    : isAnyHovered
                    ? 'bg-zinc-950/70 border-white/10 opacity-70 py-4.5 sm:py-5 px-5 sm:px-7 z-10'
                    : 'bg-zinc-950 border-white/15 hover:border-white/30 py-4.5 sm:py-5 px-5 sm:px-7 z-10'
                }`}
              >
                {/* Colored Left Accent Bar on Hover */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1.5 ${style.accentBar} transition-all duration-300 ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {/* Left: Index Number */}
                <div className="absolute left-5 sm:left-7 top-1/2 -translate-y-1/2 hidden md:flex items-center font-mono text-xs sm:text-sm font-bold text-zinc-500 group-hover:text-white transition-colors">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>

                {/* Center Content: Heading in middle, Below Description on hover */}
                <div className="w-full text-center px-2 md:px-20 lg:px-44">
                  {/* Heading with Icon in Middle */}
                  <div className="flex items-center justify-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-lg ${style.iconBg} flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isHovered ? 'scale-110 shadow-md' : 'scale-100'
                      }`}
                    >
                      <Icon className={`w-4.5 h-4.5 ${style.iconText}`} />
                    </div>

                    <h3
                      className={`text-base sm:text-xl font-bold transition-all duration-300 ${
                        isHovered ? 'text-white font-black scale-[1.02]' : 'text-zinc-200'
                      }`}
                    >
                      {ind.title}
                    </h3>
                  </div>

                  {/* Below Description: Expands smoothly on hover */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-out ${
                      isHovered
                        ? 'max-h-36 opacity-100 mt-2.5 sm:mt-3'
                        : 'max-h-0 opacity-0 mt-0 pointer-events-none'
                    }`}
                  >
                    <p className="text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed max-w-2xl mx-auto">
                      {ind.workflowDescription}
                    </p>
                  </div>
                </div>

                {/* Right: Side Labels (Tags) + Arrow Action (Visible on Hover) */}
                <div
                  className={`hidden md:flex items-center gap-2 shrink-0 absolute right-5 sm:right-7 top-1/2 -translate-y-1/2 transition-all duration-300 ${
                    isHovered
                      ? 'opacity-100 translate-x-0 pointer-events-auto'
                      : 'opacity-0 translate-x-3 pointer-events-none'
                  }`}
                >
                  {ind.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-[10px] font-mono px-2.5 py-1 rounded-md ${style.tagBg} ${style.tagText} font-medium border ${style.tagBorder} whitespace-nowrap shadow-xs`}
                    >
                      {tag}
                    </span>
                  ))}

                  <div
                    className={`w-7 h-7 rounded-full border border-white/15 flex items-center justify-center text-zinc-400 ${style.arrowHover} transition-all duration-200 shrink-0 ml-1`}
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Mobile: Side labels appear below description when hovered */}
                <div
                  className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
                    isHovered
                      ? 'max-h-24 opacity-100 mt-3 pt-2.5 border-t border-white/10'
                      : 'max-h-0 opacity-0 mt-0 pointer-events-none'
                  }`}
                >
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {ind.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-[10px] font-mono px-2 py-0.5 rounded ${style.tagBg} ${style.tagText} font-medium border ${style.tagBorder}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Non-restriction disclaimer */}
        <div className="mt-12 text-center max-w-2xl mx-auto p-4 rounded-xl bg-zinc-900/80 border border-white/15 text-xs text-zinc-400">
          <p>
            <strong className="text-white">Custom Lead Intake Integration:</strong> DevDoes is not restricted to these six industries. Any business that receives website inquiries, booking forms, or ads leads can configure a custom conversational voice and WhatsApp workflow.
          </p>
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={onOpenDemo}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold text-black bg-white hover:bg-zinc-200 transition-all border border-white shadow-md hover:shadow-blue-500/20"
          >
            <span>Discuss Your Industry Workflow</span>
            <ArrowRight className="w-4 h-4 text-black" />
          </button>
        </div>
      </div>
    </section>
  );
};
