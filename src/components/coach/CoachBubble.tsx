import React from 'react';
import { CoachMessage } from '../../types';

interface CoachBubbleProps {
  key?: string | number;
  message: CoachMessage;
}

export default function CoachBubble({ message }: CoachBubbleProps) {
  const isAi = message.sender === 'ai';

  return (
    <div className={`flex w-full ${isAi ? 'justify-start' : 'justify-end'} mb-3.5`}>
      <div 
        className={`flex items-start gap-2.5 max-w-[85%] ${isAi ? 'flex-row' : 'flex-row-reverse'}`}
      >
        {/* Avatar circle */}
        <div 
          className={`w-7.5 h-7.5 rounded-full flex items-center justify-center shrink-0 text-xs font-serif font-bold ${isAi ? 'bg-earth-green text-warm-white' : 'bg-cream-dark text-earth-green-light-brown'}`}
        >
          {isAi ? 'S' : 'U'}
        </div>

        {/* Message bubble */}
        <div className="flex flex-col">
          <div 
            className={`px-4 py-2.5 rounded-2xl text-xs leading-relaxed font-sans ${isAi ? 'bg-earth-green-pale text-[#1C1C1C] rounded-tl-none border border-earth-green/10 shadow-xs' : 'bg-earth-green text-warm-white rounded-tr-none shadow-xs'}`}
          >
            {message.text}
          </div>
          
          <span className={`text-[9px] font-mono mt-0.5 text-soft-gray ${!isAi && 'text-right'}`}>
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
}
