import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', size = 'md' }) => {
  const iconSizes = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-9 h-9 text-sm',
    lg: 'w-11 h-11 text-base',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* High-tech Icon Emblem */}
      <div
        className={`${iconSizes[size]} relative flex items-center justify-center rounded-xl bg-gradient-to-br from-[#121829] to-[#0c101c] border border-blue-500/30 shadow-[0_0_20px_rgba(59,130,246,0.25)]`}
      >
        {/* Pulsing beacon */}
        <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
        </span>

        {/* Dynamic Soundwave + Mic Graphic */}
        <div className="flex items-center justify-center gap-0.5">
          <span className="w-0.5 h-3 bg-blue-400/80 rounded-full animate-pulse"></span>
          <span className="w-0.5 h-4.5 bg-indigo-400 rounded-full"></span>
          <span className="w-0.5 h-2 bg-purple-400 rounded-full animate-pulse"></span>
        </div>
      </div>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span className={`font-bold tracking-tight text-white ${textSizes[size]}`}>
            DevDoes
          </span>
          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded border border-blue-500/30 bg-blue-500/10 text-blue-400 uppercase tracking-wider">
            AI Calling
          </span>
        </div>
        <span className="text-[11px] font-medium text-slate-400 tracking-wide mt-0.5">
          Intelligent Voice CRM
        </span>
      </div>
    </div>
  );
};
