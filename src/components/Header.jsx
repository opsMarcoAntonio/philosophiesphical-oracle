import React from 'react';

export default function Header() {
  return (
    <header className="relative w-full py-12 px-6 flex flex-col items-center justify-center border-b border-stone overflow-hidden">
      
      <div className="absolute top-0 left-1/4 w-48 h-48 bg-nietzsche/10 rounded-full blur-[60px] pointer-events-none"></div>
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-48 h-48 bg-bataille/10 rounded-full blur-[60px] pointer-events-none"></div>
      <div className="absolute top-0 right-1/4 w-48 h-48 bg-camus/10 rounded-full blur-[60px] pointer-events-none"></div>

      <h1 className="text-4xl md:text-6xl font-light tracking-[0.3em] text-parchment uppercase z-10">
        The Oracle
      </h1>

      <div className="mt-6 flex items-center space-x-4 md:space-x-8 text-xs md:text-sm tracking-widest uppercase font-medium z-10">
        <span className="text-nietzsche drop-shadow-md">Nietzsche</span>
        <span className="text-stone">|</span>
        <span className="text-bataille drop-shadow-md">Bataille</span>
        <span className="text-stone">|</span>
        <span className="text-camus drop-shadow-md">Camus</span>
      </div>

      <p className="mt-6 text-parchment/50 italic text-sm max-w-md text-center z-10">
        Ask your question, and the abyss shall answer.
      </p>

    </header>
  );
}