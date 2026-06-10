import React, { useEffect, useState } from 'react';

interface WellnessRingProps {
  score: number;
  label?: string;
  size?: number;
  strokeWidth?: number;
}

export default function WellnessRing({ score, label = "Wellness Score", size = 160, strokeWidth = 12 }: WellnessRingProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    // Elegant incremental counter on load
    const timer = setTimeout(() => {
      setAnimatedScore(score);
    }, 100);
    return () => clearTimeout(timer);
  }, [score]);

  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  // Dynamically allocate rating color from the visual list
  const getScoreColor = (val: number) => {
    if (val < 50) return "#C4736A"; // Rose
    if (val < 80) return "#C4963A"; // Gold
    return "#3D6B4F"; // Earth Green
  };

  const getScoreLabel = (val: number) => {
    if (val < 50) return "Sowing Seeds";
    if (val < 80) return "Nurturing Sprout";
    return "Blossoming Tree";
  };

  const activeColor = getScoreColor(score);

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative" style={{ width: size, height: size }}>
        {/* SVG Circle Trail & Progress */}
        <svg className="w-full h-full transform -rotate-90">
          {/* Base Trail */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="#F2EDE3"
            strokeWidth={strokeWidth}
          />
          {/* Progress Overlay */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke={activeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center Text display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-4xl font-mono font-bold text-earth-green tracking-tight leading-none">
            {animatedScore}
          </span>
          <span className="text-[10px] uppercase tracking-widest text-[#8C8C8C] mt-1 font-semibold">
            / 100
          </span>
        </div>
      </div>
      
      {label && (
        <div className="mt-3 text-center">
          <h4 className="font-serif font-semibold text-earth-green text-sm">{getScoreLabel(score)}</h4>
          <p className="text-[11px] text-soft-gray tracking-wide mt-0.5">{label}</p>
        </div>
      )}
    </div>
  );
}
