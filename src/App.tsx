import React, { useState } from 'react';
import { 
  Sparkles, 
  Flame, 
  Moon, 
  GlassWater, 
  Compass, 
  ChevronRight, 
  CornerDownRight, 
  Unlock, 
  Lock, 
  Check, 
  CheckCircle,
  TrendingUp,
  Brain,
  MessageSquare
} from 'lucide-react';

import { UserOnboarding, DailyPlan, DailyReflection, DomainScore, CoachMessage, Task } from './types';
import { 
  INITIAL_USER, 
  MOCK_INSIGHTS, 
  MOCK_DAILY_PLAN_DAY_7, 
  MOCK_YESTERDAY_SCORE, 
  MOCK_WEEKLY_PROGRESS, 
  MOCK_COACH_MEMORIES, 
  INITIAL_COACH_MESSAGES 
} from './mock/data';

// Modular UI files we created
import LandingPage from './components/onboarding/LandingPage';
import { LoginPage, SignupPage, WelcomeScreen } from './components/onboarding/AuthPages';
import OnboardingWizard from './components/onboarding/OnboardingWizard';
import BreathingOrb from './components/mental/BreathingOrb';
import Header from './components/layout/Header';
import BottomNav from './components/layout/BottomNav';
import WellnessRing from './components/charts/WellnessRing';
import FocusCard from './components/cards/FocusCard';
import InsightCard from './components/cards/InsightCard';
import TaskCard from './components/cards/TaskCard';
import MetricCard from './components/cards/MetricCard';
import FloatingCoach from './components/layout/FloatingCoach';
import CoachScreen from './components/coach/CoachScreen';
import ProgressPage from './components/progress/ProgressPage';
import ProfilePage from './components/profile/ProfilePage';
import ReflectionScreen from './components/reflection/ReflectionScreen';

export default function App() {
  // Screen Router States
  const [activeScreen, setActiveScreen] = useState<'landing' | 'login' | 'signup' | 'welcome' | 'onboarding' | 'analyzing' | 'reveal' | 'app'>('landing');
  const [activeTab, setActiveTab] = useState<'home' | 'today' | 'reflect' | 'progress' | 'profile'>('home');

  // Main somatic user states
  const [user, setUser] = useState<UserOnboarding>(INITIAL_USER);
  const [plan, setPlan] = useState<DailyPlan>(MOCK_DAILY_PLAN_DAY_7);
  const [streak, setStreak] = useState(7);
  const [yesterdayScore, setYesterdayScore] = useState<DomainScore>(MOCK_YESTERDAY_SCORE);
  const [reflectionSubmitted, setReflectionSubmitted] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);

  // Floating Coach State
  const [coachOpen, setCoachOpen] = useState(false);
  const [coachMessages, setCoachMessages] = useState<CoachMessage[]>(INITIAL_COACH_MESSAGES);

  // Derived state properties
  const uncompletedTasksCount = plan.tasks.filter(t => !t.completed).length;
  const planCompletedFraction = plan.tasks.length > 0 
    ? Math.round((plan.tasks.filter(t => t.completed).length / plan.tasks.length) * 100)
    : 0;

  // Onboarding completion triggers
  const handleOnboardingComplete = (data: UserOnboarding) => {
    setUser(data);
    setActiveScreen('analyzing');
  };

  const handleAnalysisComplete = () => {
    setActiveScreen('reveal');
  };

  // Task selection events
  const handleToggleTaskComplete = (taskId: string) => {
    setPlan((prev) => {
      const updatedTasks = prev.tasks.map((task) => {
        if (task.id === taskId) {
          return { ...task, completed: !task.completed };
        }
        return task;
      });
      return { ...prev, tasks: updatedTasks };
    });
  };

  const handleSelectAlternative = (taskId: string, altTitle: string) => {
    setPlan((prev) => {
      const updatedTasks = prev.tasks.map((task) => {
        if (task.id === taskId) {
          return { ...task, selectedAlternative: altTitle, completed: true };
        }
        return task;
      });
      return { ...prev, tasks: updatedTasks };
    });
  };

  const handleCustomAlternativeSubmit = (taskId: string, customText: string) => {
    setPlan((prev) => {
      const updatedTasks = prev.tasks.map((task) => {
        if (task.id === taskId) {
          return { ...task, selectedAlternative: `Custom log: "${customText}"`, completed: true };
        }
        return task;
      });
      return { ...prev, tasks: updatedTasks };
    });
  };

  // Coaching conversational simulation engine (uses mapped goals)
  const handleCoachSendMessage = (text: string) => {
    const userMsg: CoachMessage = {
      id: `user-msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toISOString()
    };

    setCoachMessages((prev) => [...prev, userMsg]);

    // Delay response 900ms to mimic natural AI thoughtfulness
    setTimeout(() => {
      let aiResponseText = "Namaste, Priya. I have aligned your notes. Let's focus on gentle breathing blocks today.";
      
      const textLower = text.toLowerCase();
      if (textLower.includes('moong') || textLower.includes('cheela') || textLower.includes('breakfast')) {
        aiResponseText = "Moong dal cheela is specifically selected for your gut profile. It provides a hypoallergenic, easily digestible protein source high in dietary fiber that is gentle on PCOS glucose metabolism.";
      } else if (textLower.includes('bloated') || textLower.includes('constipation') || textLower.includes('stomach')) {
        aiResponseText = "For immediate relief from bloating, take a seat in Vajrasana (Diamond pose) for 5-10 minutes. Alternatively, we suggest sipping warm cumin-fennel digestif tea. Let's ease up on raw fibers for tonight.";
      } else if (textLower.includes('walk') || textLower.includes('alternatives')) {
        aiResponseText = "If you're unable to complete your 15-minute lunchtime stroll, we can substitute a 10-minute Vajrasana seat post-dinner, or complete 3 rounds of gentle cat-cow stretching right at your desk.";
      } else if (textLower.includes('vata') || textLower.includes('imbalance')) {
        aiResponseText = "Vata imbalance often manifests as gas, dry skin tightness, constipation, and a restless scatter in the mind. Soothing warm ghee, warm sesame scalp rubs, and candlelit breathing soothe this energy.";
      }

      const aiMsg: CoachMessage = {
        id: `ai-msg-${Date.now()}`,
        sender: 'ai',
        text: aiResponseText,
        timestamp: new Date().toISOString()
      };

      setCoachMessages((prev) => [...prev, aiMsg]);
    }, 900);
  };

  // Reflection submissions
  const handleReflectionSubmit = (reflection: DailyReflection) => {
    setReflectionSubmitted(true);
    setStreak((prev) => prev + 1);

    // Formulate a beautiful feedback score based on completed tasks
    const completedCount = plan.tasks.filter((t) => t.completed).length;
    const factor = completedCount / plan.tasks.length;
    
    const overallScore = Math.min(100, Math.round(70 + factor * 30));
    const foodScore = Math.min(100, Math.round(65 + (reflection.waterDrank / user.waterIntakeGoal) * 20 + factor * 15));
    
    setYesterdayScore({
      food: foodScore,
      bodyCare: Math.min(100, Math.round(60 + factor * 40)),
      physical: Math.min(100, Math.round(55 + (reflection.energy / 10) * 20 + factor * 25)),
      mental: Math.min(100, Math.round(50 + (reflection.sleepQuality / 5) * 30 + factor * 20)),
      eco: Math.min(100, Math.round(70 + factor * 30)),
      overall: overallScore
    });

    setShowFeedbackModal(true);
  };

  const handleResetassessment = () => {
    setActiveScreen('landing');
    setPlan(MOCK_DAILY_PLAN_DAY_7);
    setReflectionSubmitted(false);
  };

  return (
    <div className="w-full min-h-screen bg-cream md:bg-[#F2EDE3]/50 flex items-center justify-center font-sans relative">
      
      {/* Visual background wrapper mimicking premium viewport frames */}
      <div className="w-full max-w-md min-h-screen bg-cream shadow-2xl relative overflow-x-hidden md:rounded-3xl md:my-6 md:min-h-[840px] md:border md:border-cream-dark flex flex-col">
        
        {/* LANDING PAGE ROUTE */}
        {activeScreen === 'landing' && (
          <LandingPage 
            onStart={() => setActiveScreen('signup')}
            onLogin={() => setActiveScreen('login')}
          />
        )}

        {/* AUTH ROUTES */}
        {activeScreen === 'login' && (
          <LoginPage 
            onLogin={(name) => {
              setUser({...user, name});
              setActiveScreen('app');
              setActiveTab('home');
            }}
            onGoToSignup={() => setActiveScreen('signup')}
          />
        )}

        {activeScreen === 'signup' && (
          <SignupPage 
            onSignup={() => setActiveScreen('welcome')}
            onGoToLogin={() => setActiveScreen('login')}
          />
        )}

        {activeScreen === 'welcome' && (
          <WelcomeScreen 
            name={user.name}
            onNext={() => setActiveScreen('onboarding')}
          />
        )}

        {/* ONBOARDING WIZARD */}
        {activeScreen === 'onboarding' && (
          <div className="py-8 px-4 flex items-center justify-center flex-grow">
            <OnboardingWizard 
              initialUser={user} 
              onComplete={handleOnboardingComplete} 
            />
          </div>
        )}

        {/* AI BREATHING ASSESSMENT ORB SCREEN */}
        {activeScreen === 'analyzing' && (
          <div className="flex-grow flex items-center justify-center p-4">
            <BreathingOrb onComplete={handleAnalysisComplete} />
          </div>
        )}

        {/* FIRST JOURNEY REVEAL SCREEN */}
        {activeScreen === 'reveal' && (
          <div className="flex-grow flex flex-col justify-center items-center px-6 py-12 text-center animate-fade-in bg-warm-white">
            <div className="w-16 h-16 bg-earth-green-pale rounded-full border border-earth-green/15 flex items-center justify-center mb-6">
              <Check className="w-8 h-8 text-earth-green" />
            </div>

            <h2 className="font-serif font-bold text-3xl text-earth-green leading-none">
              Your Day 1 Foundations
            </h2>
            <p className="text-sm italic font-serif text-light-brown mt-1.5">
              Gut & Stress Alignment
            </p>

            <div className="my-8 bg-cream/40 border border-cream-dark p-5 rounded-2xl w-full text-left space-y-3.5">
              <h4 className="text-[10px] font-mono tracking-widest font-bold uppercase text-soft-gray mb-1">
                Journey Baseline Mapped
              </h4>
              
              <div className="flex items-center gap-2 text-xs">
                <CheckCircle className="w-4 h-4 text-earth-green" />
                <span>Primary diet: <strong>Vegetarian &bull; Gluten friendly</strong></span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <CheckCircle className="w-4 h-4 text-earth-green" />
                <span>Path target: <strong>PCOS / Constipation relieving</strong></span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <CheckCircle className="w-4 h-4 text-earth-green" />
                <span>Focus: <strong>Stress reduction + calming vata mind logs</strong></span>
              </div>
            </div>

            <button
              id="reveal-cta-btn"
              onClick={() => {
                setActiveScreen('app');
                setActiveTab('home');
              }}
              className="w-full bg-earth-green hover:bg-earth-green-light text-warm-white py-3.5 rounded-full font-semibold text-xs shadow-md hover:scale-105 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
            >
              <span>Explore Day 1 Planner</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* MAIN APP ROUTE WITH HEADERS & TABS */}
        {activeScreen === 'app' && (
          <div className="flex-grow flex flex-col min-h-screen pb-20 justify-start relative">
            
            {/* Common organic app header */}
            <Header 
              user={user} 
              day={plan.day} 
              phase={plan.phase}
              onProfileClick={() => setActiveTab('profile')}
            />

            {/* TAB CONTENT SWITCHER */}
            <main className="flex-grow">
              
              {/* TAB 1: HOME DASHBOARD */}
              {activeTab === 'home' && (
                <div className="p-4 space-y-5 animate-fade-in max-w-md mx-auto">
                  
                  {/* Greeting & Quick Summary */}
                  <div className="bg-gradient-to-tr from-warm-white to-cream border border-cream-dark rounded-2xl p-4 shadow-xs flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-mono font-bold text-light-brown">
                        Today's Overview
                      </span>
                      <h3 className="font-serif font-bold text-lg text-earth-green leading-snug mt-0.5">
                        {planCompletedFraction}% Plan Completed
                      </h3>
                      <p className="text-[11px] text-[#8C8C8C] font-mono mt-1 font-semibold">
                        {plan.tasks.filter(t => t.completed).length} / {plan.tasks.length} Habits Logged
                      </p>
                    </div>

                    <div className="h-14 w-14 rounded-full border border-cream-dark bg-warm-white flex items-center justify-center shadow-xs">
                      <span className="font-mono font-bold text-earth-green font-semibold text-sm">
                        {planCompletedFraction}%
                      </span>
                    </div>
                  </div>

                  {/* Wellness scoring ring */}
                  <div className="bg-warm-white border border-cream-dark rounded-2xl p-5 shadow-xs flex flex-col items-center justify-center text-center">
                    <WellnessRing score={yesterdayScore.overall} label="Daily balance score" />
                  </div>

                  {/* Focus Card CTA highlight */}
                  <FocusCard 
                    task={plan.focusedTask} 
                    onGoToToday={() => setActiveTab('today')} 
                  />

                  {/* Compact Quick-Metric Cards row */}
                  <div className="grid grid-cols-2 gap-3">
                    <MetricCard 
                      icon={Flame}
                      title="Streak Consistency Log"
                      value={`${streak} Days`}
                      subtitle="Gut healing compounding"
                      colorClass="bg-orange-500/10 text-orange-500"
                      onClick={() => setActiveTab('progress')}
                    />
                    <MetricCard 
                      icon="💧"
                      title="Average Hydration"
                      value={`${user.waterIntakeGoal} Liters`}
                      subtitle="Water intake threshold"
                      colorClass="bg-blue-soft/10 text-blue-soft"
                      onClick={() => setActiveTab('progress')}
                    />
                  </div>

                  {/* Gemini AI Observations highlight */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold font-mono uppercase text-light-brown px-1">
                      Adaptive AI Insights
                    </h3>
                    <div className="space-y-3">
                      {MOCK_INSIGHTS.map((insight) => (
                        <InsightCard key={insight.id} insight={insight} />
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* TAB 2: TODAY'S PLANNER */}
              {activeTab === 'today' && (
                <div className="p-4 space-y-5 animate-fade-in max-w-md mx-auto">
                  <div className="flex justify-between items-center px-1">
                    <div>
                      <h2 className="font-serif font-bold text-2xl text-earth-green">
                        Today's Plan
                      </h2>
                      <p className="text-xs text-soft-gray font-light">
                        {plan.phase} &bull; <span className="font-mono text-gold font-bold">Day {plan.day}</span>
                      </p>
                    </div>

                    <div className="bg-earth-green-pale text-earth-green rounded-full px-3 py-1 font-mono text-xs font-bold">
                      {planCompletedFraction}% Done
                    </div>
                  </div>

                  {/* Collapsible domain lists */}
                  <div className="space-y-4">
                    {['food', 'body-care', 'physical', 'mental', 'eco'].map((domain) => {
                      const domainTasks = plan.tasks.filter((t) => t.domain === domain);
                      const domainIcons: { [key: string]: string } = {
                        'food': '🌾 Food & Nutrition',
                        'body-care': '🧴 Self & Body Care',
                        'physical': '🏃 Physical Wellness',
                        'mental': '🧘 Mind & Rest Space',
                        'eco': '🌍 Eco Conscious Living'
                      };

                      if (domainTasks.length === 0) return null;

                      return (
                        <div key={domain} className="space-y-2">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#8C8C8C] block px-1">
                            {domainIcons[domain]}
                          </span>
                          <div className="space-y-2.5">
                            {domainTasks.map((task) => (
                              <TaskCard
                                key={task.id}
                                task={task}
                                onToggleComplete={() => handleToggleTaskComplete(task.id)}
                                onSelectAlternative={(altTitle) => handleSelectAlternative(task.id, altTitle)}
                                onCustomAlternativeSubmit={(text) => handleCustomAlternativeSubmit(task.id, text)}
                              />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Lock indicators before submitted daily analysis */}
                  {!reflectionSubmitted ? (
                    <div className="bg-cream-dark p-4 border border-cream-dark rounded-xl text-center space-y-2.5">
                      <Lock className="w-5 h-5 text-[#8C8C8C] mx-auto" />
                      <h4 className="font-serif font-medium text-sm text-[#1C1C1C]">
                        Tomorrow reveals itself post reflection
                      </h4>
                      <p className="text-[11px] text-[#8C8C8C]">
                        To sustain accountability, plan tomorrow only after auditing today.
                      </p>
                      <button
                        id="today-go-reflect-btn"
                        onClick={() => setActiveTab('reflect')}
                        className="bg-earth-green text-warm-white text-[11px] font-semibold rounded-full px-4 py-2 hover:bg-earth-green-light"
                      >
                        Complete Today's Reflection
                      </button>
                    </div>
                  ) : (
                    <div className="bg-earth-green-pale border border-earth-green/10 p-4 rounded-xl text-center space-y-2">
                      <Unlock className="w-5 h-5 text-earth-green mx-auto" />
                      <h4 className="font-serif font-bold text-earth-green text-sm">
                        Tomorrow&apos;s Vector is Unlocked!
                      </h4>
                      <p className="text-[10px] text-soft-gray">
                        We have incorporated your logs. Look at the home insights block for updates.
                      </p>
                    </div>
                  )}

                </div>
              )}

              {/* TAB 3: DAILY REFLECTION WINDOW */}
              {activeTab === 'reflect' && (
                <div className="p-4 max-w-md mx-auto">
                  {!reflectionSubmitted ? (
                    <ReflectionScreen 
                      plan={plan} 
                      onSubmit={handleReflectionSubmit} 
                    />
                  ) : (
                    <div className="text-center py-12 px-6 bg-warm-white rounded-2xl border border-cream-dark shadow-xs space-y-6 animate-fade-in mb-12">
                      <div className="w-16 h-16 bg-earth-green-pale rounded-full border border-earth-green/10 flex items-center justify-center mx-auto">
                        <Check className="w-8 h-8 text-earth-green" />
                      </div>
                      
                      <div>
                        <h3 className="font-serif font-bold text-2xl text-earth-green leading-none">
                          Reflection Mapped ✨
                        </h3>
                        <p className="text-xs text-soft-gray mt-2 leading-relaxed">
                          Your biological balance score was calculated. Tomorrow&apos;s adaptive practices are locked into place.
                        </p>
                      </div>

                      <div className="bg-cream/40 border border-cream-dark p-4 rounded-xl text-left">
                        <span className="text-[10px] font-mono font-bold text-light-brown uppercase tracking-wider block mb-2">
                          Calculated score ratings
                        </span>
                        <div className="flex justify-around items-center">
                          <div className="text-center">
                            <span className="font-mono text-xl font-bold text-earth-green block">
                              {yesterdayScore.overall}
                            </span>
                            <span className="text-[9px] text-[#8C8C8C] uppercase font-mono">Overall</span>
                          </div>
                          <div className="border-l border-cream-dark h-8" />
                          <div className="text-center">
                            <span className="font-mono text-xl font-bold text-earth-green block">
                              {yesterdayScore.food}
                            </span>
                            <span className="text-[9px] text-[#8C8C8C] uppercase font-mono">Nutrition</span>
                          </div>
                          <div className="border-l border-cream-dark h-8" />
                          <div className="text-center">
                            <span className="font-mono text-xl font-bold text-earth-green block">
                              {yesterdayScore.mental}
                            </span>
                            <span className="text-[9px] text-[#8C8C8C] uppercase font-mono">Mind</span>
                          </div>
                        </div>
                      </div>

                      <button
                        id="reflect-done-return-cta"
                        onClick={() => setActiveTab('home')}
                        className="w-full bg-earth-green hover:bg-earth-green-light text-warm-white py-3 rounded-full font-semibold text-xs transition-colors"
                      >
                        Return to Dashboard
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: PROGRESS OVERVIEWS & WEEKLY CHARTS */}
              {activeTab === 'progress' && (
                <ProgressPage 
                  weeklyData={MOCK_WEEKLY_PROGRESS} 
                  score={yesterdayScore} 
                  streak={streak}
                />
              )}

              {/* TAB 5: PROFILE SETTINGS */}
              {activeTab === 'profile' && (
                <ProfilePage 
                  user={user} 
                  onResetAll={handleResetassessment} 
                  onUpdateUser={(updated) => setUser(updated)}
                />
              )}

            </main>

            {/* Persistent bottom mobile-tab layout bar */}
            <BottomNav 
              activeTab={activeTab} 
              setActiveTab={setActiveTab} 
              needsReflection={!reflectionSubmitted}
              uncompletedTasksCount={uncompletedTasksCount}
            />

            {/* PERSISTENT FLOATING AI COACH ACCESSIBILITY TOGGLE */}
            <FloatingCoach 
              onClick={() => setCoachOpen(true)} 
              isOpen={coachOpen} 
            />

            {/* Coach Full Screen Sheet Overlay */}
            {coachOpen && (
              <div className="absolute inset-0 z-50 bg-[#1C1C1C]/15 backdrop-blur-xs flex flex-col justify-end">
                <div className="p-4 w-full">
                  <CoachScreen
                    messages={coachMessages}
                    memories={MOCK_COACH_MEMORIES}
                    onSendMessage={handleCoachSendMessage}
                    onClose={() => setCoachOpen(false)}
                  />
                </div>
              </div>
            )}

            {/* AI Calculation Feedback scores modal pop-ups */}
            {showFeedbackModal && (
              <div className="fixed inset-0 z-50 bg-[#1A1A1A]/40 backdrop-blur-xs flex items-center justify-center p-4">
                <div className="bg-warm-white border border-cream-dark w-full max-w-sm rounded-2xl p-5 shadow-2xl relative text-center space-y-4 animate-scale-up">
                  <span className="text-3xl filter drop-shadow">✨</span>
                  
                  <div>
                    <h3 className="font-serif font-bold text-xl text-earth-green leading-none">
                      Daily Wisdom Recalibrated
                    </h3>
                    <p className="text-xs text-soft-gray mt-1 font-light leading-relaxed">
                      We analyzed Day 7. Here is your adaptive bio feedback score:
                    </p>
                  </div>

                  <div className="h-24 w-24 rounded-full border-4 border-earth-green bg-earth-green-pale flex items-center justify-center mx-auto shadow-inner">
                    <span className="font-mono text-2xl font-bold font-semibold text-earth-green">
                      {yesterdayScore.overall}
                    </span>
                  </div>

                  <p className="text-xs text-soft-gray leading-normal italic font-serif max-w-xs mx-auto">
                    &ldquo;Strong food and nutrition day. Your fiber intake was excellent. Swapping yoga for breathwork was a wise choice—your stress recovers on rest days.&rdquo;
                  </p>

                  <button
                    id="feedback-close-modal-btn"
                    onClick={() => {
                      setShowFeedbackModal(false);
                      setActiveTab('home');
                    }}
                    className="w-full bg-earth-green hover:bg-earth-green-light text-warm-white py-2.5 rounded-full font-semibold text-xs hover:scale-105 transition-all"
                  >
                    Load Tomorrow&apos;s Foundations Plan
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
