import React, { useState } from 'react';
import { Award, Zap, Calendar, Heart, Flame } from 'lucide-react';
import { WeeklyData, DomainScore } from '../../types';
import { MOCK_ACHIEVEMENTS } from '../../mock/data';

interface ProgressPageProps {
  weeklyData: WeeklyData;
  score: DomainScore;
  streak: number;
}

export default function ProgressPage({ weeklyData, score, streak }: ProgressPageProps) {
  const [activeChart, setActiveChart] = useState<'scores' | 'sleep' | 'mood'>('scores');

  // Emojis for mood representation
  const moodEmojiMap: { [key: number]: string } = {
    1: '😔',
    2: '😕',
    3: '😐',
    4: '🙂',
    5: '😊'
  };

  // Safe SVG rendering variables
  const width = 340;
  const height = 150;
  const padding = 25;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  // Calculators for charts points mapping
  const getMaxCoord = (data: number[]) => Math.max(...data, 1);
  const getMinCoord = (data: number[]) => Math.min(...data, 0);

  const getPointsStr = (data: number[]) => {
    const maxVal = getMaxCoord(data);
    const minVal = getMinCoord(data);
    const range = maxVal - minVal;

    return data.map((val, idx) => {
      const x = padding + (idx / (data.length - 1)) * chartWidth;
      const y = height - padding - ((val - minVal) / range) * chartHeight;
      return `${x},${y}`;
    }).join(' ');
  };

  return (
    <div className="space-y-6 pb-20 px-4 pt-4 animate-fade-in max-w-md mx-auto">
      
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif font-bold text-2xl text-earth-green">
            Wellness Journey Progress
          </h2>
          <p className="text-xs text-soft-gray font-light">
            Insights harvested from your daily selections.
          </p>
        </div>
        
        {/* Streak Flame circle */}
        <div className="bg-orange-500/10 text-orange-500 border border-orange-500/20 rounded-full px-3 py-1 flex items-center gap-1 font-mono text-xs font-bold font-semibold animate-pulse">
          <Flame className="w-4 h-4 fill-orange-500" />
          <span>{streak} Day Streak</span>
        </div>
      </div>

      {/* Main domain values summary */}
      <div className="bg-warm-white border border-cream-dark p-4 rounded-xl shadow-xs space-y-3">
        <h3 className="text-xs font-bold font-mono uppercase text-light-brown">
          Domain Competence Scores
        </h3>
        
        <div className="space-y-2.5">
          {[
            { tag: "🌾 Food & Nutrition", val: score.food, color: "bg-earth-green" },
            { tag: "🧴 Organic Body Care", val: score.bodyCare, color: "bg-rose" },
            { tag: "❤️ Physical Movement", val: score.physical, color: "bg-blue-soft" },
            { tag: "🧘 Mental Wellness", val: score.mental, color: "bg-gold" },
            { tag: "🌍 Sustainable Living", val: score.eco, color: "bg-earth-green-light" }
          ].map((dom, idx) => (
            <div 
              key={idx} 
              className="space-y-1"
              style={{ contentVisibility: 'auto' }}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#1C1C1C]">{dom.tag}</span>
                <span className="font-mono font-bold text-earth-green">{dom.val}%</span>
              </div>
              <div className="h-1.5 w-full bg-cream rounded-full overflow-hidden">
                <div 
                  className={`h-full ${dom.color} rounded-full transition-all duration-1000`} 
                  style={{ width: `${dom.val}%` }} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Unified Custom SVG Chart Tab Panel */}
      <div className="bg-warm-white border border-cream-dark rounded-xl p-4 shadow-xs">
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-cream">
          <span className="text-xs font-bold font-mono uppercase text-light-brown">
            Consistency Trendsheets
          </span>
          
          <div className="flex gap-1">
            {[
              { id: 'scores', label: 'Score' },
              { id: 'sleep', label: 'Sleep' },
              { id: 'mood', label: 'Mood' }
            ].map((btn) => (
              <button
                id={`chart-tab-${btn.id}`}
                key={btn.id}
                type="button"
                onClick={() => setActiveChart(btn.id as any)}
                className={`text-[10px] font-bold px-2 py-1 rounded-full border transition-all ${activeChart === btn.id ? 'bg-earth-green text-warm-white border-earth-green' : 'bg-cream border-cream-dark text-soft-gray'}`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic SVG Graphs rendering */}
        <div className="w-full flex items-center justify-center p-1 bg-cream/30 rounded-xl">
          {activeChart === 'scores' && (
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full font-mono text-[9px] fill-[#8C8C8C]">
              {/* Grid Lines */}
              <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#E8E2D8" strokeDasharray="3" />
              <line x1={padding} y1={height/2} x2={width - padding} y2={height/2} stroke="#E8E2D8" strokeDasharray="3" />
              <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#E8E2D8" />

              {/* Data curve area fill */}
              <polygon
                points={`${padding},${height - padding} ${getPointsStr(weeklyData.scores)} ${width - padding},${height - padding}`}
                fill="rgba(61, 107, 79, 0.1)"
              />
              {/* Data Line */}
              <polyline
                fill="none"
                stroke="#3D6B4F"
                strokeWidth="2.5"
                points={getPointsStr(weeklyData.scores)}
              />

              {/* Data points nodes */}
              {weeklyData.scores.map((val, i) => {
                const maxVal = getMaxCoord(weeklyData.scores);
                const minVal = getMinCoord(weeklyData.scores);
                const range = maxVal - minVal;
                const x = padding + (i / (weeklyData.scores.length - 1)) * chartWidth;
                const y = height - padding - ((val - minVal) / range) * chartHeight;
                return (
                  <g 
                    key={i}
                    style={{ contentVisibility: 'auto' }}
                  >
                    <circle cx={x} cy={y} r="3.5" fill="#C4963A" stroke="#FAF7F2" strokeWidth="1" />
                    <text x={x} y={y - 7} textAnchor="middle" className="text-[8px] font-bold fill-earth-green">
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Days X Axis Label */}
              {weeklyData.days.map((day, i) => {
                const x = padding + (i / (weeklyData.days.length - 1)) * chartWidth;
                return (
                  <text key={i} x={x} y={height - 8} textAnchor="middle">
                    {day}
                  </text>
                );
              })}
            </svg>
          )}

          {activeChart === 'sleep' && (
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full font-mono text-[9px] fill-[#8C8C8C]">
              {/* Base line */}
              <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#E8E2D8" />

              {/* Bar Columns */}
              {weeklyData.sleep.map((val, i) => {
                const maxVal = getMaxCoord(weeklyData.sleep);
                const x = padding + (i / (weeklyData.days.length - 1)) * chartWidth;
                const barH = (val / maxVal) * chartHeight;
                const y = height - padding - barH;

                return (
                  <g 
                    key={i}
                    style={{ contentVisibility: 'auto' }}
                  >
                    <rect
                      x={x - 6}
                      y={y}
                      width="12"
                      height={barH}
                      fill="#6A8FAF"
                      rx="3"
                    />
                    <text x={x} y={y - 5} textAnchor="middle" className="text-[8px] font-semibold fill-blue-soft">
                      {val}h
                    </text>
                  </g>
                );
              })}

              {/* Days Axis */}
              {weeklyData.days.map((day, i) => {
                const x = padding + (i / (weeklyData.days.length - 1)) * chartWidth;
                return (
                  <text key={i} x={x} y={height - 8} textAnchor="middle">
                    {day}
                  </text>
                );
              })}
            </svg>
          )}

          {activeChart === 'mood' && (
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full font-mono text-[9px] fill-[#8C8C8C]">
              {/* Base Line */}
              <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#E8E2D8" />

              <polyline
                fill="none"
                stroke="#C4736A"
                strokeWidth="2"
                strokeDasharray="4 2"
                points={getPointsStr(weeklyData.moods)}
              />

              {/* Emoji Node pins */}
              {weeklyData.moods.map((val, i) => {
                const maxVal = 5;
                const minVal = 1;
                const x = padding + (i / (weeklyData.moods.length - 1)) * chartWidth;
                const y = height - padding - ((val - minVal) / (maxVal - minVal)) * chartHeight;
                return (
                  <g 
                    key={i}
                    style={{ contentVisibility: 'auto' }}
                  >
                    <circle cx={x} cy={y} r="1.5" fill="#C4736A" />
                    <text x={x} y={y - 8} textAnchor="middle" className="text-[11px]">
                      {moodEmojiMap[val] || '😐'}
                    </text>
                  </g>
                );
              })}

              {/* Days label */}
              {weeklyData.days.map((day, i) => {
                const x = padding + (i / (weeklyData.days.length - 1)) * chartWidth;
                return (
                  <text key={i} x={x} y={height - 8} textAnchor="middle">
                    {day}
                  </text>
                );
              })}
            </svg>
          )}
        </div>
      </div>

      {/* Achievements visual cards list */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold font-mono uppercase text-light-brown px-1 flex items-center gap-1">
          <Award className="w-4 h-4 text-gold" />
          <span>Earned Achievments & Seals</span>
        </h3>
        
        <div className="grid grid-cols-2 gap-2.5">
          {MOCK_ACHIEVEMENTS.map((ach) => (
            <div
              key={ach.id}
              className={`p-3.5 border rounded-2xl flex gap-2.5 items-start text-left transition-all ${ach.earned ? 'bg-warm-white border-cream-dark' : 'bg-transparent opacity-45 border-dashed border-cream-dark'}`}
              style={{ contentVisibility: 'auto' }}
            >
              <span className="text-2xl select-none filter drop-shadow-xs">{ach.icon}</span>
              <div>
                <h4 className={`text-xs font-bold font-serif leading-none ${ach.earned ? 'text-earth-green' : 'text-soft-gray'}`}>
                  {ach.title}
                </h4>
                <p className="text-[9px] text-[#8C8C8C] leading-snug mt-1 font-light">
                  {ach.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
