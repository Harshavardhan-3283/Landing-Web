import React from 'react';
import {
  BotMessageSquare,
  MessageCircle,
  CalendarCheck2,
  FileAudio,
  BarChart3,
  Layers,
  Check,
  Sparkles,
} from 'lucide-react';
import { KEY_FEATURES } from '../data/siteContent';

const featureMeta = [
  {
    icon: BotMessageSquare,
    color: 'bg-blue-500/15 text-blue-600 border-blue-500/30',
    checkColor: 'text-blue-600',
    hoverBorder: 'hover:border-blue-400',
  },
  {
    icon: MessageCircle,
    color: 'bg-emerald-600/15 text-emerald-700 border-emerald-600/30',
    checkColor: 'text-emerald-600',
    hoverBorder: 'hover:border-emerald-500',
  },
  {
    icon: CalendarCheck2,
    color: 'bg-violet-500/15 text-violet-600 border-violet-500/30',
    checkColor: 'text-violet-600',
    hoverBorder: 'hover:border-violet-400',
  },
  {
    icon: FileAudio,
    color: 'bg-amber-500/15 text-amber-600 border-amber-500/30',
    checkColor: 'text-amber-600',
    hoverBorder: 'hover:border-amber-400',
  },
  {
    icon: BarChart3,
    color: 'bg-cyan-500/15 text-cyan-700 border-cyan-500/30',
    checkColor: 'text-cyan-600',
    hoverBorder: 'hover:border-cyan-400',
  },
  {
    icon: Layers,
    color: 'bg-rose-500/15 text-rose-600 border-rose-500/30',
    checkColor: 'text-rose-600',
    hoverBorder: 'hover:border-rose-400',
  },
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-28 bg-black text-white relative border-t border-white/10">
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-xs font-bold text-blue-400 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Core Product Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Key Features Designed for Conversion &amp; Scale.
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-medium">
            Engineered from the ground up for high reliability, low-latency telephony, and clean multi-tenant management.
          </p>
        </div>

        {/* 6 Feature Cards with Priority Colors */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {KEY_FEATURES.map((feature, idx) => {
            const meta = featureMeta[idx] || featureMeta[0];
            const Icon = meta.icon;
            return (
              <div
                key={feature.id}
                className={`group relative rounded-2xl bg-zinc-950 border border-white/15 p-7 ${meta.hoverBorder} transition-all duration-300 hover:shadow-xl hover:border-white/40 flex flex-col justify-between`}
              >
                <div>
                  {/* Distinct Priority Colored Icon */}
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200 ${meta.color} shadow-sm`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">
                    {feature.title}
                  </h3>

                  <p className="text-sm text-zinc-400 leading-relaxed mb-6 font-normal">
                    {feature.summary}
                  </p>
                </div>

                {/* Badges / Pill Tags */}
                <div className="pt-4 border-t border-white/10 space-y-2">
                  <div className="flex flex-wrap gap-1.5">
                    {feature.badges.map((badge) => (
                      <span
                        key={badge}
                        className="inline-flex items-center gap-1.5 text-[11px] font-mono font-medium px-2.5 py-1 rounded-md bg-zinc-900 text-zinc-200 border border-white/15 shadow-2xs"
                      >
                        <Check className={`w-3.5 h-3.5 ${meta.checkColor}`} />
                        <span>{badge}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
