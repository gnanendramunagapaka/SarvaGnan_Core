import React from 'react';
import { Home, ClipboardList, Moon, BarChart3, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  needsReflection: boolean;
  uncompletedTasksCount: number;
}

export default function BottomNav({ activeTab, setActiveTab, needsReflection, uncompletedTasksCount }: BottomNavProps) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'today', label: 'Today', icon: ClipboardList, badge: uncompletedTasksCount > 0 ? uncompletedTasksCount : undefined },
    { id: 'reflect', label: 'Reflect', icon: Moon, dot: needsReflection },
    { id: 'progress', label: 'Progress', icon: BarChart3 },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-warm-white border-t border-cream-dark px-4 pb-safe-bottom shadow-md flex justify-around items-center h-16 md:max-w-md md:mx-auto md:rounded-t-2xl md:border-x">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            id={`nav-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className="flex-1 flex flex-col justify-center items-center h-full relative transition-all"
            style={{ contentVisibility: 'auto' }}
          >
            {/* Visual active tab leaf shape background */}
            {isActive && (
              <span className="absolute inset-x-4 top-1 bottom-1 bg-earth-green-pale rounded-full -z-10 animate-fade-in" />
            )}

            <div className={`p-1 relative ${isActive ? 'text-earth-green translate-y-[-2px]' : 'text-soft-gray'} transition-all`}>
              <Icon className="w-5 h-5 stroke-[1.75]" />
              
              {/* Badge for Today's tasks scale */}
              {tab.badge !== undefined && (
                <span className="absolute -top-1 -right-2 bg-earth-green text-warm-white text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full border border-warm-white">
                  {tab.badge}
                </span>
              )}

              {/* Glowing notification pin for Reflect tab */}
              {tab.dot && (
                <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-gold rounded-full border border-warm-white animate-ping" />
              )}
            </div>

            <span className={`text-[10px] tracking-wide font-medium mt-1 font-sans ${isActive ? 'text-earth-green font-semibold' : 'text-soft-gray'}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
