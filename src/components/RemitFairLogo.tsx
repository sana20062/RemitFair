import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export const RemitFairIcon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background Container */}
      <rect width="32" height="32" rx="9" fill="#0F172A" />
      
      {/* Transaction Send Arrow (Top / Right) */}
      <path
        d="M7.5 12.5H21.5M21.5 12.5L16.5 7.5M21.5 12.5L16.5 17.5"
        stroke="#38BDF8"
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Transaction Receive Arrow (Bottom / Left) */}
      <path
        d="M24.5 19.5H10.5M10.5 19.5L15.5 24.5M10.5 19.5L15.5 14.5"
        stroke="#2563EB"
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const RemitFairLogo: React.FC<LogoProps> = ({
  size = 'md',
  showSubtitle = true,
}) => {
  const iconSizes = {
    sm: 'h-7 w-7',
    md: 'h-9 w-9',
    lg: 'h-11 w-11',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  return (
    <div className="flex items-center space-x-2.5 group select-none">
      <div className={`flex items-center justify-center rounded-xl bg-slate-900 text-white shadow-xs transition-transform group-hover:scale-105 ${iconSizes[size]}`}>
        <RemitFairIcon className={iconSizes[size]} />
      </div>
      <div>
        <div className={`flex items-center font-extrabold tracking-tight ${textSizes[size]}`}>
          <span className="text-slate-900">Remit</span>
          <span className="text-blue-600">Fair</span>
        </div>
        {showSubtitle && (
          <p className="text-[10px] font-medium text-slate-500 tracking-wide">
            Zero-markup global transfers
          </p>
        )}
      </div>
    </div>
  );
};
