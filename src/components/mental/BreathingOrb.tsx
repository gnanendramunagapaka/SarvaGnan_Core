import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface BreathingOrbProps {
  onComplete: () => void;
}

export default function BreathingOrb({ onComplete }: BreathingOrbProps) {
  const [msgIndex, setMsgIndex] = useState(0);

  const messages = [
    "Synthesizing your biometric routine...",
    "Understanding your gut health priorities...",
    "Extracting clinical vata & stress factors...",
    "Harmonizing 4 domains for outcome modeling...",
    "Constructing your day 1 foundations...",
    "Your adaptive lifestyle journey is ready! 🌿"
  ];

  useEffect(() => {
    const messageTimer = setInterval(() => {
      setMsgIndex((idx) => {
        if (idx < messages.length - 1) {
          return idx + 1;
        } else {
          clearInterval(messageTimer);
          return idx;
        }
      });
    }, 1200);

    const completionTimer = setTimeout(() => {
      onComplete();
    }, 8000);

    return () => {
      clearInterval(messageTimer);
      clearTimeout(completionTimer);
    };
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] text-center px-6 animate-fade-in">
      {/* Orb container */}
      <div className="relative flex items-center justify-center w-60 h-60 my-12">
        {/* Breathing Ripple Waves */}
        <span className="absolute w-44 h-44 bg-earth-green/10 rounded-full animate-breathe pointer-events-none" style={{ animationDelay: '0s' }} />
        <span className="absolute w-52 h-52 bg-earth-green/5 rounded-full animate-breathe pointer-events-none" style={{ animationDelay: '1.5s' }} />
        
        {/* Core animated glowing orb circle */}
        <div className="w-36 h-36 rounded-full bg-gradient-to-br from-earth-green to-earth-green-light border-2 border-earth-green-pale flex flex-col items-center justify-center shadow-lg relative">
          <Sparkles className="w-8 h-8 text-gold animate-bounce" style={{ animationDuration: '4s' }} />
          <span className="text-[9px] font-mono font-bold text-warm-white tracking-widest uppercase mt-2">
            SARVAGNAN AI
          </span>
        </div>
      </div>

      {/* Narrative Subtext typewriter logs */}
      <div className="h-16 flex flex-col items-center justify-center mt-4">
        <p className="text-earth-green font-serif italic text-lg font-semibold animate-pulse leading-snug">
          {messages[msgIndex]}
        </p>
        <p className="text-[10px] text-soft-gray font-mono tracking-widest uppercase mt-1.5 font-bold">
          Aligning molecular systems
        </p>
      </div>

      {/* Breathing guidance */}
      <span className="text-xs text-soft-gray font-light mt-8 max-w-xs leading-relaxed border-t border-cream-dark/60 pt-4">
        Inhale light, exhale tension. Let SarvaGnan formulate your path.
      </span>
    </div>
  );
}
