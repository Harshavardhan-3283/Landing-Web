import React from 'react';
import {
  BotMessageSquare,
  MessageCircle,
  CalendarCheck2,
  FileAudio,
  BarChart3,
  Layers,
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
    <section id="features" className="py-28 bg-black text-white relative border-t border-white/10">
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/20 bg-zinc-900 text-xs font-bold text-white uppercase tracking-wider">
            <span>Core Product Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Key Features Designed for Conversion &amp; Scale.
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-medium">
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
                className="group relative rounded-2xl bg-zinc-950 border border-white/15 p-7 hover:border-white transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-white text-black flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-200">
                    <Icon className="w-5 h-5 text-black" />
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
                        className="inline-flex items-center gap-1 text-[11px] font-mono font-medium px-2.5 py-1 rounded-md bg-zinc-900 border border-white/15 text-zinc-300"
                      >
                        <Check className="w-3 h-3 text-white" />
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
