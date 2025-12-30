import React from 'react';
import { AlertCircle } from 'lucide-react';

export const BreakingNewsTicker: React.FC = () => {
  return (
    <div className="w-full bg-nexus-light-surface/80 dark:bg-nexus-surface/80 backdrop-blur-md border-y border-black/5 dark:border-nexus-surface/50 h-10 flex items-center overflow-hidden relative z-40">
      <style>{`
        @keyframes scroll-text {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-scroll {
          animation: scroll-text 45s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
      <div className="bg-nexus-orange text-white px-3 h-full flex items-center z-10 font-bold text-xs tracking-wider uppercase shadow-lg shadow-nexus-orange/20">
        <AlertCircle size={14} className="mr-1" />
        Breaking
      </div>
      <div className="flex-1 overflow-hidden relative h-full flex items-center">
        <div className="whitespace-nowrap animate-scroll absolute left-0 text-sm text-nexus-light-text dark:text-white font-medium flex items-center">
          <span className="mx-4">•</span> SpaceX Starship Successfully Reaches Orbit
          <span className="mx-4 text-nexus-light-muted dark:text-nexus-muted">•</span> Fed Signals Pause on Rate Hikes
          <span className="mx-4 text-nexus-light-muted dark:text-nexus-muted">•</span> Apple Vision Pro 2 Leaked
          <span className="mx-4 text-nexus-light-muted dark:text-nexus-muted">•</span> New Climate Accord Signed
          <span className="mx-4 text-nexus-light-muted dark:text-nexus-muted">•</span> Bitcoin Halving Approaches
          <span className="mx-4 text-nexus-light-muted dark:text-nexus-muted">•</span> Global Markets Rally
          <span className="mx-4 text-nexus-light-muted dark:text-nexus-muted">•</span> AI Regulation Talks Begin
          <span className="mx-4">•</span> SpaceX Starship Successfully Reaches Orbit
        </div>
      </div>
    </div>
  );
};