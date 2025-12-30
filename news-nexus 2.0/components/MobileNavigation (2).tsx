import React from 'react';
import { Home, Compass, Bookmark, Sun, User, Headphones } from 'lucide-react';

interface MobileNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onWeatherClick: () => void;
  onProfileClick: () => void;
  onSupportClick: () => void;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({
  activeTab,
  onTabChange,
  onWeatherClick,
  onProfileClick,
  onSupportClick
}) => {
  const navItems = [
    { id: 'For You', icon: Home, label: 'Home' },
    { id: 'Saved', icon: Bookmark, label: 'Saved' },
    { id: 'Deep Dive', icon: Compass, label: 'Explore' },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-nexus-dark border-t border-gray-200 dark:border-nexus-border z-50">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`
                flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-all duration-200 min-w-[60px]
                ${isActive 
                  ? 'text-nexus-blue' 
                  : 'text-gray-500 dark:text-nexus-muted hover:text-gray-700 dark:hover:text-nexus-light-muted'
                }
              `}
            >
              <IconComponent size={20} className="mb-1" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
        
        {/* Weather Button */}
        <button
          onClick={onWeatherClick}
          className="flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-all duration-200 min-w-[60px] text-gray-500 dark:text-nexus-muted hover:text-gray-700 dark:hover:text-nexus-light-muted"
        >
          <Sun size={20} className="mb-1" />
          <span className="text-xs font-medium">Weather</span>
        </button>
        
        {/* Support Button */}
        <button
          onClick={onSupportClick}
          className="flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-all duration-200 min-w-[60px] text-gray-500 dark:text-nexus-muted hover:text-gray-700 dark:hover:text-nexus-light-muted"
        >
          <Headphones size={20} className="mb-1" />
          <span className="text-xs font-medium">Support</span>
        </button>
      </div>
    </div>
  );
};