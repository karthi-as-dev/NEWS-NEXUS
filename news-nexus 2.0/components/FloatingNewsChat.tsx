import React, { useState, useEffect } from 'react';
import { Newspaper, MessageCircle, Sparkles } from 'lucide-react';
import GlobalNewsChat from './GlobalNewsChat';

const FloatingNewsChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [hasNewUpdate, setHasNewUpdate] = useState(false);

  // Simulate periodic news updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isOpen) {
        setHasNewUpdate(true);
        // Auto-hide the notification after 5 seconds
        setTimeout(() => setHasNewUpdate(false), 5000);
      }
    }, 300000); // Every 5 minutes

    return () => clearInterval(interval);
  }, [isOpen]);

  // Hide notification when chat is opened
  useEffect(() => {
    if (isOpen) {
      setHasNewUpdate(false);
    }
  }, [isOpen]);

  if (!isVisible) return null;

  return (
    <>
      {/* Floating Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsOpen(true)}
          className="relative group bg-gradient-to-r from-nexus-blue to-nexus-blue-dark hover:from-nexus-blue-dark hover:to-nexus-blue text-white p-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-nexus-blue focus:ring-opacity-50"
          title="Global News Assistant"
        >
          {/* Pulse animation for new updates */}
          {hasNewUpdate && (
            <div className="absolute inset-0 rounded-full bg-nexus-orange animate-ping opacity-75"></div>
          )}
          
          {/* Main icon */}
          <div className="relative">
            <Newspaper className="w-6 h-6" />
            
            {/* Chat indicator */}
            <div className="absolute -top-1 -right-1 bg-nexus-orange rounded-full p-1">
              <MessageCircle className="w-3 h-3" />
            </div>
            
            {/* New update indicator */}
            {hasNewUpdate && (
              <div className="absolute -top-2 -right-2 bg-nexus-orange rounded-full p-1 animate-bounce">
                <Sparkles className="w-3 h-3" />
              </div>
            )}
          </div>
          
          {/* Tooltip */}
          <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-nexus-dark-bg text-white text-sm rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
            Global News Assistant
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-nexus-dark-bg"></div>
          </div>
        </button>

        {/* News update notification */}
        {hasNewUpdate && (
          <div className="absolute bottom-full right-0 mb-4 bg-white dark:bg-nexus-dark-card rounded-lg shadow-lg border border-nexus-light-border dark:border-nexus-dark-border p-3 max-w-xs animate-slide-up">
            <div className="flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-nexus-orange flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-nexus-light-text dark:text-white">
                  News Update Available
                </p>
                <p className="text-xs text-nexus-light-muted dark:text-nexus-muted mt-1">
                  Ask me about the latest global news
                </p>
              </div>
            </div>
            <div className="absolute top-full right-6 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white dark:border-t-nexus-dark-card"></div>
          </div>
        )}
      </div>

      {/* Chat Modal */}
      <GlobalNewsChat isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};

export default FloatingNewsChat;