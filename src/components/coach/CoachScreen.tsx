import React, { useState, useRef, useEffect } from 'react';
import { Send, Smile, X, Sparkles, BookOpen, BrainCircuit } from 'lucide-react';
import { CoachMessage, MemoryCard } from '../../types';
import CoachBubble from './CoachBubble';

interface CoachScreenProps {
  messages: CoachMessage[];
  memories: MemoryCard[];
  onSendMessage: (text: string) => void;
  onClearChat?: () => void;
  onClose: () => void;
}

export default function CoachScreen({ messages, memories, onSendMessage, onClose }: CoachScreenProps) {
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const quickReplies = [
    "Explain why Moong dal cheela is for gut heal.",
    "I feel deeply bloated today, what helps?",
    "Explain Vata imbalance symptoms.",
    "Alternatives for my evening walking block?"
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim()) {
      onSendMessage(inputText.trim());
      setInputText('');
    }
  };

  return (
    <div className="bg-warm-white rounded-2xl md:max-w-md md:mx-auto border border-cream-dark shadow-xl overflow-hidden flex flex-col h-[600px] animate-slide-up relative">
      
      {/* Visual Coach Header */}
      <div className="bg-gradient-to-r from-earth-green to-earth-green-light px-4 py-3 text-warm-white flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-warm-white/10 rounded-full flex items-center justify-center font-serif text-lg text-gold font-bold border border-warm-white/20">
            S
          </div>
          <div>
            <h3 className="font-serif font-bold text-sm leading-tight text-warm-white">
              SarvaGnan AI Coach
            </h3>
            <p className="text-[10px] text-warm-white/70 font-mono flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 bg-gold rounded-full animate-ping" />
              <span>Attuned to your timeline</span>
            </p>
          </div>
        </div>
        
        <button 
          id="coach-close-btn"
          onClick={onClose}
          className="p-1 hover:bg-warm-white/10 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-warm-white" />
        </button>
      </div>

      <div className="flex-grow flex flex-col justify-between overflow-hidden">
        
        {/* Main Content scroll window */}
        <div className="flex-grow overflow-y-auto p-4 space-y-4">
          
          {/* Somatic Memories logged about user */}
          <div>
            <div className="flex items-center gap-1.5 mb-2.5 text-[10px] font-mono uppercase tracking-widest text-light-brown font-bold">
              <BrainCircuit className="w-3.5 h-3.5 text-gold" />
              <span>Somatic Memory Repository</span>
            </div>
            
            <div className="flex gap-2.5 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-none snap-x">
              {memories.map((mem) => (
                <div 
                  key={mem.id}
                  className="bg-cream/40 border border-cream-dark p-2.5 rounded-xl min-w-[190px] max-w-[190px] shrink-0 font-sans snap-start"
                  style={{ contentVisibility: 'auto' }}
                >
                  <span className="text-[10px] uppercase font-bold text-earth-green flex items-center gap-1">
                    <BookOpen className="w-3 h-3" />
                    <span>{mem.title}</span>
                  </span>
                  <p className="text-[10px] text-soft-gray font-light leading-snug mt-1.5">
                    {mem.fact}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-cream-dark/50 pt-2.5">
            {/* Visual Chats list */}
            {messages.map((msg) => (
              <CoachBubble key={msg.id} message={msg} />
            ))}
            <div ref={chatEndRef} />
          </div>

        </div>

        {/* Suggested Quick chips */}
        <div className="bg-cream/35 border-t border-cream-dark p-2.5 space-y-2">
          <p className="text-[9px] font-mono uppercase tracking-widest text-soft-gray font-bold px-1 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-gold" />
            <span>Consult coach with quick prompts</span>
          </p>
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {quickReplies.map((reply) => (
              <button
                id={`quick-reply-${reply.slice(0, 15)}`}
                key={reply}
                type="button"
                onClick={() => onSendMessage(reply)}
                className="bg-warm-white hover:bg-earth-green-pale border border-cream-dark hover:border-earth-green/20 px-2.5 py-1.5 rounded-full text-[10px] text-earth-green font-medium whitespace-nowrap transition-colors"
                style={{ contentVisibility: 'auto' }}
              >
                {reply}
              </button>
            ))}
          </div>
        </div>

        {/* Standard text inputs bar */}
        <form onSubmit={handleSend} className="bg-warm-white border-t border-cream-dark p-3 flex items-center gap-2">
          <input
            type="text"
            placeholder="Ask the coach anything..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-grow bg-cream border border-cream-dark focus:border-earth-green rounded-full px-4 py-2.5 text-xs outline-none focus:ring-1 focus:ring-earth-green/20 placeholder-soft-gray font-sans"
          />
          <button
            type="submit"
            id="coach-send-text-btn"
            disabled={!inputText.trim()}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shrink-0 ${inputText.trim() ? 'bg-earth-green hover:bg-earth-green-light hover:scale-105 text-warm-white shadow-xs' : 'bg-cream-dark text-soft-gray pointer-events-none'}`}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>

    </div>
  );
}
