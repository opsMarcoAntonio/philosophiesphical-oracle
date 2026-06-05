import React from 'react';

const philosophers = [
  {
    id: 'nietzsche',
    name: 'Friedrich Nietzsche',
    epithet: 'The Lightning',
    quote: '"He who fights with monsters should look to it that he himself does not become a monster."',
    borderHover: 'hover:border-nietzsche',
    textHover: 'group-hover:text-nietzsche',
    shadowHover: 'hover:shadow-[0_0_30px_-5px_rgba(245,158,11,0.3)]',
  },
  {
    id: 'bataille',
    name: 'Georges Bataille',
    epithet: 'The Visceral',
    quote: '"Eroticism is assenting to life up to the point of death."',
    borderHover: 'hover:border-bataille',
    textHover: 'group-hover:text-bataille',
    shadowHover: 'hover:shadow-[0_0_30px_-5px_rgba(190,18,60,0.3)]',
  },
  {
    id: 'camus',
    name: 'Albert Camus',
    epithet: 'The Absurd',
    quote: '"The literal meaning of life is whatever you\'re doing that prevents you from killing yourself."',
    borderHover: 'hover:border-camus',
    textHover: 'group-hover:text-camus',
    shadowHover: 'hover:shadow-[0_0_30px_-5px_rgba(56,189,248,0.3)]',
  }
];

export default function PhilosopherSelector({ onSelect }) {
  return (
    <div className="w-full">
      <h2 className="text-xl text-center text-parchment/70 mb-8 font-light tracking-widest uppercase">
        Choose Your Guide
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {philosophers.map((phil) => (
          <button
            key={phil.id}
            onClick={() => onSelect(phil.id)}
            className={`group relative flex flex-col items-center justify-between p-8 bg-void border border-stone rounded-xl transition-all duration-500 ease-out hover:-translate-y-2 cursor-pointer text-left ${phil.borderHover} ${phil.shadowHover}`}
          >
            <div className="w-full text-center space-y-2 mb-6">
              <span className={`text-xs tracking-[0.2em] uppercase text-stone transition-colors duration-500 ${phil.textHover}`}>
                {phil.epithet}
              </span>
              <h3 className="text-2xl font-light text-parchment">
                {phil.name}
              </h3>
            </div>
            
            <p className="text-sm text-parchment/50 italic text-center transition-colors duration-500 group-hover:text-parchment/80">
              {phil.quote}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}