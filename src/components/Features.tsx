import React from 'react';
import {
  BotMessageSquare,
  MessageCircle,
  CalendarCheck2,
  FileAudio,
  BarChart3,
  Layers,
  Sparkles,
  Check,
} from 'lucide-react';
import { KEY_FEATURES } from '../data/siteContent';

const featureIcons = {
  BotMessageSquare: BotMessageSquare,
  MessageCircle: MessageCircle,
  CalendarCheck2: CalendarCheck2,
  FileAudio: FileAudio,
  BarChart3: BarChart3,
  Layers: Layers,
};

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-[#07090e] relative border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-xs font-semibold text-blue-300">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Core Product Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Key Features Designed for{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-violet-400 bg-clip-text text-transparent">
              Conversion &amp; Scale.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300">
            Engineered from the ground up for high reliability, low-latency telephony, and clean multi-tenant management.
          </p>
        </div>

        {/* 6 Feature Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {KEY_FEATURES.map((feature) => {
            const Icon = featureIcons[feature.icon as keyof typeof featureIcons] || BotMessageSquare;
            return (
              <div
                key={feature.id}
                className="group relative rounded-2xl bg-[#0c111e] border border-white/10 p-7 hover:border-blue-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 flex flex-col justify-between"
              >
                <div>
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/20 to-indigo-600/15 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-105 transition-transform duration-200">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                    {feature.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    {feature.summary}
                  </p>
                </div>

                {/* Badges / Pill Tags */}
                <div className="pt-4 border-t border-white/5 space-y-2">
                  <div className="flex flex-wrap gap-1.5">
                    {feature.badges.map((badge) => (
                      <span
                        key={badge}
                        className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#13192b] border border-white/10 text-slate-300"
                      >
                        <Check className="w-3 h-3 text-blue-400" />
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
