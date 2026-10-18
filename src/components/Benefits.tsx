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

export const Benefits: React.FC = () => {
  return (
    <section id="benefits" className="py-28 bg-black text-white relative border-t border-white/10">
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/20 bg-zinc-900 text-xs font-bold text-white uppercase tracking-wider">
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
            return (
              <div
                key={benefit.title}
                className="rounded-2xl bg-zinc-950 border border-white/15 p-7 hover:border-white transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-white text-black flex items-center justify-center">
                      <Icon className="w-5 h-5 text-black" />
                    </div>

                    <div className="text-right font-mono">
                      <span className="text-xl font-black text-white block">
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

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-white font-semibold">
                  <ShieldCheck className="w-4 h-4 text-white shrink-0" />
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
