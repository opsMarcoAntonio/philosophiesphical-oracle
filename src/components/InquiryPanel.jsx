import React from 'react';

export default function InquiryPanel({ data, onReturn, onAsk }) {
  return (
    <div className="w-full h-full flex flex-col border border-stone rounded-xl p-6 md:p-8 bg-void/80 backdrop-blur-sm shadow-2xl relative">
      
      <button 
        onClick={onReturn}
        className="self-start mb-6 text-xs tracking-widest uppercase text-stone hover:text-parchment transition-colors"
      >
        ← Return
      </button>

      <h3 className="text-xs tracking-widest uppercase text-stone mb-6 text-center">
        Inquire
      </h3>
      
      <div className="flex flex-col space-y-4">
        {data.questions.map((item, index) => (
          <button
            key={index}
            onClick={() => onAsk(item.a)}
            className={`text-left p-4 rounded-lg border border-stone bg-void/50 hover:${data.bg} hover:${data.border} transition-all duration-300 text-sm text-parchment/80 hover:text-parchment`}
          >
            "{item.q}"
          </button>
        ))}
      </div>
      
    </div>
  );
}