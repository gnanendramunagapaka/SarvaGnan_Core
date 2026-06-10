import React from 'react';
import { MessageSquare, Sparkles } from 'lucide-react';

interface FloatingCoachProps {
  onClick: () => void;
  isOpen: boolean;
}

export default function FloatingCoach({ onClick, isOpen }: FloatingCoachProps) {
  if (isOpen) return null; // Hide if already fullscreen sheet is open

  return (
    <button
      id="floating-coach-btn"
      onClick={onClick}
      className="fixed bottom-20 right-4 z-40 w-14 h-14 bg-earth-green hover:bg-earth-green-light text-warm-white rounded-full shadow-lg border border-earth-green-pale flex items-center justify-center hover:scale-110 active:scale-95 transition-all animate-bounce"
      style={{ animationDuration: '3s' }}
    >
      <div className="relative">
        <MessageSquare className="w-6 h-6 stroke-[1.75]" />
        <Sparkles className="w-3.5 h-3.5 text-gold absolute -top-1.5 -right-1.5 animate-pulse" />
      </div>
    </button>
  );
}
