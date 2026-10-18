import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark'; // 'light' for white text on dark bg; 'dark' for black text on light bg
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
      {/* High-tech Glowing Icon Emblem with priority electric blue & violet */}
      <div
        className={`${iconSizes[size]} relative flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white shadow-md shadow-blue-500/25 border border-blue-400/30`}
      >
        {/* Pulsing live beacon */}
        <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>

        {/* Dynamic Soundwave Graphic */}
        <div className="flex items-center justify-center gap-1">
          <span className="w-0.5 h-2.5 rounded-full bg-blue-200"></span>
          <span className="w-0.5 h-4 rounded-full bg-white animate-pulse"></span>
          <span className="w-0.5 h-2 rounded-full bg-indigo-200"></span>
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
          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded border border-blue-500/30 bg-blue-500/10 text-blue-500 uppercase tracking-wider">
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
