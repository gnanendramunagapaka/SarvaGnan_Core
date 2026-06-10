import React, { useState } from 'react';
import { CheckCircle, Circle, ChevronDown, ChevronUp, Shuffle, Plus, Sparkles } from 'lucide-react';
import { Task } from '../../types';

interface TaskCardProps {
  key?: string | number;
  task: Task;
  onToggleComplete: () => void;
  onSelectAlternative: (altId: string) => void;
  onCustomAlternativeSubmit: (customText: string) => void;
}

export default function TaskCard({ task, onToggleComplete, onSelectAlternative, onCustomAlternativeSubmit }: TaskCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [customInputActive, setCustomInputActive] = useState(false);
  const [customText, setCustomText] = useState('');

  // Dynamically assign lateral stripe styles depending on the domain
  const getDomainStyle = (domain: string) => {
    switch (domain) {
      case 'food':
        return { border: 'border-l-4 border-l-earth-green', bg: 'bg-earth-green/5' };
      case 'body-care':
        return { border: 'border-l-4 border-l-rose', bg: 'bg-rose/5' };
      case 'physical':
        return { border: 'border-l-4 border-l-blue-soft', bg: 'bg-blue-soft/5' };
      case 'mental':
        return { border: 'border-l-4 border-l-gold', bg: 'bg-gold/5' };
      case 'eco':
        return { border: 'border-l-4 border-l-earth-green-light', bg: 'bg-earth-green-light/5' };
      default:
        return { border: 'border-l-4 border-l-soft-gray', bg: 'bg-soft-gray/5' };
    }
  };

  const domainStyle = getDomainStyle(task.domain);

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customText.trim()) {
      onCustomAlternativeSubmit(customText.trim());
      setCustomText('');
      setCustomInputActive(false);
      setExpanded(false);
    }
  };

  return (
    <div 
      className={`bg-warm-white border border-cream-dark rounded-xl overflow-hidden shadow-xs hover:shadow-xs transition-all duration-300 ${domainStyle.border} ${task.completed ? 'opacity-65 scale-[0.99] border-cream-dark bg-cream/10' : ''}`}
    >
      <div className="p-4 flex items-start gap-3">
        {/* Toggle Bullet */}
        <button 
          id={`task-toggle-${task.id}`}
          onClick={onToggleComplete}
          className="mt-0.5 text-earth-green hover:scale-110 active:scale-95 transition-transform"
        >
          {task.completed ? (
            <CheckCircle className="w-5.5 h-5.5 text-earth-green fill-earth-green-pale stroke-[1.5]" />
          ) : (
            <Circle className="w-5.5 h-5.5 text-cream-dark hover:text-earth-green stroke-[1.5]" />
          )}
        </button>

        {/* Info */}
        <div className="flex-grow">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xl filter drop-shadow-xs select-none">{task.icon}</span>
            <h4 className={`font-serif font-bold text-[#1C1C1C] ${task.completed ? 'line-through text-soft-gray' : 'text-base'}`}>
              {task.title}
            </h4>
            {task.duration && (
              <span className="text-[10px] font-mono bg-cream-dark px-1.5 py-0.5 rounded text-soft-gray">
                {task.duration}
              </span>
            )}
          </div>
          
          <p className="text-xs text-soft-gray font-light mt-1.5 leading-relaxed">
            {task.description}
          </p>

          {task.selectedAlternative && (
            <div className="mt-2 text-xs flex items-center gap-1 bg-earth-green-pale text-earth-green px-2 py-1 rounded-lg w-fit">
              <Sparkles className="w-3 h-3 text-gold" />
              <span>Adapted to: <strong>{task.selectedAlternative}</strong></span>
            </div>
          )}

          {/* Action Row */}
          <div className="flex items-center gap-3 mt-3 pt-2.5 border-t border-cream/30">
            <button
              id={`task-alts-toggle-${task.id}`}
              onClick={() => setExpanded(!expanded)}
              className="text-[11px] font-medium text-earth-green hover:text-earth-green-light flex items-center gap-1 hover:underline"
            >
              <Shuffle className="w-3 h-3 text-gold" />
              <span>Explore Alternatives</span>
              {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
            
            {!task.completed && (
              <button
                id={`task-done-btn-${task.id}`}
                onClick={onToggleComplete}
                className="ml-auto text-[11px] font-semibold text-earth-green hover:text-earth-green-light"
              >
                Mark Done
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Expanded alternative panel */}
      {expanded && (
        <div className="bg-cream/40 border-t border-cream-dark px-4 py-3 animate-slide-down">
          <p className="text-[10px] font-mono uppercase tracking-widest text-light-brown mb-2 font-bold flex items-center gap-1">
            <Shuffle className="w-3 h-3 text-gold" />
            <span>AI Prepared Variations — Outcome Aligned</span>
          </p>

          <div className="space-y-2.5">
            {task.alternatives.map((alt) => (
              <button
                id={`task-${task.id}-alt-${alt.id}`}
                key={alt.id}
                onClick={() => {
                  onSelectAlternative(alt.title);
                  setExpanded(false);
                }}
                className={`w-full text-left bg-warm-white hover:bg-earth-green-pale border border-cream-dark hover:border-earth-green/20 p-2.5 rounded-lg flex items-start gap-1.5 transition-all text-xs group ${task.selectedAlternative === alt.title ? 'bg-earth-green-pale border-earth-green/20' : ''}`}
                style={{ contentVisibility: 'auto' }}
              >
                <div className="flex-grow">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-earth-green group-hover:text-earth-green-light">{alt.title}</span>
                    <span className="text-[9px] uppercase font-mono px-1 bg-cream-dark rounded text-soft-gray">{alt.effort}</span>
                  </div>
                  <p className="text-[11px] text-soft-gray mt-0.5">{alt.benefit}</p>
                </div>
              </button>
            ))}

            {/* Log custom freeform accomplishments */}
            {!customInputActive ? (
              <button
                id={`task-${task.id}-custom-alt-btn`}
                onClick={() => setCustomInputActive(true)}
                className="w-full text-center border-dashed border border-cream-dark hover:border-earth-green/40 p-2 rounded-lg text-xs text-soft-gray hover:text-earth-green flex items-center justify-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>I did something else completely...</span>
              </button>
            ) : (
              <form onSubmit={handleCustomSubmit} className="mt-2 space-y-1.5">
                <input
                  type="text"
                  placeholder="e.g., Had upma with carrots or spent 15m watering balcony herbs"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  className="w-full text-xs bg-warm-white border border-cream-dark focus:border-earth-green rounded-lg px-2.5 py-2 outline-none focus:ring-1 focus:ring-earth-green/20 font-sans"
                  autoFocus
                />
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setCustomInputActive(false)}
                    className="text-[10px] text-soft-gray hover:underline py-1 px-2"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-earth-green text-warm-white text-[10px] font-semibold rounded-full px-3 py-1 hover:bg-earth-green-light"
                  >
                    Log Alternate Action
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
