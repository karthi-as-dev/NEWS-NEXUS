import React, { useState } from 'react';
import { Category } from '../types';
import { CATEGORIES_LIST } from '../constants';
import { Check } from 'lucide-react';

interface OnboardingProps {
  onComplete: (interests: Category[]) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [selected, setSelected] = useState<Category[]>([]);

  const toggleInterest = (cat: Category) => {
    if (selected.includes(cat)) {
      setSelected(selected.filter(c => c !== cat));
    } else {
      setSelected([...selected, cat]);
    }
  };

  return (
    <div className="min-h-screen bg-nexus-light-bg dark:bg-nexus-navy flex flex-col items-center justify-center p-6 relative overflow-hidden transition-colors duration-300">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-nexus-green/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-nexus-blue/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-10">
           <h1 className="text-4xl font-display font-bold text-nexus-light-text dark:text-white mb-2 tracking-tighter">
             NEWS <span className="text-nexus-green">NEXUS</span>
           </h1>
           <p className="text-nexus-light-muted dark:text-nexus-muted text-lg">Curate your intelligence feed.</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-10">
           {CATEGORIES_LIST.map((cat) => {
             const isSelected = selected.includes(cat);
             return (
               <button
                 key={cat}
                 onClick={() => toggleInterest(cat)}
                 className={`
                   p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between group
                   ${isSelected 
                     ? 'bg-nexus-green border-nexus-green shadow-[0_0_20px_rgba(29,185,84,0.3)]' 
                     : 'bg-white dark:bg-nexus-surface border-black/5 dark:border-white/5 hover:border-black/20 dark:hover:border-white/20 hover:bg-black/5 dark:hover:bg-white/5'}
                 `}
               >
                 <span className={`font-bold ${isSelected ? 'text-nexus-navy' : 'text-nexus-light-text dark:text-white'}`}>{cat}</span>
                 {isSelected && (
                   <div className="w-6 h-6 bg-nexus-navy rounded-full flex items-center justify-center animate-in zoom-in">
                     <Check size={14} className="text-nexus-green" />
                   </div>
                 )}
               </button>
             );
           })}
        </div>

        <button
          onClick={() => onComplete(selected)}
          disabled={selected.length === 0}
          className={`
            w-full py-4 rounded-xl font-bold text-lg tracking-wide transition-all duration-300
            ${selected.length > 0 
              ? 'bg-nexus-navy dark:bg-white text-white dark:text-nexus-navy shadow-xl hover:scale-105' 
              : 'bg-gray-200 dark:bg-nexus-surface text-gray-400 dark:text-nexus-muted cursor-not-allowed'}
          `}
        >
          Initialize Nexus Engine
        </button>
      </div>
    </div>
  );
};