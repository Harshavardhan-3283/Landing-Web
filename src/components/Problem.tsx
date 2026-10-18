import React from 'react';
import { PhoneOff, Clock, Repeat, CalendarX, EyeOff, AlertCircle } from 'lucide-react';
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
    <section id="problem" className="py-28 bg-white text-black relative border-t border-black/10">
      {/* Subtle light dot grid */}
      <div className="absolute inset-0 bg-grid-light opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-black/20 bg-zinc-100 text-xs font-bold text-black uppercase tracking-wider">
            <AlertCircle className="w-3.5 h-3.5 text-black" />
            <span>The Traditional Follow-Up Bottleneck</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black tracking-tight leading-tight">
            Every Missed Follow-Up Is a Missed Opportunity.
          </h2>

          <p className="text-base sm:text-lg text-zinc-700 font-medium">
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
                className={`relative group rounded-2xl bg-zinc-50 border border-zinc-200 p-7 hover:border-black transition-all duration-200 flex flex-col justify-between ${
                  index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  {/* Card Icon */}
                  <div className="w-12 h-12 rounded-xl bg-black text-white flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-200">
                    <IconComponent className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-bold text-black mb-2.5">
                    {item.title}
                  </h3>

                  <p className="text-sm text-zinc-600 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Impact Badge */}
                <div className="mt-6 pt-4 border-t border-zinc-200 flex items-center justify-between text-xs font-semibold">
                  <span className="text-zinc-500">Bottleneck:</span>
                  <span className="text-black bg-zinc-200 px-2.5 py-0.5 rounded border border-zinc-300">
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
