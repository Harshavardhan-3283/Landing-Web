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
    iconText: 'text-teal-600',
    borderHover: 'hover:border-teal-500/60',
    badgeBg: 'bg-teal-50 border-teal-200',
    badgeText: 'text-teal-700',
    tagBg: 'bg-teal-50',
    tagText: 'text-teal-700',
    tagBorder: 'border-teal-200',
    cardHover: 'hover:shadow-lg hover:shadow-teal-500/5',
  },
  'real-estate': {
    iconBg: 'bg-blue-500/15 border border-blue-500/30',
    iconText: 'text-blue-600',
    borderHover: 'hover:border-blue-500/60',
    badgeBg: 'bg-blue-50 border-blue-200',
    badgeText: 'text-blue-700',
    tagBg: 'bg-blue-50',
    tagText: 'text-blue-700',
    tagBorder: 'border-blue-200',
    cardHover: 'hover:shadow-lg hover:shadow-blue-500/5',
  },
  education: {
    iconBg: 'bg-violet-500/15 border border-violet-500/30',
    iconText: 'text-violet-600',
    borderHover: 'hover:border-violet-500/60',
    badgeBg: 'bg-violet-50 border-violet-200',
    badgeText: 'text-violet-700',
    tagBg: 'bg-violet-50',
    tagText: 'text-violet-700',
    tagBorder: 'border-violet-200',
    cardHover: 'hover:shadow-lg hover:shadow-violet-500/5',
  },
  'sales-support': {
    iconBg: 'bg-amber-500/15 border border-amber-500/30',
    iconText: 'text-amber-600',
    borderHover: 'hover:border-amber-500/60',
    badgeBg: 'bg-amber-50 border-amber-200',
    badgeText: 'text-amber-700',
    tagBg: 'bg-amber-50',
    tagText: 'text-amber-700',
    tagBorder: 'border-amber-200',
    cardHover: 'hover:shadow-lg hover:shadow-amber-500/5',
  },
  'service-businesses': {
    iconBg: 'bg-rose-500/15 border border-rose-500/30',
    iconText: 'text-rose-600',
    borderHover: 'hover:border-rose-500/60',
    badgeBg: 'bg-rose-50 border-rose-200',
    badgeText: 'text-rose-700',
    tagBg: 'bg-rose-50',
    tagText: 'text-rose-700',
    tagBorder: 'border-rose-200',
    cardHover: 'hover:shadow-lg hover:shadow-rose-500/5',
  },
  'other-lead-driven': {
    iconBg: 'bg-cyan-500/15 border border-cyan-500/30',
    iconText: 'text-cyan-600',
    borderHover: 'hover:border-cyan-500/60',
    badgeBg: 'bg-cyan-50 border-cyan-200',
    badgeText: 'text-cyan-700',
    tagBg: 'bg-cyan-50',
    tagText: 'text-cyan-700',
    tagBorder: 'border-cyan-200',
    cardHover: 'hover:shadow-lg hover:shadow-cyan-500/5',
  },
};

export const Industries: React.FC<{ onOpenDemo: () => void }> = ({ onOpenDemo }) => {
  return (
    <section id="industries" className="py-28 bg-white text-black relative border-t border-black/10">
      <div className="absolute inset-0 bg-grid-light opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-blue-500/20 bg-blue-50 text-xs font-bold text-blue-700 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Versatile Across Sectors</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black tracking-tight leading-tight">
            Built for Businesses That Depend on Follow-Ups.
          </h2>

          <p className="text-base sm:text-lg text-zinc-700 font-medium">
            Tailored voice dialogues and WhatsApp workflows calibrated to the exact customer journey of your industry.
          </p>
        </div>

        {/* 6 Industry Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INDUSTRIES.map((ind) => {
            const Icon = industryIcons[ind.icon as keyof typeof industryIcons] || Sparkles;
            const style = industryStyles[ind.id] || {
              iconBg: 'bg-zinc-100 border border-zinc-300',
              iconText: 'text-black',
              borderHover: 'hover:border-black',
              badgeBg: 'bg-zinc-100 border-zinc-300',
              badgeText: 'text-black',
              tagBg: 'bg-zinc-100',
              tagText: 'text-zinc-700',
              tagBorder: 'border-zinc-300',
              cardHover: 'hover:shadow-lg',
            };

            return (
              <div
                key={ind.id}
                className={`group rounded-2xl bg-zinc-50 border border-zinc-200 p-7 ${style.borderHover} ${style.cardHover} transition-all duration-200 flex flex-col justify-between`}
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-xl ${style.iconBg} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-200`}
                  >
                    <Icon className={`w-6 h-6 ${style.iconText}`} />
                  </div>

                  <h3 className="text-xl font-bold text-black mb-2">
                    {ind.title}
                  </h3>

                  <div className="mb-4">
                    <span
                      className={`text-[11px] font-mono px-2.5 py-0.5 rounded border ${style.badgeBg} ${style.badgeText} font-semibold inline-block`}
                    >
                      Solves: {ind.problemSolved}
                    </span>
                  </div>

                  <p className="text-sm text-zinc-600 leading-relaxed font-normal">
                    {ind.workflowDescription}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-zinc-200 space-y-3">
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
        <div className="mt-12 text-center max-w-2xl mx-auto p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-600">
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
