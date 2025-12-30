import React from 'react';

interface BiasMeterProps {
  score: number; // -10 to 10
}

export const BiasMeter: React.FC<BiasMeterProps> = ({ score }) => {
  // Convert -10...10 to percentage magnitude (0 to 100%)
  const percentage = Math.abs(score) * 10;
  
  let colorClass = "text-gray-500";
  let bgClass = "bg-gray-400";
  
  // Determine Label and Color
  if (score < 0) {
    colorClass = "text-nexus-blue";
    bgClass = "bg-nexus-blue";
  } else if (score > 0) {
    colorClass = "text-nexus-orange";
    bgClass = "bg-nexus-orange";
  } else {
    colorClass = "text-gray-500 dark:text-gray-400";
    bgClass = "bg-gray-400";
  }

  return (
    <div className="flex flex-col space-y-2 p-3 bg-black/5 dark:bg-nexus-surface/50 rounded-xl border border-black/5 dark:border-white/5">
      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-widest text-nexus-light-muted dark:text-nexus-muted font-bold">
          Bias Score
        </span>
        <span className={`text-xs font-bold ${colorClass}`}>
          {percentage}% Biased
        </span>
      </div>
      
      {/* Percentage Bar */}
      <div className="h-2 bg-black/10 dark:bg-white/10 rounded-full w-full overflow-hidden flex relative">
        {score === 0 ? (
           // Center Dot
           <div className="w-full h-full flex items-center justify-center">
             <div className="w-2 h-2 rounded-full bg-gray-400" />
           </div>
        ) : (
           // Fill based on percentage magnitude
           <div 
             className={`h-full rounded-full transition-all duration-1000 ${bgClass}`} 
             style={{ width: `${percentage}%` }}
           />
        )}
      </div>

      <div className="flex justify-between text-[10px] text-nexus-light-muted dark:text-nexus-muted font-medium">
        <span className={score < 0 ? "text-nexus-blue font-bold" : ""}>Left</span>
        <span className={score === 0 ? "font-bold opacity-75" : ""}>Neutral</span>
        <span className={score > 0 ? "text-nexus-orange font-bold" : ""}>Right</span>
      </div>
    </div>
  );
};