import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Check, Sparkles, AlertCircle } from 'lucide-react';
import { UserOnboarding } from '../../types';

interface OnboardingWizardProps {
  initialUser: UserOnboarding;
  onComplete: (user: UserOnboarding) => void;
}

export default function OnboardingWizard({ initialUser, onComplete }: OnboardingWizardProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<UserOnboarding>(initialUser);
  const [errorMsg, setErrorMsg] = useState('');

  // Step names for progress tracking
  const stepsList = [
    "Personal",
    "Routine",
    "Food",
    "Health",
    "Goals",
    "Mental",
    "Self-Care",
    "Eco",
    "Duration"
  ];

  const updateField = (field: keyof UserOnboarding, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrorMsg('');
  };

  const handleNext = () => {
    // Validate current step
    if (step === 1) {
      if (!formData.name.trim()) {
        setErrorMsg('Please tell us your name.');
        return;
      }
      if (!formData.location.trim()) {
        setErrorMsg('Please specify your current location.');
        return;
      }
    }
    
    if (step < 9) {
      setStep((prev) => prev + 1);
    } else {
      onComplete(formData);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
    }
  };

  // Checklist arrays for selection clouds
  const conditionOptions = [
    "Constipation", "PCOS", "Stress", "Diabetes", "Anxiety", 
    "Hair fall", "Poor sleep", "Hypertension", "Thyroid", "Acne", "Obesity"
  ];

  const goalOptions = [
    { title: "Gut Health", desc: "Balance digestion & energy", icon: "🌱" },
    { title: "Stress Reduction", desc: "Quiet frantic vata mind energy", icon: "🧘" },
    { title: "Hair Health", desc: "Restore shine & resolve fall", icon: "💆" },
    { title: "Skin Health", desc: "Clean, organic complexion", icon: "✨" },
    { title: "Weight Management", desc: "Nourish bodily metabolism", icon: "🎯" },
    { title: "Better Sleep", desc: "Nurture deep restorative rest", icon: "🌙" },
    { title: "Organic Lifestyle", desc: "Chemical extraction from eating", icon: "🌾" },
    { title: "Eco-Living", desc: "Align with planetary rhythm", icon: "🌍" }
  ];

  const wellnessStyles = [
    "Meditation", "Prayer", "Music", "Breathing exercises", "Journaling", "Reading", "Yoga", "Mindful Walking"
  ];

  const selfCarehabits = [
    "I oil my hair regularly",
    "I have an AM/PM skin care routine",
    "I use mostly natural ayurvedic products",
    "I currently use mostly commercial chemical brands",
    "I barely have any stable routine"
  ];

  const interestOptions = [
    "Plastic reduction", "Reusable products", "Water saving", "Energy saving", "Composting"
  ];

  const toggleArrayItem = (field: keyof UserOnboarding, item: string) => {
    const list = formData[field] as string[];
    if (list.includes(item)) {
      updateField(field, list.filter((i) => i !== item));
    } else {
      updateField(field, [...list, item]);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-warm-white border border-cream-dark shadow-lg rounded-2xl p-6 min-h-[520px] flex flex-col justify-between py-8">
      
      {/* Progress header bar */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-earth-green">
            Step {step} of 9: {stepsList[step - 1]}
          </span>
          <span className="text-[11px] font-medium font-mono text-soft-gray">
            {Math.round((step / 9) * 100)}% Complete
          </span>
        </div>
        
        {/* Segmented green bars */}
        <div className="flex gap-1 mb-8">
          {Array.from({ length: 9 }).map((_, i) => (
            <div 
              key={i}
              className={`h-1.5 flex-grow rounded-full transition-all duration-300 ${i + 1 <= step ? 'bg-earth-green' : 'bg-cream-dark'}`}
            />
          ))}
        </div>

        {/* Wizard Errors */}
        {errorMsg && (
          <div className="mb-4 bg-rose/10 border border-rose/20 text-rose text-xs p-3 rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Step contents renderers */}
        <div className="min-h-[300px]">
          
          {/* STEP 1: Personal Info */}
          {step === 1 && (
            <div className="animate-fade-in space-y-4">
              <h2 className="font-serif font-bold text-2xl text-earth-green mb-1">
                Tell us about yourself
              </h2>
              <p className="text-xs text-soft-gray font-light mb-6">
                SarvaGnan shapes your day based on your identity and space.
              </p>

              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-1">First Name</label>
                  <input 
                    type="text" 
                    value={formData.name} 
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="e.g. Priya"
                    className="w-full text-sm bg-cream border border-cream-dark focus:border-earth-green rounded-xl p-3 outline-none font-sans"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-1">Age</label>
                    <input 
                      type="number" 
                      value={formData.age || ''} 
                      onChange={(e) => updateField('age', parseInt(e.target.value))}
                      placeholder="e.g. 28"
                      className="w-full text-sm bg-cream border border-cream-dark focus:border-earth-green rounded-xl p-3 outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-1">Gender</label>
                    <select 
                      value={formData.gender} 
                      onChange={(e) => updateField('gender', e.target.value)}
                      className="w-full text-sm bg-cream border border-cream-dark focus:border-earth-green rounded-xl p-3 outline-none font-sans"
                    >
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Non-binary">Non-binary</option>
                      <option value="Prefer not to say">Prefer not to say</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-1">Occupation</label>
                  <input 
                    type="text" 
                    value={formData.occupation} 
                    onChange={(e) => updateField('occupation', e.target.value)}
                    placeholder="e.g. Marketing Manager"
                    className="w-full text-sm bg-cream border border-cream-dark focus:border-earth-green rounded-xl p-3 outline-none font-sans"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-1">Current City</label>
                  <input 
                    type="text" 
                    value={formData.location} 
                    onChange={(e) => updateField('location', e.target.value)}
                    placeholder="e.g. Hyderabad"
                    className="w-full text-sm bg-cream border border-cream-dark focus:border-earth-green rounded-xl p-3 outline-none font-sans"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Routine parameters */}
          {step === 2 && (
            <div className="animate-fade-in space-y-4">
              <h2 className="font-serif font-bold text-2xl text-earth-green mb-1">
                Walk us through your day
              </h2>
              <p className="text-xs text-soft-gray font-light mb-6">
                Habit alignment only succeeds when it respects your natural times.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-1">Wake up time</label>
                  <input 
                    type="time" 
                    value={formData.wakeTime} 
                    onChange={(e) => updateField('wakeTime', e.target.value)}
                    className="w-full text-sm bg-cream border border-cream-dark focus:border-earth-green rounded-xl p-3 outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-1">Bedtime target</label>
                  <input 
                    type="time" 
                    value={formData.sleepTime} 
                    onChange={(e) => updateField('sleepTime', e.target.value)}
                    className="w-full text-sm bg-cream border border-cream-dark focus:border-earth-green rounded-xl p-3 outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-2">How active is your work week?</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {['desk-bound', 'lightly-active', 'moderately-active', 'very-active'].map((level) => (
                    <button
                      type="button"
                      key={level}
                      onClick={() => updateField('activityLevel', level)}
                      className={`text-left p-3 border rounded-xl capitalize transition-colors ${formData.activityLevel === level ? 'bg-earth-green text-warm-white border-earth-green' : 'bg-cream border-cream-dark hover:bg-cream-dark'}`}
                    >
                      {level.replace('-', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-1">Available time for self-practices daily</label>
                <div className="flex gap-2">
                  {[15, 30, 45, 60].map((mins) => (
                    <button
                      type="button"
                      key={mins}
                      onClick={() => updateField('exerciseTime', mins)}
                      className={`flex-1 py-2 text-xs font-semibold rounded-full border transition-all ${formData.exerciseTime === mins ? 'bg-earth-green text-warm-white border-earth-green' : 'bg-cream border-cream-dark text-soft-gray hover:bg-cream-dark'}`}
                    >
                      {mins}m
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Diet Preference parameters */}
          {step === 3 && (
            <div className="animate-fade-in space-y-4">
              <h2 className="font-serif font-bold text-2xl text-earth-green mb-1">
                Your Dietary Layout
              </h2>
              <p className="text-xs text-soft-gray font-light mb-6">
                Food rules are kept open. We recommend what works, never restrict.
              </p>

              <div>
                <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-2">Primary Diet Type</label>
                <div className="flex flex-wrap gap-1.5">
                  {["Vegetarian", "Vegan", "Non-Vegetarian", "Eggetarian", "Jain", "Other"].map((diet) => (
                    <button
                      type="button"
                      key={diet}
                      onClick={() => updateField('dietType', diet)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${formData.dietType === diet ? 'bg-earth-green text-warm-white border-earth-green' : 'bg-cream border-cream-dark text-soft-gray hover:bg-cream-dark'}`}
                    >
                      {diet}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-1">Daily water goal (Liters)</label>
                <div className="flex items-center gap-4">
                  <input 
                    type="range" 
                    min="1" 
                    max="4" 
                    step="0.5"
                    value={formData.waterIntakeGoal} 
                    onChange={(e) => updateField('waterIntakeGoal', parseFloat(e.target.value))}
                    className="w-full accent-earth-green"
                  />
                  <span className="font-mono font-bold text-earth-green text-sm shrink-0 w-10">
                    {formData.waterIntakeGoal}L
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-1.5">Any known allergies / sensitivities?</label>
                <div className="flex flex-wrap gap-1">
                  {["Gluten", "Lactose", "Nuts", "Soy", "None"].map((allergy) => {
                    const isSelected = formData.allergies.includes(allergy);
                    return (
                      <button
                        type="button"
                        key={allergy}
                        onClick={() => {
                          if (allergy === "None") {
                            updateField('allergies', []);
                          } else {
                            toggleArrayItem('allergies', allergy);
                          }
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${isSelected ? 'bg-rose text-warm-white border-rose' : 'bg-cream border-cream-dark text-soft-gray hover:bg-cream-dark'}`}
                      >
                        {allergy}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Health conditions multi-select */}
          {step === 4 && (
            <div className="animate-fade-in space-y-4">
              <h2 className="font-serif font-bold text-2xl text-earth-green mb-1">
                Any health conditions we should know?
              </h2>
              <p className="text-xs text-soft-gray font-light mb-6">
                Your private logs help the AI filter out recipes or movements that irritate these conditions.
              </p>

              <div className="flex flex-wrap gap-1.5 max-h-[220px] overflow-y-auto pr-1">
                {conditionOptions.map((cond) => {
                  const isSelected = formData.conditions.includes(cond);
                  return (
                    <button
                      type="button"
                      key={cond}
                      onClick={() => toggleArrayItem('conditions', cond)}
                      className={`px-4 py-2 text-xs font-semibold border rounded-xl transition-all flex items-center gap-1.5 ${isSelected ? 'bg-earth-green text-warm-white border-earth-green' : 'bg-cream border-cream-dark text-soft-gray hover:bg-cream-dark'}`}
                    >
                      <span>{cond}</span>
                      {isSelected && <Check className="w-3 h-3 text-gold" />}
                    </button>
                  );
                })}
              </div>
              <p className="text-[10px] text-soft-gray font-mono italic">
                * Kept secure and local. You can deselect anything later in setting profiles.
              </p>
            </div>
          )}

          {/* STEP 5: Goals selecting cards */}
          {step === 5 && (
            <div className="animate-fade-in space-y-4">
              <h2 className="font-serif font-bold text-2xl text-earth-green mb-1">
                Configure your key targets
              </h2>
              <p className="text-xs text-soft-gray font-light mb-4">
                What do you want to work towards during this process?
              </p>

              <div className="grid grid-cols-2 gap-2 max-h-[230px] overflow-y-auto pr-1">
                {goalOptions.map((goal) => {
                  const isSelected = formData.goals.includes(goal.title);
                  return (
                    <button
                      type="button"
                      key={goal.title}
                      onClick={() => toggleArrayItem('goals', goal.title)}
                      className={`text-left p-2.5 rounded-xl border transition-all flex flex-col justify-between h-[85px] ${isSelected ? 'border-earth-green bg-earth-green-pale' : 'bg-cream border-cream-dark hover:bg-cream/80'}`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="text-lg">{goal.icon}</span>
                        {isSelected && <Check className="w-3 h-3 text-earth-green" />}
                      </div>
                      <div>
                        <h4 className="text-[11px] font-bold text-[#1C1C1C] leading-none">{goal.title}</h4>
                        <p className="text-[9px] text-soft-gray leading-tight mt-0.5 mt-1 truncate max-w-full">{goal.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 6: Mental recharge selectors */}
          {step === 6 && (
            <div className="animate-fade-in space-y-4">
              <h2 className="font-serif font-bold text-2xl text-earth-green mb-1">
                Mental Recharge Preference
              </h2>
              <p className="text-xs text-soft-gray font-light mb-6">
                How do you clear negative stress space?
              </p>

              <div className="space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {wellnessStyles.map((style) => {
                    const isSelected = formData.wellnessStyle.includes(style);
                    return (
                      <button
                        type="button"
                        key={style}
                        onClick={() => toggleArrayItem('wellnessStyle', style)}
                        className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all ${isSelected ? 'bg-earth-green text-warm-white border-earth-green' : 'bg-cream border-cream-dark text-soft-gray hover:bg-cream-dark'}`}
                      >
                        {style}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 7: Self-Care Habits */}
          {step === 7 && (
            <div className="animate-fade-in space-y-4">
              <h2 className="font-serif font-bold text-2xl text-earth-green mb-1">
                Body & Self-Care Audit
              </h2>
              <p className="text-xs text-soft-gray font-light mb-6">
                Tell us about your current morning or grooming habits.
              </p>

              <div className="space-y-2">
                {selfCarehabits.map((habit) => {
                  const isSelected = formData.bodyCareHabits.includes(habit);
                  return (
                    <button
                      type="button"
                      key={habit}
                      onClick={() => toggleArrayItem('bodyCareHabits', habit)}
                      className={`w-full text-left p-3 border rounded-xl text-xs font-light transition-all flex items-center justify-between ${isSelected ? 'border-earth-green bg-earth-green-pale text-earth-green font-medium' : 'bg-cream border-cream-dark text-soft-gray hover:bg-cream/80'}`}
                      style={{ contentVisibility: 'auto' }}
                    >
                      <span className="max-w-[85%]">{habit}</span>
                      <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${isSelected ? 'border-earth-green bg-earth-green text-warm-white' : 'border-cream-dark bg-warm-white'}`}>
                        {isSelected && <Check className="w-2.5 h-2.5" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 8: Eco Commitment */}
          {step === 8 && (
            <div className="animate-fade-in space-y-4">
              <h2 className="font-serif font-bold text-2xl text-earth-green mb-1">
                Planetary Eco Aligned Habits
              </h2>
              <p className="text-xs text-soft-gray font-light mb-6">
                How deeply are you focused on environmental mindfulness?
              </p>

              <div className="bg-cream/40 p-4 border border-cream-dark rounded-xl space-y-3 mb-4">
                <label className="block text-[10px] font-bold font-mono uppercase text-light-brown">Commitment Rating (1-5)</label>
                <div className="flex justify-between items-center px-2">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <button
                      type="button"
                      key={val}
                      onClick={() => updateField('ecoCommitment', val)}
                      className={`w-9 h-9 rounded-full font-mono font-bold text-xs border flex items-center justify-center transition-all ${formData.ecoCommitment === val ? 'bg-earth-green text-warm-white border-earth-green scale-110' : 'bg-cream border-cream-dark text-soft-gray hover:bg-cream-dark'}`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
                <div className="flex justify-between text-[9px] text-[#8C8C8C] font-semibold uppercase px-1">
                  <span>Getting Started</span>
                  <span>Deeply Mindful</span>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-2">Sustainable Interests</label>
                <div className="flex flex-wrap gap-1.5">
                  {interestOptions.map((opt) => {
                    const isSelected = formData.ecoInterests.includes(opt);
                    return (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => toggleArrayItem('ecoInterests', opt)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${isSelected ? 'bg-earth-green-light text-warm-white border-earth-green-light' : 'bg-cream border-cream-dark text-soft-gray hover:bg-cream-dark'}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 9: Journey Choosing Duration */}
          {step === 9 && (
            <div className="animate-fade-in space-y-4">
              <h2 className="font-serif font-bold text-2xl text-earth-green mb-1 text-center">
                Select Your Commitment
              </h2>
              <p className="text-xs text-soft-gray font-light text-center mb-6">
                How long is your journey? You can easily transition later.
              </p>

              <div className="space-y-3">
                {[
                  { id: '1-week', title: '1 Week: Starter Trial', desc: 'Minimal commitments, quick somatic wins.', icon: '🌱' },
                  { id: '1-month', title: '1 Month: Foundations', desc: 'Real molecular habit cycle. Recommended.', isPopular: true, icon: '🌿' },
                  { id: '3-months', title: '3 Months: Harmony', desc: 'Complete long-term gut & stress transformation.', icon: '🌳' }
                ].map((durationOpt) => {
                  const isSelected = formData.journeyDuration === durationOpt.id;
                  return (
                    <button
                      type="button"
                      key={durationOpt.id}
                      onClick={() => updateField('journeyDuration', durationOpt.id)}
                      className={`w-full text-left p-3.5 border rounded-xl relative transition-all flex items-start gap-3 ${isSelected ? 'border-earth-green bg-earth-green-pale' : 'bg-cream border-cream-dark hover:bg-cream-dark'}`}
                      style={{ contentVisibility: 'auto' }}
                    >
                      {durationOpt.isPopular && (
                        <span className="absolute -top-2.5 right-4 bg-gold text-warm-white text-[8px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded-full shadow-xs">
                          Popular
                        </span>
                      )}
                      
                      <span className="text-2xl mt-0.5 select-none">{durationOpt.icon}</span>
                      
                      <div>
                        <h4 className="font-serif font-bold text-earth-green text-sm">{durationOpt.title}</h4>
                        <p className="text-[11px] text-soft-gray font-light mt-1">{durationOpt.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Navigation Buttons Row */}
      <div className="flex items-center justify-between border-t border-cream-dark pt-5">
        <button
          type="button"
          onClick={handleBack}
          disabled={step === 1}
          className={`flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-full border border-cream-dark hover:bg-cream transition-all ${step === 1 ? 'opacity-30 pointer-events-none' : 'text-soft-gray'}`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="bg-earth-green hover:bg-earth-green-light text-warm-white flex items-center gap-1.5 text-xs font-semibold px-5 py-2.5 rounded-full hover:scale-105 active:scale-95 shadow-md transition-all"
        >
          <span>{step === 9 ? 'Complete Setup' : 'Continue'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
}
