import React from 'react';
import {
  Zap,
  Clock,
  CalendarCheck,
  Eye,
  BarChart2,
  Users,
  Sparkles,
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
    <section id="benefits" className="py-24 bg-[#080c16] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-xs font-semibold text-blue-300">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Operational Advantages</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Spend Less Time Chasing Leads.{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-violet-400 bg-clip-text text-transparent">
              More Time Growing Your Business.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300">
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
                className="rounded-2xl bg-[#0c101d] border border-white/10 p-7 hover:border-blue-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="text-right">
                      <span className="text-lg font-bold font-mono text-white block">
                        {benefit.stat}
                      </span>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">
                        {benefit.statLabel}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2.5">
                    {benefit.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-blue-400 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400 shrink-0" />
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
