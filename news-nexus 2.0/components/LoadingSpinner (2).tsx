import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex items-center justify-center py-4">
      <div className="flex items-center gap-2 text-nexus-light-muted dark:text-nexus-muted">
        <Loader2 className="w-4 h-4 animate-spin" />
        <span className="text-sm">Thinking...</span>
      </div>
    </div>
  );
};

export default LoadingSpinner;