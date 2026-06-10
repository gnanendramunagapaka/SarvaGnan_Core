import React, { useState } from 'react';
import { Sparkles, GlassWater, Moon, Smile, ArrowRight, CheckCircle } from 'lucide-react';
import { DailyPlan, DailyReflection } from '../../types';

interface ReflectionScreenProps {
  plan: DailyPlan;
  onSubmit: (reflection: DailyReflection) => void;
}

export default function ReflectionScreen({ plan, onSubmit }: ReflectionScreenProps) {
  const [mood, setMood] = useState('😐');
  const [energy, setEnergy] = useState(5);
  const [stress, setStress] = useState(5);
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>(
    plan.tasks.filter((t) => t.completed).map((t) => t.id)
  );
  const [waterDrank, setWaterDrank] = useState(1.5);
  const [sleepQuality, setSleepQuality] = useState(3);
  const [notes, setNotes] = useState('');

  const moodsList = [
    { emoji: '😔', label: 'Heavy' },
    { emoji: '😕', label: 'Tense' },
    { emoji: '😐', label: 'Neutral' },
    { emoji: '🙂', label: 'Calm' },
    { emoji: '😊', label: 'Vibrant' }
  ];

  const handleToggleTask = (id: string) => {
    if (completedTaskIds.includes(id)) {
      setCompletedTaskIds(completedTaskIds.filter((tId) => tId !== id));
    } else {
      setCompletedTaskIds([...completedTaskIds, id]);
    }
  };

  const handleSubmitting = () => {
    const reflection: DailyReflection = {
      mood,
      energy,
      stress,
      completedTasks: completedTaskIds,
      alternativeAccomplishments: {}, // filled by task states or prompt choices
      waterDrank,
      sleepQuality,
      notes
    };
    onSubmit(reflection);
  };

  return (
    <div className="bg-warm-white border border-cream-dark shadow-md rounded-2xl p-5 space-y-6 max-w-md mx-auto py-6 pb-20 animate-fade-in">
      <div className="text-center pb-2 border-b border-cream-dark/60">
        <h2 className="font-serif italic font-bold text-2xl text-earth-green leading-snug">
          Evening Reflection
        </h2>
        <p className="text-xs text-soft-gray mt-1 leading-relaxed">
          Take 2 minutes to summarize today. This locks of organic learning for tomorrow.
        </p>
      </div>

      {/* Mood Emoji Selectors */}
      <div>
        <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-2 text-center">
          How do you feel right now?
        </label>
        <div className="flex justify-between max-w-xs mx-auto">
          {moodsList.map((m) => (
            <button
              id={`mood-select-${m.emoji}`}
              key={m.emoji}
              type="button"
              onClick={() => setMood(m.emoji)}
              className={`flex flex-col items-center p-2 rounded-xl border transition-all ${mood === m.emoji ? 'border-earth-green bg-earth-green-pale scale-110 font-semibold' : 'border-transparent hover:bg-cream-dark'}`}
            >
              <span className="text-2xl filter drop-shadow-xs select-none">{m.emoji}</span>
              <span className="text-[9px] text-soft-gray font-mono mt-1">{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Energy & Stress sliders */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-cream/40 border border-cream-dark p-3 rounded-xl">
          <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-1.5 flex items-center justify-between">
            <span>Vital Energy</span>
            <span className="font-mono text-earth-green font-bold">{energy}/10</span>
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={energy}
            onChange={(e) => setEnergy(parseInt(e.target.value))}
            className="w-full accent-earth-green h-1 bg-cream-dark rounded-full appearance-none outline-none"
          />
        </div>

        <div className="bg-cream/40 border border-cream-dark p-3 rounded-xl">
          <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-1.5 flex items-center justify-between">
            <span>Mind Stress</span>
            <span className="font-mono text-rose font-bold">{stress}/10</span>
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={stress}
            onChange={(e) => setStress(parseInt(e.target.value))}
            className="w-full accent-rose h-1 bg-cream-dark rounded-full appearance-none outline-none"
          />
        </div>
      </div>

      {/* Checklist tasks of the day */}
      <div>
        <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-2.5">
          Mark practices actually finished today
        </label>
        <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1">
          {plan.tasks.map((task) => {
            const isCompleted = completedTaskIds.includes(task.id);
            return (
              <button
                id={`reflect-task-btn-${task.id}`}
                key={task.id}
                type="button"
                onClick={() => handleToggleTask(task.id)}
                className={`w-full text-left px-3 py-2 border rounded-xl flex items-center gap-2 text-xs transition-all ${isCompleted ? 'border-earth-green bg-earth-green-pale text-earth-green font-medium' : 'bg-cream border-cream-dark text-soft-gray hover:bg-cream-dark'}`}
                style={{ contentVisibility: 'auto' }}
              >
                <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 ${isCompleted ? 'border-earth-green bg-earth-green text-warm-white' : 'border-cream-dark'}`}>
                  {isCompleted && <CheckCircle className="w-2.5 h-2.5 stroke-[3]" />}
                </div>
                <span className="text-sm select-none">{task.icon}</span>
                <span className="truncate">{task.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Hydration tracker */}
      <div className="bg-cream/40 border border-cream-dark p-3 rounded-xl flex items-center justify-between">
        <div>
          <span className="block text-[10px] font-bold font-mono uppercase text-light-brown">
            Total Water Drank
          </span>
          <span className="font-mono text-sm font-bold text-earth-green mt-0.5 block">
            {waterDrank} Liters
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            id="reflect-water-dec"
            onClick={() => setWaterDrank(Math.max(0.5, waterDrank - 0.25))}
            className="w-8 h-8 rounded-full border border-cream-dark bg-warm-white text-earth-green font-bold hover:bg-cream active:scale-90 transition-transform"
          >
            -
          </button>
          <GlassWater className="w-5 h-5 text-blue-soft text-center mx-1" />
          <button
            id="reflect-water-inc"
            onClick={() => setWaterDrank(Math.min(4, waterDrank + 0.25))}
            className="w-8 h-8 rounded-full border border-cream-dark bg-warm-white text-earth-green font-bold hover:bg-cream active:scale-90 transition-transform"
          >
            +
          </button>
        </div>
      </div>

      {/* Sleep quality moon slider */}
      <div className="bg-cream/40 border border-cream-dark p-3 rounded-xl flex items-center justify-between">
        <div>
          <span className="block text-[10px] font-bold font-mono uppercase text-light-brown">
            Last Night's Sleep Quality
          </span>
          <p className="text-[10px] text-soft-gray mt-0.5">Based on waking refreshed.</p>
        </div>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((stars) => (
            <button
              id={`reflect-sleep-star-${stars}`}
              key={stars}
              type="button"
              onClick={() => setSleepQuality(stars)}
              className="p-1 transition-transform hover:scale-125"
            >
              <Moon 
                className={`w-5.5 h-5.5 ${stars <= sleepQuality ? 'text-blue-soft fill-blue-soft/30' : 'text-cream-dark fill-transparent'}`} 
              />
            </button>
          ))}
        </div>
      </div>

      {/* Free Note input */}
      <div>
        <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-1.5">
          Mindful Notes (Optional)
        </label>
        <textarea
          placeholder="Log anything of-book: unusual exhaustion, custom meals, bloating triggers, or emotional notes..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          maxLength={200}
          className="w-full h-16 text-xs bg-cream border border-cream-dark focus:border-earth-green rounded-xl p-3 outline-none focus:ring-1 focus:ring-earth-green/20 placeholder-[#8C8C8C] resize-none font-sans"
        />
        <span className="text-[9px] font-mono text-soft-gray block text-right mt-1">
          {notes.length}/200 characters
        </span>
      </div>

      {/* Submit Button */}
      <button
        id="reflect-submit-reflection"
        onClick={handleSubmitting}
        className="w-full bg-earth-green hover:bg-earth-green-light text-warm-white py-3 rounded-full flex items-center justify-center gap-1.5 font-semibold text-xs shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
      >
        <span>Submit Daily Reflection</span>
        <ArrowRight className="w-4 h-4 stroke-[2]" />
      </button>
    </div>
  );
}
