import React from 'react';
import { ExternalLink, Info } from 'lucide-react';

export const AdBanner: React.FC = () => {
  return (
    <div className="w-full bg-gray-100 dark:bg-black/20 border border-black/5 dark:border-white/5 rounded-2xl p-4 my-6 relative overflow-hidden group cursor-pointer">
      <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/10 dark:bg-white/10 px-1.5 py-0.5 rounded text-[10px] text-nexus-light-muted dark:text-nexus-muted font-bold uppercase tracking-wider">
        Sponsored <Info size={10} />
      </div>
      
      <div className="flex gap-4 items-center">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
            Ad
        </div>
        <div className="flex-1">
            <h4 className="font-bold text-nexus-light-text dark:text-white text-sm">Upgrade your workflow today</h4>
            <p className="text-xs text-nexus-light-muted dark:text-nexus-muted mt-1 leading-relaxed">
                Discover the latest in productivity tools. Organize, track, and manage your projects with ease.
            </p>
            <div className="flex items-center gap-1 text-nexus-blue text-xs font-bold mt-2 group-hover:underline">
                Learn More <ExternalLink size={12} />
            </div>
        </div>
      </div>
    </div>
  );
};