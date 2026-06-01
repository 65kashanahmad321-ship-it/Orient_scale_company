import React from 'react';

interface LogoProps {
  className?: string;
  iconSize?: string;
  textSize?: string;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  iconSize = 'w-9 h-9',
  textSize = 'text-xl sm:text-2xl'
}) => {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* SVG Icon Emblem representing Precision Scale, Focus Lens, and Purity Ring */}
      <svg
        className={`${iconSize} text-primaryBlue dark:text-primaryBlue-light transition-transform duration-300 group-hover:rotate-12`}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Circular Ring (Accuracy / Surveillance Lens / Purity) */}
        <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" className="opacity-15" />
        <circle
          cx="16"
          cy="16"
          r="14"
          stroke="url(#logo-gradient)"
          strokeWidth="2.5"
          strokeDasharray="62 26"
          strokeLinecap="round"
        />
        
        {/* Scale Balance Beam */}
        <path d="M8 16H24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        
        {/* Scale Pointer Center Needle */}
        <path d="M16 7V16" stroke="url(#logo-gradient)" strokeWidth="2.5" strokeLinecap="round" />
        
        {/* Balanced weight pans hanging */}
        <circle cx="8" cy="20" r="2" fill="currentColor" />
        <circle cx="24" cy="20" r="2" fill="url(#logo-gradient)" />
        
        {/* Center Pivot Point */}
        <circle cx="16" cy="16" r="1.5" fill="currentColor" />

        <defs>
          <linearGradient id="logo-gradient" x1="8" y1="7" x2="24" y2="20" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0066CC" />
            <stop offset="1" stopColor="#3385FF" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Company Name Typography */}
      <span className={`font-black uppercase tracking-tighter leading-none ${textSize} text-primaryBlue dark:text-primaryBlue-light`}>
        Orient <span className="text-textLight dark:text-textDark font-light">Scale</span>
      </span>
    </div>
  );
};

export default Logo;
