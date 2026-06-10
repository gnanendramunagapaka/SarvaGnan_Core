import React from 'react';
import { Compass, MoveRight } from 'lucide-react';
import { Task } from '../../types';

interface FocusCardProps {
  task: Task;
  onGoToToday: () => void;
}

export default function FocusCard({ task, onGoToToday }: FocusCardProps) {
  return (
    <div className="bg-gradient-to-br from-earth-green to-[#2A4D38] text-warm-white rounded-2xl p-5 shadow-md border border-earth-green-light relative overflow-hidden">
      {/* Background decoration */}
      <span className="absolute -right-6 -bottom-6 w-32 h-32 bg-warm-white/5 rounded-full pointer-events-none" />
      <span className="absolute -left-4 -top-4 w-16 h-16 bg-gold/10 rounded-full pointer-events-none" />

      <div className="flex items-center gap-2 mb-3">
        <Compass className="w-5 h-5 text-gold animate-spin-slow" />
        <span className="text-[10px] font-mono tracking-widest text-gold font-bold uppercase">
          Today's Single Focus
        </span>
      </div>

      <div className="flex gap-3 mb-4">
        <span className="text-3xl filter drop-shadow select-none">{task.icon}</span>
        <div>
          <h4 className="font-serif font-bold text-lg text-warm-white leading-tight">
            {task.title}
          </h4>
          <p className="text-warm-white/85 text-xs mt-1.5 font-light leading-relaxed">
            {task.description}
          </p>
        </div>
      </div>

      <button
        id="focus-card-cta"
        onClick={onGoToToday}
        className="w-full bg-warm-white hover:bg-cream-dark text-earth-green text-xs font-semibold py-2.5 px-4 rounded-full flex items-center justify-center gap-1.5 hover:scale-[1.02] active:scale-[0.98] transition-all"
      >
        <span>Begin Morning Practice</span>
        <MoveRight className="w-3.5 h-3.5 stroke-[2]" />
      </button>
    </div>
  );
}
