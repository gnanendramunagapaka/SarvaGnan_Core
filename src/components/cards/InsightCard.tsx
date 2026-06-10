import React from 'react';
import { Sparkles, Brain, Moon, HeartCrack } from 'lucide-react';
import { AIInsight } from '../../types';

interface InsightCardProps {
  key?: string | number;
  insight: AIInsight;
}

export default function InsightCard({ insight }: InsightCardProps) {
  const getIcon = (category: string) => {
    switch (category) {
      case 'gut':
        return <Brain className="w-4 h-4 text-earth-green" />;
      case 'sleep':
        return <Moon className="w-4 h-4 text-blue-soft" />;
      case 'stress':
        return <HeartCrack className="w-4 h-4 text-rose" />;
      default:
        return <Sparkles className="w-4 h-4 text-gold" />;
    }
  };

  const getBadgeStyle = (category: string) => {
    switch (category) {
      case 'gut':
        return 'bg-earth-green-pale text-earth-green border-earth-green/10';
      case 'sleep':
        return 'bg-blue-soft/10 text-blue-soft border-blue-soft/10';
      case 'stress':
        return 'bg-rose/10 text-rose border-rose/10';
      default:
        return 'bg-gold/10 text-gold border-gold/10';
    }
  };

  return (
    <div className="bg-warm-white border border-cream-dark rounded-2xl p-5 shadow-xs relative hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <span className="font-serif italic font-semibold text-[#8C8C8C] text-xs">
          SarvaGnan Observed
        </span>
        <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] uppercase font-mono tracking-widest ${getBadgeStyle(insight.category)}`}>
          {getIcon(insight.category)}
          <span>{insight.category}</span>
        </div>
      </div>

      <h4 className="font-serif font-bold text-base text-earth-green mb-1.5 leading-snug">
        {insight.title}
      </h4>
      
      <p className="text-xs text-soft-gray font-light leading-relaxed mb-3">
        {insight.content}
      </p>

      <div className="bg-cream p-3 rounded-xl border border-cream-dark flex items-start gap-2.5">
        <Sparkles className="w-4 h-4 text-gold shrink-0 mt-0.5" />
        <div>
          <span className="text-[10px] uppercase tracking-wider font-mono font-bold text-light-brown">
            Suggested Recommendation
          </span>
          <p className="text-[11px] text-[#1C1C1C] leading-snug font-medium mt-0.5">
            {insight.actionableTip}
          </p>
        </div>
      </div>
    </div>
  );
}
