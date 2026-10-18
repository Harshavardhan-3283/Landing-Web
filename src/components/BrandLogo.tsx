import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark'; // 'light' for white text on black bg; 'dark' for black text on white bg
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'light',
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-xl',
  };

  const isLightText = variant === 'light';

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Monochrome Icon Emblem */}
      <div
        className={`${iconSizes[size]} relative flex items-center justify-center rounded-lg ${
          isLightText
            ? 'bg-black border border-white/30 text-white'
            : 'bg-white border border-black/30 text-black'
        }`}
      >
        {/* Dynamic Soundwave Graphic */}
        <div className="flex items-center justify-center gap-1">
          <span
            className={`w-0.5 h-2.5 rounded-full ${
              isLightText ? 'bg-white' : 'bg-black'
            }`}
          ></span>
          <span
            className={`w-0.5 h-4 rounded-full ${
              isLightText ? 'bg-white' : 'bg-black'
            }`}
          ></span>
          <span
            className={`w-0.5 h-2 rounded-full ${
              isLightText ? 'bg-white' : 'bg-black'
            }`}
          ></span>
        </div>
      </div>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span
            className={`font-black tracking-tight ${textSizes[size]} ${
              isLightText ? 'text-white' : 'text-black'
            }`}
          >
            DevDoes
          </span>
          <span
            className={`text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wider ${
              isLightText
                ? 'border-white/20 bg-white/10 text-white'
                : 'border-black/20 bg-black/5 text-black'
            }`}
          >
            AI Calling
          </span>
        </div>
        <span
          className={`text-[10px] font-mono tracking-wide mt-0.5 ${
            isLightText ? 'text-zinc-400' : 'text-zinc-600'
          }`}
        >
          Voice CRM
        </span>
      </div>
    </div>
  );
};
