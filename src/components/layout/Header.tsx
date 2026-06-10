import React from 'react';
import { Bell, Award, Sparkles } from 'lucide-react';
import { UserOnboarding } from '../../types';

interface HeaderProps {
  user: UserOnboarding;
  day: number;
  phase: string;
  onProfileClick: () => void;
}

export default function Header({ user, day, phase, onProfileClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-warm-white/80 backdrop-blur-md border-b border-cream-dark px-4 py-3 flex items-center justify-between shadow-xs">
      <div className="flex items-center gap-3">
        <button 
          id="header-avatar-btn"
          onClick={onProfileClick}
          className="w-10 h-10 rounded-full border-2 border-earth-green bg-cream-dark flex items-center justify-center font-serif font-bold text-earth-green hover:scale-105 active:scale-95 transition-transform"
        >
          {user.name[0]}
        </button>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="font-serif font-semibold text-lg text-earth-green">
              Namaste, {user.name}
            </span>
            <span className="animate-pulse">🙏</span>
          </div>
          <p className="text-xs text-soft-gray font-mono">
            {phase} • <span className="text-gold font-semibold">Day {day}</span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="bg-earth-green-pale text-earth-green border border-earth-green/20 text-xs px-2.5 py-1 rounded-full font-mono flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-gold" />
          <span>Level 2</span>
        </div>
        
        <button 
          id="header-notif-btn"
          className="p-2 text-earth-green-light hover:bg-cream-dark rounded-full transition-colors relative"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose border border-warm-white rounded-full"></span>
        </button>
      </div>
    </header>
  );
}
