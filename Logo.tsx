
import React, { useState } from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
}

const Logo: React.FC<LogoProps> = ({ size = 'md' }) => {
  const [error, setError] = useState(false);
  
  // Size control based on props
  const scale = size === 'sm' ? 'scale-[0.4]' : size === 'lg' ? 'scale-100' : 'scale-[0.7]';
  
  return (
    <div className={`relative flex items-center justify-center transition-all duration-700 ${scale} w-80 h-80 select-none group`}>
      {/* 1. Circular container with glowing shadow */}
      <div className="absolute inset-0 rounded-full bg-black overflow-hidden shadow-[0_0_80px_rgba(139,108,255,0.3)] flex items-center justify-center border-2 border-white/10 group-hover:shadow-[0_0_100px_rgba(168,85,247,0.5)] transition-shadow duration-700">
        
        {/* Subtle animated background (stars/dust) */}
        <div className="absolute inset-0 z-0 overflow-hidden opacity-30">
          <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[140%] bg-[radial-gradient(circle_at_30%_30%,_rgba(255,255,255,0.1)_0%,_transparent_50%)]" />
          <div className="absolute bottom-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-50" />
        </div>

        {/* 2. Display RawVision Logo - Assumes the file is named logo.png and available in the root */}
        <div className="relative z-10 w-full h-full p-2 transform transition-transform duration-700 group-hover:scale-110 flex items-center justify-center">
          {!error ? (
            <img 
              src="./logo.png" 
              alt="RawVision Logo"
              className="w-full h-full object-contain"
              onError={() => setError(true)}
            />
          ) : (
            /* Fallback to CSS Logo if image fails */
            <div className="flex flex-col items-center justify-center text-center px-8">
               <span className="text-4xl font-black italic tracking-tighter text-white uppercase leading-none">
                RAW<br/><span className="text-purple-500">VISION</span>
               </span>
               <div className="h-px w-12 bg-white/20 mt-4" />
               <span className="text-[10px] uppercase tracking-[0.4em] text-slate-500 mt-4">Agency</span>
            </div>
          )}
        </div>

        {/* Glass Reflection layer */}
        <div className="absolute inset-0 z-20 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        
        {/* Additional inner glow */}
        <div className="absolute inset-0 z-15 rounded-full shadow-[inset_0_0_40px_rgba(139,108,255,0.2)] pointer-events-none" />
      </div>

      <style>{`
        .group:hover img {
          filter: brightness(1.1) contrast(1.1);
        }
        @keyframes subtle-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .group {
          animation: subtle-float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Logo;
