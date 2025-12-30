import React from 'react';
import { Search, User, Menu, Bell, Settings } from 'lucide-react';
import { User as UserType } from '../types';

interface MobileHeaderProps {
  currentUser: UserType | null;
  onSearchClick: () => void;
  onProfileClick: () => void;
  onMenuClick: () => void;
  weatherTemp?: number;
  weatherLocation?: string;
}

export const MobileHeader: React.FC<MobileHeaderProps> = ({
  currentUser,
  onSearchClick,
  onProfileClick,
  onMenuClick,
  weatherTemp,
  weatherLocation
}) => {
  return (
    <div className="md:hidden bg-white dark:bg-nexus-dark border-b border-gray-200 dark:border-nexus-border sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left side - Menu and Logo */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onMenuClick}
            className="p-2 rounded-lg bg-gray-100 dark:bg-nexus-card text-gray-600 dark:text-nexus-muted hover:bg-gray-200 dark:hover:bg-nexus-hover transition-colors"
          >
            <Menu size={20} />
          </button>
          
          <div className="flex flex-col">
            <h1 className="text-lg font-display font-bold text-nexus-light-text dark:text-white">
              News Nexus
            </h1>
            {weatherTemp && weatherLocation && (
              <div className="text-xs text-nexus-green font-medium">
                {weatherTemp}°C • {weatherLocation.split(',')[0]}
              </div>
            )}
          </div>
        </div>

        {/* Right side - Actions */}
        <div className="flex items-center space-x-2">
          <button
            onClick={onSearchClick}
            className="p-2 rounded-lg bg-gray-100 dark:bg-nexus-card text-gray-600 dark:text-nexus-muted hover:bg-gray-200 dark:hover:bg-nexus-hover transition-colors"
          >
            <Search size={20} />
          </button>
          
          <button className="p-2 rounded-lg bg-gray-100 dark:bg-nexus-card text-gray-600 dark:text-nexus-muted hover:bg-gray-200 dark:hover:bg-nexus-hover transition-colors">
            <Bell size={20} />
          </button>
          
          <button
            onClick={onProfileClick}
            className="p-2 rounded-lg bg-gray-100 dark:bg-nexus-card text-gray-600 dark:text-nexus-muted hover:bg-gray-200 dark:hover:bg-nexus-hover transition-colors"
          >
            {currentUser?.avatar ? (
              <img 
                src={currentUser.avatar} 
                alt="Profile" 
                className="w-5 h-5 rounded-full object-cover"
              />
            ) : (
              <User size={20} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};