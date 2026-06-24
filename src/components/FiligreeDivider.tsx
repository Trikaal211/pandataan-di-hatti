import React from "react";

export const FiligreeDivider: React.FC = () => {
  return (
    <div className="flex items-center justify-center py-6 opacity-50 max-w-[1400px] mx-auto px-6 select-none pointer-events-none">
      {/* Left gold line fading in */}
      <div className="flex-grow h-[1px] bg-gradient-to-r from-transparent to-[#cda250]/30" />
      
      {/* Central detailed filigree SVG */}
      <svg 
        width="140" 
        height="24" 
        viewBox="0 0 140 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#cda250] mx-4 shrink-0 glow-gold"
      >
        {/* Left scroll pattern */}
        <path 
          d="M15 12 C25 4, 32 20, 45 12 C58 4, 60 12, 65 12" 
          stroke="currentColor" 
          strokeWidth="1" 
          strokeLinecap="round" 
        />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        
        {/* Central Traditional Diamond/Flower */}
        <path 
          d="M70 3 L80 12 L70 21 L60 12 Z" 
          stroke="currentColor" 
          strokeWidth="1.5" 
          fill="rgba(205, 162, 80, 0.1)" 
        />
        <circle cx="70" cy="12" r="3" fill="#e65c00" className="diya-flame-active" />
        
        {/* Right scroll pattern */}
        <path 
          d="M125 12 C115 4, 108 20, 95 12 C82 4, 80 12, 75 12" 
          stroke="currentColor" 
          strokeWidth="1" 
          strokeLinecap="round" 
        />
        <circle cx="128" cy="12" r="2" fill="currentColor" />
      </svg>
      
      {/* Right gold line fading out */}
      <div className="flex-grow h-[1px] bg-gradient-to-l from-transparent to-[#cda250]/30" />
    </div>
  );
};
export default FiligreeDivider;
