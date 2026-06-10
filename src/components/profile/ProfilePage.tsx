import React from 'react';
import { User, ShieldCheck, Heart, Settings, ShieldAlert, Sparkles, RefreshCw } from 'lucide-react';
import { UserOnboarding } from '../../types';

interface ProfilePageProps {
  user: UserOnboarding;
  onResetAll: () => void;
  onUpdateUser: (updated: UserOnboarding) => void;
}

export default function ProfilePage({ user, onResetAll, onUpdateUser }: ProfilePageProps) {
  const toggleGoal = (goal: string) => {
    const updatedGoals = user.goals.includes(goal)
      ? user.goals.filter((g) => g !== goal)
      : [...user.goals, goal];
    onUpdateUser({ ...user, goals: updatedGoals });
  };

  const toggleCondition = (cond: string) => {
    const updatedConds = user.conditions.includes(cond)
      ? user.conditions.filter((c) => c !== cond)
      : [...user.conditions, cond];
    onUpdateUser({ ...user, conditions: updatedConds });
  };

  return (
    <div className="space-y-6 pb-20 px-4 pt-4 animate-fade-in max-w-md mx-auto">
      
      {/* Profile Header card layout */}
      <div className="bg-gradient-to-br from-cream-dark to-cream border border-cream-dark p-5 rounded-2xl flex items-center gap-4 shadow-xs relative overflow-hidden">
        <span className="absolute -right-6 -bottom-6 w-24 h-24 bg-earth-green/5 rounded-full pointer-events-none" />
        
        <div className="w-14 h-14 bg-earth-green text-warm-white border-2 border-warm-white rounded-full flex items-center justify-center font-serif text-2xl font-bold font-semibold shadow-xs">
          {user.name[0]}
        </div>

        <div>
          <div className="flex items-center gap-1.5">
            <h2 className="font-serif font-bold text-xl text-[#1C1C1C]">
              {user.name}
            </h2>
            <span className="text-[10px] bg-earth-green-light/10 text-earth-green border border-earth-green/10 font-bold px-2 py-0.5 rounded-full font-mono">
              Sprout
            </span>
          </div>
          <p className="text-xs text-soft-gray font-light leading-none mt-1">
            {user.occupation} &bull; {user.location}
          </p>
          <p className="text-[10px] font-mono font-bold text-gold uppercase tracking-wider mt-1.5">
            {user.journeyDuration.replace('-', ' ')} journey &bull; day 7
          </p>
        </div>
      </div>

      {/* Core Goals Checklist */}
      <div className="bg-warm-white border border-cream-dark rounded-xl p-4 shadow-xs space-y-3">
        <h3 className="text-xs font-bold font-mono uppercase text-light-brown flex items-center gap-1.5">
          <Heart className="w-4 h-4 text-rose" />
          <span>Active Journey Targets</span>
        </h3>
        
        <div className="flex flex-wrap gap-1.5">
          {["Gut Health", "Stress Reduction", "Hair Health", "Skin Health", "Better Sleep", "Eco-Living"].map((goal) => {
            const hasGoal = user.goals.includes(goal);
            return (
              <button
                id={`profile-goal-${goal.replace(' ', '-')}`}
                key={goal}
                type="button"
                onClick={() => toggleGoal(goal)}
                className={`text-xs px-3 py-1.5 rounded-full border font-semibold transition-all ${hasGoal ? 'bg-earth-green text-warm-white border-earth-green' : 'bg-cream border-cream-dark text-soft-gray'}`}
              >
                {goal}
              </button>
            );
          })}
        </div>
      </div>

      {/* Health Conditions */}
      <div className="bg-warm-white border border-cream-dark rounded-xl p-4 shadow-xs space-y-3">
        <h3 className="text-xs font-bold font-mono uppercase text-light-brown flex items-center gap-1.5">
          <ShieldAlert className="w-4 h-4 text-gold" />
          <span>Mapped Biological Conditions</span>
        </h3>
        
        <div className="flex flex-wrap gap-1.5">
          {["Constipation", "PCOS", "Stress", "Anxiety", "Hair fall", "Poor sleep"].map((cond) => {
            const hasCond = user.conditions.includes(cond);
            return (
              <button
                id={`profile-cond-${cond.replace(' ', '-')}`}
                key={cond}
                type="button"
                onClick={() => toggleCondition(cond)}
                className={`text-xs px-3 py-1.5 rounded-xl border transition-all ${hasCond ? 'bg-rose text-warm-white border-rose' : 'bg-cream border-cream-dark text-soft-gray'}`}
              >
                {cond}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick preferences listing */}
      <div className="bg-warm-white border border-cream-dark rounded-xl p-4 shadow-xs space-y-3">
        <h3 className="text-xs font-bold font-mono uppercase text-light-brown flex items-center gap-1.5">
          <Settings className="w-4 h-4 text-soft-gray" />
          <span>Preference Settings</span>
        </h3>
        
        <div className="divide-y divide-cream-dark text-xs text-[#1C1C1C]">
          <div className="py-2.5 flex justify-between items-center">
            <span className="font-light">Diet Preference Layout</span>
            <span className="font-semibold text-earth-green">{user.dietType}</span>
          </div>
          <div className="py-2.5 flex justify-between items-center">
            <span className="font-light">Water Intake Daily Minimum</span>
            <span className="font-mono font-bold">{user.waterIntakeGoal} Liters</span>
          </div>
          <div className="py-2.5 flex justify-between items-center">
            <span className="font-light">Habitual Bedtime Anchor</span>
            <span className="font-mono font-bold text-gold">{user.sleepTime} PM</span>
          </div>
          <div className="py-2.5 flex justify-between items-center">
            <span className="font-light">Allergen Sensitivity Filtering</span>
            <span className="text-rose font-semibold">
              {user.allergies.length > 0 ? user.allergies.join(', ') : 'None registered'}
            </span>
          </div>
        </div>
      </div>

      {/* Security note / Reset assessment buttons */}
      <div className="space-y-3 pt-2">
        <div className="bg-earth-green-pale border border-earth-green/10 p-3.5 rounded-xl text-[11px] text-[#1C1C1C] leading-normal flex items-start gap-2">
          <ShieldCheck className="w-5 h-5 text-earth-green shrink-0" />
          <p className="font-light">
            SarvaGnan guarantees complete privacy of health telemetry. Data resides on our sandboxed storage layer, optimized privately solely to refine your daily alignment vectors.
          </p>
        </div>

        <button
          id="profile-reset-assessment-btn"
          type="button"
          onClick={onResetAll}
          className="w-full border border-dashed border-rose/30 hover:bg-rose/5 text-rose py-3 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99]"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset All Assessments & Start Over</span>
        </button>
      </div>

    </div>
  );
}
