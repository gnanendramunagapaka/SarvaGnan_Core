import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  icon: string | LucideIcon;
  title: string;
  value: string | number;
  subtitle: string;
  colorClass: string;
  onClick?: () => void;
}

export default function MetricCard({ icon: Icon, title, value, subtitle, colorClass, onClick }: MetricCardProps) {
  return (
    <button 
      onClick={onClick}
      className="text-left w-full bg-warm-white border border-cream-dark rounded-2xl p-4 shadow-xs hover:shadow-md transition-all group flex flex-col justify-between h-32 hover:scale-[1.01] active:scale-[0.99]"
      style={{ contentVisibility: 'auto' }}
    >
      <div className="flex items-start justify-between w-full">
        <span className="text-[11px] font-medium text-soft-gray tracking-wide">
          {title}
        </span>
        <div className={`p-1.5 rounded-xl ${colorClass}`}>
          {typeof Icon === 'string' ? (
            <span className="text-sm select-none">{Icon}</span>
          ) : (
            <Icon className="w-4 h-4" />
          )}
        </div>
      </div>

      <div className="mt-2">
        <span className="font-mono font-bold text-2xl text-earth-green tracking-tight">
          {value}
        </span>
        <p className="text-[10px] text-soft-gray font-light mt-0.5 group-hover:text-earth-green transition-colors">
          {subtitle}
        </p>
      </div>
    </button>
  );
}
