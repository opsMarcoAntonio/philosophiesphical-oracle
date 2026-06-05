import React from 'react';

export default function AboutProject() {
  return (
    <section className="w-full max-w-4xl mx-auto mt-32 mb-12 px-6">
      
      <div className="w-full h-px bg-gradient-to-r from-void via-stone to-void mb-16"></div>

      <div className="space-y-8 font-light leading-relaxed text-sm md:text-base text-parchment/80">
        
        <div className="text-center">
          <h2 className="text-xl md:text-2xl tracking-[0.2em] uppercase text-parchment mb-4">
            About The Oracle
          </h2>
          <p className="italic text-stone">
            "A digital monument to the abyss."
          </p>
        </div>

        <div className="space-y-6">
          <p>
            The Oracle is an interactive philosophical experience designed to channel the thoughts of Friedrich Nietzsche, Georges Bataille, and Albert Camus. It bridges the gap between modern front-end web development and existential literature, allowing users to pose inquiries to the void and receive curated, atmospheric revelations.
          </p>
          <p>
            Built with React and styled with Tailwind CSS, the project explores the aesthetics of the abyss. The dynamic avatar system breathes life into the philosophers, utilizing synchronized interval typing and CSS frame-swapping to create a ghostly, persistent presence on the screen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 mt-12 border-t border-stone/30 text-center">
          <div>
            <h4 className="text-nietzsche tracking-widest uppercase text-xs mb-2 drop-shadow-md">Nietzsche</h4>
            <p className="text-xs text-parchment/50">The affirmation of life and the will to power.</p>
          </div>
          <div>
            <h4 className="text-bataille tracking-widest uppercase text-xs mb-2 drop-shadow-md">Bataille</h4>
            <p className="text-xs text-parchment/50">Transgression, excess, and the crossing of taboos.</p>
          </div>
          <div>
            <h4 className="text-camus tracking-widest uppercase text-xs mb-2 drop-shadow-md">Camus</h4>
            <p className="text-xs text-parchment/50">The absurd and the defiance of Sisyphus.</p>
          </div>
        </div>

      </div>
    </section>
  );
}