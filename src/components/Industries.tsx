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
    borderHover: string;
    badgeBg: string;
    badgeText: string;
    tagBg: string;
    tagText: string;
    tagBorder: string;
    cardHover: string;
  }
> = {
  healthcare: {
    iconBg: 'bg-teal-500/15 border border-teal-500/30',
    iconText: 'text-teal-400',
    borderHover: 'hover:border-teal-500/50',
    badgeBg: 'bg-teal-500/10 border-teal-500/30',
    badgeText: 'text-teal-300',
    tagBg: 'bg-teal-500/10',
    tagText: 'text-teal-300',
    tagBorder: 'border-teal-500/20',
    cardHover: 'hover:shadow-lg hover:shadow-teal-500/10',
  },
  'real-estate': {
    iconBg: 'bg-blue-500/15 border border-blue-500/30',
    iconText: 'text-blue-400',
    borderHover: 'hover:border-blue-500/50',
    badgeBg: 'bg-blue-500/10 border-blue-500/30',
    badgeText: 'text-blue-300',
    tagBg: 'bg-blue-500/10',
    tagText: 'text-blue-300',
    tagBorder: 'border-blue-500/20',
    cardHover: 'hover:shadow-lg hover:shadow-blue-500/10',
  },
  education: {
    iconBg: 'bg-violet-500/15 border border-violet-500/30',
    iconText: 'text-violet-400',
    borderHover: 'hover:border-violet-500/50',
    badgeBg: 'bg-violet-500/10 border-violet-500/30',
    badgeText: 'text-violet-300',
    tagBg: 'bg-violet-500/10',
    tagText: 'text-violet-300',
    tagBorder: 'border-violet-500/20',
    cardHover: 'hover:shadow-lg hover:shadow-violet-500/10',
  },
  'sales-support': {
    iconBg: 'bg-amber-500/15 border border-amber-500/30',
    iconText: 'text-amber-400',
    borderHover: 'hover:border-amber-500/50',
    badgeBg: 'bg-amber-500/10 border-amber-500/30',
    badgeText: 'text-amber-300',
    tagBg: 'bg-amber-500/10',
    tagText: 'text-amber-300',
    tagBorder: 'border-amber-500/20',
    cardHover: 'hover:shadow-lg hover:shadow-amber-500/10',
  },
  'service-businesses': {
    iconBg: 'bg-rose-500/15 border border-rose-500/30',
    iconText: 'text-rose-400',
    borderHover: 'hover:border-rose-500/50',
    badgeBg: 'bg-rose-500/10 border-rose-500/30',
    badgeText: 'text-rose-300',
    tagBg: 'bg-rose-500/10',
    tagText: 'text-rose-300',
    tagBorder: 'border-rose-500/20',
    cardHover: 'hover:shadow-lg hover:shadow-rose-500/10',
  },
  'other-lead-driven': {
    iconBg: 'bg-cyan-500/15 border border-cyan-500/30',
    iconText: 'text-cyan-400',
    borderHover: 'hover:border-cyan-500/50',
    badgeBg: 'bg-cyan-500/10 border-cyan-500/30',
    badgeText: 'text-cyan-300',
    tagBg: 'bg-cyan-500/10',
    tagText: 'text-cyan-300',
    tagBorder: 'border-cyan-500/20',
    cardHover: 'hover:shadow-lg hover:shadow-cyan-500/10',
  },
};

export const Industries: React.FC<{ onOpenDemo: () => void }> = ({ onOpenDemo }) => {
  return (
    <section id="industries" className="py-28 bg-black text-white relative border-t border-white/10">
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-xs font-bold text-blue-400 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Versatile Across Sectors</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Built for Businesses That Depend on Follow-Ups.
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-medium">
            Tailored voice dialogues and WhatsApp workflows calibrated to the exact customer journey of your industry.
          </p>
        </div>

        {/* 6 Industry Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INDUSTRIES.map((ind) => {
            const Icon = industryIcons[ind.icon as keyof typeof industryIcons] || Sparkles;
            const style = industryStyles[ind.id] || {
              iconBg: 'bg-zinc-800 border border-zinc-700',
              iconText: 'text-white',
              borderHover: 'hover:border-white/40',
              badgeBg: 'bg-zinc-800 border-zinc-700',
              badgeText: 'text-white',
              tagBg: 'bg-zinc-800',
              tagText: 'text-zinc-300',
              tagBorder: 'border-zinc-700',
              cardHover: 'hover:shadow-lg',
            };

            return (
              <div
                key={ind.id}
                className={`group rounded-2xl bg-zinc-950 border border-white/15 p-7 ${style.borderHover} ${style.cardHover} transition-all duration-200 flex flex-col justify-between`}
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-xl ${style.iconBg} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-200`}
                  >
                    <Icon className={`w-6 h-6 ${style.iconText}`} />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">
                    {ind.title}
                  </h3>

                  <div className="mb-4">
                    <span
                      className={`text-[11px] font-mono px-2.5 py-0.5 rounded border ${style.badgeBg} ${style.badgeText} font-semibold inline-block`}
                    >
                      Solves: {ind.problemSolved}
                    </span>
                  </div>

                  <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                    {ind.workflowDescription}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {ind.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-[10px] font-mono px-2.5 py-0.5 rounded ${style.tagBg} ${style.tagText} font-medium border ${style.tagBorder}`}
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
