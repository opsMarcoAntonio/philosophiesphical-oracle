import React from 'react';

export default function OracleAvatar({ activePhilosopher, imageSrc, bgClass }) {
  return (
    <div className="relative w-64 md:w-80 h-[300px] flex items-center justify-center">
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-[80px] pointer-events-none transition-colors duration-1000 ${bgClass}`}></div>
      
      {!activePhilosopher ? (
        <div className="relative z-10 flex items-center justify-center animate-abyss-breathe pointer-events-none select-none">
          <span className="text-[180px] md:text-[220px] font-serif font-light text-stone drop-shadow-[0_0_30px_rgba(212,212,216,0.3)]">
            ?
          </span>
        </div>
      ) : (
        imageSrc && (
          <img 
            src={imageSrc} 
            alt="The Oracle Face" 
            className="relative z-10 w-48 md:w-64 object-contain opacity-80 pointer-events-none transition-opacity duration-300"
          />
        )
      )}
    </div>
  );
}