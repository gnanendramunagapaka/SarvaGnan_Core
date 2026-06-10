import React from 'react';
import { Compass, Leaf, Sparkles, MoveRight, ChevronRight, Check } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
  onLogin: () => void;
}

export default function LandingPage({ onStart, onLogin }: LandingPageProps) {
  return (
    <div className="w-full max-w-md mx-auto min-h-screen bg-cream flex flex-col justify-between pb-8 animate-fade-in relative overflow-hidden">
      
      {/* Decorative botanical leaf icons floating background */}
      <Leaf className="absolute -left-12 top-24 w-40 h-40 text-earth-green-pale/40 rotate-45 select-none pointer-events-none" />
      <Leaf className="absolute -right-16 bottom-36 w-48 h-48 text-earth-green-pale/40 -rotate-12 select-none pointer-events-none" />

      {/* Main Top Header */}
      <header className="px-6 py-5 flex items-center justify-between border-b border-cream-dark bg-warm-white">
        <div className="flex items-center gap-2">
          <span className="text-earth-green text-xl font-serif font-bold tracking-wider">
            SarvaGnan
          </span>
          <span className="text-[10px] uppercase tracking-widest font-mono text-gold font-bold">
            Wisdom
          </span>
        </div>
        <button 
          id="landing-signin-btn"
          onClick={onLogin}
          className="text-xs text-earth-green hover:text-earth-green-light font-semibold hover:underline"
        >
          Sign In
        </button>
      </header>

      {/* Hero Block layout */}
      <div className="px-6 pt-12 text-center pb-8 flex-grow flex flex-col justify-center">
        <div className="mx-auto w-16 h-16 bg-earth-green-pale rounded-full flex items-center justify-center border border-earth-green/10 mb-4 animate-bounce" style={{ animationDuration: '4s' }}>
          <Compass className="w-8 h-8 text-earth-green stroke-[1.5]" />
        </div>

        <h1 className="font-serif font-bold text-4xl text-earth-green tracking-tight leading-none">
          SarvaGnan
        </h1>
        <em className="font-serif italic text-lg text-light-brown mt-1.5 block">
          Complete Wisdom Life Guide
        </em>

        <p className="text-xs text-soft-gray font-light mt-4 leading-relaxed max-w-xs mx-auto">
          An adaptive AI-driven lifestyle manager that continuously aligns your food, body care, physical movement, and eco-consciousness to build a calmer, healthier version of you.
        </p>

        {/* Start practice button */}
        <div className="mt-8 space-y-3 px-2">
          <button
            id="landing-setup-btn"
            onClick={onStart}
            className="w-full bg-earth-green hover:bg-earth-green-light text-warm-white py-3.5 px-6 rounded-full flex items-center justify-center gap-2 font-semibold text-xs shadow-md hover:scale-105 active:scale-95 transition-all"
          >
            <span>Begin Your Journey</span>
            <MoveRight className="w-4 h-4 stroke-[2]" />
          </button>
          
          <p className="text-[10px] text-[#8C8C8C] font-mono leading-none">
            30-Day Personalized Gut & Stress Foundations
          </p>
        </div>
      </div>

      {/* Four Pillars block */}
      <div className="px-6 pb-12">
        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#8C8C8C] block text-center mb-4">
          Integrated Pillars
        </span>
        
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { tag: "🌾 Food", desc: "Soothing microbiome nutrition & gut-centered recipes" },
            { tag: "🧴 Body Care", desc: "Chemical-free ayurvedic skin, oral & scalp grooming" },
            { tag: "❤️ Movement", desc: "Vata Balancing yoga, breathing & post-meal strolls" },
            { tag: "🌍 Eco Living", desc: "Daily reusable habits aligned with planetary health" }
          ].map((pillar, i) => (
            <div 
              key={i}
              className="bg-warm-white border border-cream-dark p-3.5 rounded-2xl shadow-xs"
              style={{ contentVisibility: 'auto' }}
            >
              <h4 className="text-xs font-bold text-earth-green font-serif">{pillar.tag}</h4>
              <p className="text-[10px] text-soft-gray mt-1 leading-normal font-light">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quotes slider */}
      <footer className="px-6 bg-cream-dark/40 py-5 text-center border-t border-cream-dark">
        <p className="text-xs italic text-[#1C1C1C] font-serif leading-relaxed">
          &ldquo;Not what you should do. What works for you.&rdquo;
        </p>
        <span className="text-[9px] uppercase font-mono tracking-widest text-light-brown font-bold mt-1 block">
          SarvaGnan Operating Philosophy
        </span>
      </footer>

    </div>
  );
}
