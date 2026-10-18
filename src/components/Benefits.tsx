import React from 'react';
import {
  Zap,
  Clock,
  CalendarCheck,
  Eye,
  BarChart2,
  Users,
  ShieldCheck,
} from 'lucide-react';
import { BENEFITS } from '../data/siteContent';

const benefitIcons = [
  Zap,
  Clock,
  CalendarCheck,
  Eye,
  BarChart2,
  Users,
];

const benefitStyles = [
  {
    iconBg: 'bg-amber-500/15 border border-amber-500/30',
    iconText: 'text-amber-400',
    statText: 'text-amber-400',
    borderHover: 'hover:border-amber-500/60',
    glow: 'hover:shadow-amber-500/10',
  },
  {
    iconBg: 'bg-emerald-500/15 border border-emerald-500/30',
    iconText: 'text-emerald-400',
    statText: 'text-emerald-400',
    borderHover: 'hover:border-emerald-500/60',
    glow: 'hover:shadow-emerald-500/10',
  },
  {
    iconBg: 'bg-violet-500/15 border border-violet-500/30',
    iconText: 'text-violet-400',
    statText: 'text-violet-400',
    borderHover: 'hover:border-violet-500/60',
    glow: 'hover:shadow-violet-500/10',
  },
  {
    iconBg: 'bg-cyan-500/15 border border-cyan-500/30',
    iconText: 'text-cyan-400',
    statText: 'text-cyan-400',
    borderHover: 'hover:border-cyan-500/60',
    glow: 'hover:shadow-cyan-500/10',
  },
  {
    iconBg: 'bg-blue-500/15 border border-blue-500/30',
    iconText: 'text-blue-400',
    statText: 'text-blue-400',
    borderHover: 'hover:border-blue-500/60',
    glow: 'hover:shadow-blue-500/10',
  },
  {
    iconBg: 'bg-fuchsia-500/15 border border-fuchsia-500/30',
    iconText: 'text-fuchsia-400',
    statText: 'text-fuchsia-400',
    borderHover: 'hover:border-fuchsia-500/60',
    glow: 'hover:shadow-fuchsia-500/10',
  },
];

export const Benefits: React.FC = () => {
  return (
    <section id="benefits" className="py-28 bg-black text-white relative border-t border-white/10">
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-xs font-bold text-emerald-400 uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
            <span>Operational Advantages</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Spend Less Time Chasing Leads. More Time Growing Your Business.
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-medium">
            Practical operational efficiency improvements designed to eliminate manual bottlenecks without relying on exaggerated promises.
          </p>
        </div>

        {/* 6 Benefit Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BENEFITS.map((benefit, idx) => {
            const Icon = benefitIcons[idx] || ShieldCheck;
            const style = benefitStyles[idx] || benefitStyles[0];

            return (
              <div
                key={benefit.title}
                className={`group rounded-2xl bg-zinc-950 border border-white/15 p-7 ${style.borderHover} hover:shadow-xl ${style.glow} transition-all duration-200 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-12 h-12 rounded-xl ${style.iconBg} flex items-center justify-center group-hover:scale-105 transition-transform duration-200`}>
                      <Icon className={`w-6 h-6 ${style.iconText}`} />
                    </div>

                    <div className="text-right font-mono">
                      <span className={`text-xl font-black ${style.statText} block`}>
                        {benefit.stat}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">
                        {benefit.statLabel}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2.5">
                    {benefit.title}
                  </h3>

                  <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                    {benefit.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-emerald-400 font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Standardized Operational Workflow</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
