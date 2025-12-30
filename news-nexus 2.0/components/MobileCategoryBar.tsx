import React from 'react';
import { Category } from '../types';
import { 
  Globe, 
  Laptop, 
  Bitcoin, 
  Microscope, 
  Briefcase, 
  Vote, 
  Film, 
  MapPin, 
  Flag, 
  Trophy, 
  Heart, 
  Coffee, 
  Gamepad2, 
  Plane, 
  Car, 
  Shirt 
} from 'lucide-react';

interface MobileCategoryBarProps {
  selectedCategory: Category | 'all';
  onCategorySelect: (category: Category | 'all') => void;
}

const categoryIcons = {
  all: Globe,
  [Category.TECH]: Laptop,
  [Category.CRYPTO]: Bitcoin,
  [Category.SCIENCE]: Microscope,
  [Category.BUSINESS]: Briefcase,
  [Category.POLITICS]: Vote,
  [Category.ENTERTAINMENT]: Film,
  [Category.LOCAL]: MapPin,
  [Category.NATIONAL]: Flag,
  [Category.SPORTS]: Trophy,
  [Category.HEALTH]: Heart,
  [Category.LIFESTYLE]: Coffee,
  [Category.GAMING]: Gamepad2,
  [Category.TRAVEL]: Plane,
  [Category.AUTOMOTIVE]: Car,
  [Category.FASHION]: Shirt,
  [Category.GLOBAL]: Globe
};

const categoryLabels = {
  all: 'All',
  [Category.TECH]: 'Tech',
  [Category.CRYPTO]: 'Crypto',
  [Category.SCIENCE]: 'Science',
  [Category.BUSINESS]: 'Business',
  [Category.POLITICS]: 'Politics',
  [Category.ENTERTAINMENT]: 'Entertainment',
  [Category.LOCAL]: 'Local',
  [Category.NATIONAL]: 'National',
  [Category.SPORTS]: 'Sports',
  [Category.HEALTH]: 'Health',
  [Category.LIFESTYLE]: 'Lifestyle',
  [Category.GAMING]: 'Gaming',
  [Category.TRAVEL]: 'Travel',
  [Category.AUTOMOTIVE]: 'Auto',
  [Category.FASHION]: 'Fashion',
  [Category.GLOBAL]: 'Global'
};

export const MobileCategoryBar: React.FC<MobileCategoryBarProps> = ({
  selectedCategory,
  onCategorySelect
}) => {
  const categories = ['all', ...Object.values(Category)] as const;

  return (
    <div className="md:hidden bg-white dark:bg-nexus-dark border-b border-gray-200 dark:border-nexus-border sticky top-0 z-40">
      <div className="flex overflow-x-auto scrollbar-hide px-4 py-3 space-x-3">
        {categories.map((category) => {
          const IconComponent = categoryIcons[category];
          const isSelected = selectedCategory === category;
          
          return (
            <button
              key={category}
              onClick={() => onCategorySelect(category)}
              className={`
                flex-shrink-0 flex flex-col items-center justify-center min-w-[60px] py-2 px-3 rounded-lg transition-all duration-200
                ${isSelected 
                  ? 'bg-nexus-blue text-white shadow-lg scale-105' 
                  : 'bg-gray-100 dark:bg-nexus-card text-gray-600 dark:text-nexus-muted hover:bg-gray-200 dark:hover:bg-nexus-hover'
                }
              `}
            >
              <IconComponent size={18} className="mb-1" />
              <span className="text-xs font-medium leading-tight">
                {categoryLabels[category]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};