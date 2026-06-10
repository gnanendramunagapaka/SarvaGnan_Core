import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, Compass, Sparkles } from 'lucide-react';

interface LoginProps {
  onLogin: (name: string) => void;
  onGoToSignup: () => void;
}

export function LoginPage({ onLogin, onGoToSignup }: LoginProps) {
  const [name, setName] = useState('Priya');
  const [email, setEmail] = useState('priya@gmail.com');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(name || 'Priya');
  };

  return (
    <div className="w-full max-w-md mx-auto min-h-screen bg-cream flex flex-col justify-center px-6 py-8 animate-fade-in">
      <div className="bg-warm-white border border-cream-dark shadow-lg rounded-2xl p-6 py-8 relative">
        
        <div className="text-center mb-6">
          <span className="text-3xl">🧘</span>
          <h2 className="font-serif font-bold text-3xl text-earth-green leading-none mt-2">
            Welcome Back
          </h2>
          <p className="text-xs text-soft-gray mt-1.5 font-light">
            Enter your credentials to align your lifestyle guide.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-1">Your Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-4 h-4 text-soft-gray" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Priya"
                className="w-full text-xs bg-cream border border-cream-dark focus:border-earth-green rounded-xl p-3 pl-9 outline-none font-sans"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-soft-gray" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="priya@example.com"
                className="w-full text-xs bg-cream border border-cream-dark focus:border-earth-green rounded-xl p-3 pl-9 outline-none font-sans"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-1">Secure Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-soft-gray" />
              <input
                type="password"
                defaultValue="password123"
                className="w-full text-xs bg-cream border border-cream-dark focus:border-earth-green rounded-xl p-3 pl-9 outline-none font-mono"
              />
            </div>
          </div>

          <button
            type="submit"
            id="login-submit-btn"
            className="w-full bg-earth-green hover:bg-earth-green-light text-warm-white py-3 rounded-full flex items-center justify-center gap-1.5 font-semibold text-xs shadow-md hover:scale-105 active:scale-95 transition-all"
          >
            <span>Access SarvaGnan Guide</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="text-center mt-6 border-t border-cream-dark/50 pt-4">
          <p className="text-[11px] text-soft-gray">
            New to organic wisdom?{' '}
            <button
              id="goto-signup-btn"
              onClick={onGoToSignup}
              className="text-earth-green font-bold hover:underline"
            >
              Begin Your Onboarding
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}

interface SignupProps {
  onSignup: () => void;
  onGoToLogin: () => void;
}

export function SignupPage({ onSignup, onGoToLogin }: SignupProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSignup();
  };

  return (
    <div className="w-full max-w-md mx-auto min-h-screen bg-cream flex flex-col justify-center px-6 py-8 animate-fade-in">
      <div className="bg-warm-white border border-cream-dark shadow-lg rounded-2xl p-6 py-8">
        
        <div className="text-center mb-6">
          <span className="text-3xl">🌱</span>
          <h2 className="font-serif font-bold text-3xl text-earth-green leading-none mt-2">
            Create Account
          </h2>
          <p className="text-xs text-soft-gray mt-1.5 font-light">
            Join the collective of natural, eco-conscious wellness.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-4 h-4 text-soft-gray" />
              <input
                type="text"
                placeholder="Priya Nair"
                defaultValue="Priya"
                className="w-full text-xs bg-cream border border-cream-dark focus:border-earth-green rounded-xl p-3 pl-9 outline-none font-sans"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-soft-gray" />
              <input
                type="email"
                placeholder="priyanair@example.com"
                className="w-full text-xs bg-cream border border-cream-dark focus:border-earth-green rounded-xl p-3 pl-9 outline-none font-sans"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold font-mono uppercase text-light-brown mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-soft-gray" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full text-xs bg-cream border border-cream-dark focus:border-earth-green rounded-xl p-3 pl-9 outline-none font-mono"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            id="signup-submit-btn"
            className="w-full bg-earth-green hover:bg-earth-green-light text-warm-white py-3 rounded-full flex items-center justify-center gap-1.5 font-semibold text-xs shadow-md hover:scale-105 active:scale-95 transition-all"
          >
            <span>Register & Start Assessment</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="text-center mt-6 border-t border-cream-dark/50 pt-4">
          <p className="text-[11px] text-soft-gray">
            Registered previously?{' '}
            <button
              id="goto-login-btn"
              onClick={onGoToLogin}
              className="text-earth-green font-bold hover:underline"
            >
              Sign In Instead
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}

interface WelcomeProps {
  name: string;
  onNext: () => void;
}

export function WelcomeScreen({ name, onNext }: WelcomeProps) {
  return (
    <div className="w-full max-w-md mx-auto min-h-screen bg-gradient-to-br from-[#3D6B4F] to-[#1E3829] flex flex-col justify-center items-center px-6 text-center animate-fade-in">
      
      <div className="w-16 h-16 bg-gold/10 rounded-full border border-gold/30 flex items-center justify-center mb-5 animate-pulse">
        <Sparkles className="w-8 h-8 text-gold" />
      </div>

      <h1 className="font-serif font-light text-warm-white leading-none text-4xl">
        Namaste, <span className="font-normal font-serif text-gold italic">{name}</span> 🙏
      </h1>
      
      <p className="text-xs text-warm-white/70 font-light mt-4 leading-relaxed max-w-xs">
        Let&apos;s map out your unique gut profile, stress rhythm, and chemical tolerances. Your days are about to become highly aligned.
      </p>

      <button
        id="welcome-cta-btn"
        onClick={onNext}
        className="mt-8 bg-warm-white text-earth-green hover:bg-cream border border-earth-green-pale py-3.5 px-8 rounded-full flex items-center gap-2 font-semibold text-xs shadow-md hover:scale-105 active:scale-95 transition-all"
      >
        <span>Start Onboarding Review</span>
        <ArrowRight className="w-4 h-4 stroke-[2]" />
      </button>

    </div>
  );
}
