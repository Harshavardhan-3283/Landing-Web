import React from 'react';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { navigate } from '../../utils/router';

interface PlatformLayoutProps {
  category: 'HOW IT WORKS' | 'FEATURES' | 'INTEGRATIONS & MANAGEMENT';
  title: string;
  headline: string;
  description: string;
  ctaText?: string;
  onCtaClick?: () => void;
  onOpenDemo?: () => void;
  children: React.ReactNode;
  prevPage?: { title: string; href: string };
  nextPage?: { title: string; href: string };
}

export const PlatformLayout: React.FC<PlatformLayoutProps> = ({
  category,
  title: _title,
  headline,
  description,
  ctaText = 'Book a Demo',
  onCtaClick,
  onOpenDemo,
  children,
}) => {
  const handlePrimaryClick = () => {
    if (onCtaClick) {
      onCtaClick();
    } else if (onOpenDemo) {
      onOpenDemo();
    } else {
      navigate('/', '#demo-form');
    }
  };

  const handleDemoClick = () => {
    if (onOpenDemo) {
      onOpenDemo();
    } else {
      navigate('/', '#demo-form');
    }
  };

  return (
    <div className="w-full bg-white text-black min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        {/* Hero Section Container */}
        <div className="mb-14 sm:mb-16">
          {/* Refined Eyebrow Heading Design */}
          <div className="inline-flex items-center gap-2.5 text-xs font-mono font-bold tracking-widest text-zinc-600 uppercase mb-4">
            <span className="w-5 h-0.5 bg-zinc-900" />
            <span>{category}</span>
            <span className="w-5 h-0.5 bg-zinc-900" />
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-zinc-950 max-w-4xl leading-[1.1] mb-6">
            {headline}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-zinc-600 max-w-3xl leading-relaxed mb-8">
            {description}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              onClick={handlePrimaryClick}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-zinc-950 text-white font-medium text-sm sm:text-base hover:bg-zinc-800 transition-all shadow-sm hover:shadow-md cursor-pointer group"
            >
              <span>{ctaText}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={handleDemoClick}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white border border-zinc-300 text-zinc-800 font-medium text-sm sm:text-base hover:bg-zinc-50 hover:border-zinc-400 transition-all cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 text-zinc-600" />
              <span>Book a Demo</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Page Custom Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </div>
  );
};
