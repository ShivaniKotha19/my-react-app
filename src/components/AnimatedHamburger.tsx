import React from 'react';

interface AnimatedHamburgerProps {
  isOpen: boolean;
  className?: string;
}

export function AnimatedHamburger({ isOpen, className = "h-6 w-6" }: AnimatedHamburgerProps) {
  return (
    <div className={`${className} flex items-center justify-center cursor-pointer`} aria-hidden="true">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Top Line */}
        <line
          x1="4"
          y1="7"
          x2="20"
          y2="7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className={`transition-all duration-700 ease-in-out origin-center ${
            isOpen 
              ? 'transform rotate-45 translate-y-[5px]' 
              : 'transform rotate-0 translate-y-0'
          }`}
        />
        
        {/* Middle Line */}
        <line
          x1="4"
          y1="12"
          x2="20"
          y2="12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className={`transition-all duration-700 ease-in-out ${
            isOpen 
              ? 'opacity-0 scale-0' 
              : 'opacity-100 scale-100'
          }`}
        />
        
        {/* Bottom Line */}
        <line
          x1="4"
          y1="17"
          x2="20"
          y2="17"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className={`transition-all duration-700 ease-in-out origin-center ${
            isOpen 
              ? 'transform -rotate-45 -translate-y-[5px]' 
              : 'transform rotate-0 translate-y-0'
          }`}
        />
      </svg>
    </div>
  );
}