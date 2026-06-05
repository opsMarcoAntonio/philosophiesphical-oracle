{/* Marco Antonio Alves de Almeida - 21.2.8092 */}

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import PhilosopherSelector from './components/PhilosopherSelector';
import EmanationBox from './components/EmanationBox';
import OracleAvatar from './components/OracleAvatar';
import InquiryPanel from './components/InquiryPanel';
import AboutProject from './components/AboutProject';
import { philosophicalData } from './data/philosophers';

export default function App() {
  const [activePhilosopher, setActivePhilosopher] = useState(null);
  const [activeAnswer, setActiveAnswer] = useState("I am the Oracle. Choose a mind to channel.");
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [currentImageSrc, setCurrentImageSrc] = useState(null);

  const triggerOracleSpeak = (text) => {
    setDisplayedText("");
    setIsTyping(true);
    setActiveAnswer(text);
  };

  useEffect(() => {
    if (!activeAnswer) return;

    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex < activeAnswer.length) {
        setDisplayedText(activeAnswer.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        setIsTyping(false);
      }
    }, 30);

    return () => clearInterval(typingInterval);
  }, [activeAnswer]);

  useEffect(() => {
    const philosopherPath = activePhilosopher && philosophicalData[activePhilosopher]?.imageBasePath;

    if (!activePhilosopher || !philosopherPath) {
      setCurrentImageSrc(null);
      return;
    }

    if (!isTyping) {
      setCurrentImageSrc(`${philosopherPath}-1.png`);
      return;
    }

    const animationInterval = setInterval(() => {
      const randomFrame = Math.floor(Math.random() * 8) + 2;
      setCurrentImageSrc(`${philosopherPath}-${randomFrame}.png`);
    }, 100);

    return () => clearInterval(animationInterval);
  }, [isTyping, activePhilosopher]);

  const handleSelectPhilosopher = (id) => {
    setActivePhilosopher(id);
    triggerOracleSpeak(`I now channel ${id}... What is your inquiry?`);
  };

  const handleReturn = () => {
    setActivePhilosopher(null);
    triggerOracleSpeak("I am the Oracle. Choose a mind to channel.");
  };

  const activeColor = activePhilosopher ? philosophicalData[activePhilosopher].color : 'text-parchment';
  const activeBg = activePhilosopher ? philosophicalData[activePhilosopher].bg : 'bg-stone/5';

  return (
    <div className="min-h-screen bg-void flex flex-col items-center selection:bg-stone selection:text-white pb-12 overflow-x-hidden">
      <Header />

      <main className="flex-1 w-full max-w-6xl p-6 flex flex-col items-center justify-start relative">
        
        <div className="w-full max-w-3xl flex flex-col items-center relative mt-4">
          <EmanationBox text={displayedText} colorClass={activeColor} />
        </div>

        <div className="w-full flex flex-col items-center mt-4 z-10">
          
          <div className="w-full flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
            
            <div className={`w-full flex ${activePhilosopher ? 'md:w-1/3 md:justify-end' : 'md:w-1/2 md:justify-center'}`}>
              <OracleAvatar 
                activePhilosopher={activePhilosopher} 
                imageSrc={currentImageSrc} 
                bgClass={activeBg} 
              />
            </div>
            
            {activePhilosopher && (
              <div className="w-full md:w-1/2 flex justify-center md:justify-start max-w-xl transition-opacity duration-500">
                <InquiryPanel 
                  data={philosophicalData[activePhilosopher]} 
                  onReturn={handleReturn} 
                  onAsk={triggerOracleSpeak} 
                />
              </div>
            )}
          </div>

          <div className="w-full mt-12 border-t border-stone/30 pt-12">
             <PhilosopherSelector onSelect={handleSelectPhilosopher} />
          </div>

        </div>

      </main>

      <AboutProject />

    </div>
  );
}