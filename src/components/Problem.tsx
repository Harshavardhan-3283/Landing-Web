import React from 'react';
import { PhoneOff, Clock, Repeat, CalendarX, EyeOff, AlertTriangle } from 'lucide-react';
import { PROBLEM_CARDS } from '../data/siteContent';

const iconMap = {
  PhoneOff: PhoneOff,
  ClockAlert: Clock,
  Repeat: Repeat,
  CalendarX: CalendarX,
  EyeOff: EyeOff,
};

export const Problem: React.FC = () => {
  return (
    <section id="problem" className="py-24 bg-[#080b13] relative border-t border-white/5">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-rose-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-rose-500/25 bg-rose-500/10 text-xs font-semibold text-rose-300">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
            <span>The Traditional Follow-Up Bottleneck</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Every Missed Follow-Up Is a{' '}
            <span className="bg-gradient-to-r from-rose-400 via-amber-300 to-orange-400 bg-clip-text text-transparent">
              Missed Opportunity.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300">
            When customer acquisition costs are rising, manual sales workflows fail to connect with prospects when their buying interest is highest.
          </p>
        </div>

        {/* 5 Problem Cards Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROBLEM_CARDS.map((item, index) => {
            const IconComponent = iconMap[item.icon as keyof typeof iconMap] || PhoneOff;
            return (
              <div
                key={item.id}
                className={`relative group rounded-2xl bg-[#0c111e] border border-white/10 p-6 hover:border-rose-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-rose-500/5 flex flex-col justify-between ${
                  index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  {/* Card Icon */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500/15 to-amber-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mb-5 group-hover:scale-105 transition-transform duration-200">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2.5 group-hover:text-rose-200 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Impact Badge */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-400">Bottleneck:</span>
                  <span className="text-rose-400 font-semibold bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                    {item.impact}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
