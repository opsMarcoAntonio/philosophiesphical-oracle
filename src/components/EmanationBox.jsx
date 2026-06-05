import React from 'react';

export default function EmanationBox({ text, colorClass }) {
  return (
    <div className="z-20 w-[90%] md:w-3/4 max-w-lg min-h-[80px] p-4 md:p-5 mb-16 flex items-center justify-center text-center bg-void/70 backdrop-blur-md border border-stone/50 rounded-lg shadow-[0_0_30px_rgba(0,0,0,0.8)] transition-all duration-300">
      <p className={`text-base md:text-lg font-light leading-relaxed ${colorClass}`}>
        {text}
        <span className="inline-block w-[2px] h-[1em] bg-current ml-1 align-middle animate-pulse"></span>
      </p>
    </div>
  );
}