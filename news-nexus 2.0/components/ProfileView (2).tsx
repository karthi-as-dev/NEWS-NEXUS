

import React, { useState } from 'react';
import { Category, User } from '../types';
import { CATEGORIES_LIST } from '../constants';
import { Check, User as UserIcon, Heart, ThumbsDown, BookOpen, ArrowLeft, LogOut, Edit2, Camera, Save, Headphones, Crown, ChevronRight } from 'lucide-react';

interface ProfileViewProps {
  currentInterests: Category[];
  onUpdateInterests: (categories: Category[]) => void;
  likedCount: number;
  dislikedCount: number;
  onBack?: () => void;
  onLogout: () => void;
  user: User | null;
  onUpdateUser: (user: User) => void;
  onNavigateSupport: () => void;
  onNavigateSubscription: () => void;
}

const AVATAR_SEEDS = [
  'Felix', 'Aneka', 'Zack', 'Molly', 'Garfield', 'Bella', 
  'Jack', 'Sasha', 'Leo', 'Maya', 'Max', 'Zoe'
];

export const ProfileView: React.FC<ProfileViewProps> = ({ 
  currentInterests, 
  onUpdateInterests,
  likedCount,
  dislikedCount,
  onBack,
  onLogout,
  user,
  onUpdateUser,
  onNavigateSupport,
  onNavigateSubscription
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState(user?.avatar || '');

  const toggleInterest = (cat: Category) => {
    let updatedInterests: Category[];
    if (currentInterests.includes(cat)) {
      updatedInterests = currentInterests.filter(c => c !== cat);
    } else {
      updatedInterests = [...currentInterests, cat];
    }
    onUpdateInterests(updatedInterests);
    // Save to localStorage
    if (user) {
      localStorage.setItem(`nexus_interests_${user.id}`, JSON.stringify(updatedInterests));
    }
  };

  const handleSaveProfile = () => {
    if (user) {
      onUpdateUser({ ...user, avatar: selectedAvatar });
      setIsEditing(false);
    }
  };

  return (
    <div className="animate-in fade-in duration-300">
      {/* User Stats Card */}
      <div className="bg-gradient-to-br from-nexus-navy to-black dark:from-nexus-surface dark:to-nexus-navy p-6 rounded-3xl text-white mb-8 shadow-xl relative overflow-hidden border border-white/10">
         <div className="flex items-center space-x-4 mb-6 relative z-10">
            <div className="relative group cursor-pointer" onClick={() => setIsEditing(!isEditing)}>
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-nexus-green to-nexus-blue p-[2px]">
                    {user?.avatar ? (
                        <img src={user.avatar} alt="Profile" className="w-full h-full rounded-full object-cover border-2 border-transparent" />
                    ) : (
                        <div className="w-full h-full rounded-full bg-nexus-navy flex items-center justify-center border-2 border-transparent">
                            <UserIcon size={32} className="text-nexus-green" />
                        </div>
                    )}
                </div>
                <div className="absolute bottom-0 right-0 bg-nexus-blue p-1.5 rounded-full shadow-lg border-2 border-nexus-navy group-hover:scale-110 transition-transform">
                    {isEditing ? <Camera size={12} /> : <Edit2 size={12} />}
                </div>
            </div>
            <div>
               <div className="flex items-center gap-2">
                   <h2 className="text-xl font-bold">{user?.name || "Nexus User"}</h2>
                   {user?.isPremium && (
                       <span className="bg-nexus-green text-nexus-navy text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
                           <Crown size={10} /> PRO
                       </span>
                   )}
               </div>
               <p className="text-nexus-muted text-sm">{user?.email}</p>
            </div>
         </div>
         
         {isEditing && (
            <div className="mb-6 relative z-10 animate-in slide-in-from-top-4 bg-white/10 rounded-xl p-4 backdrop-blur-md">
                <h4 className="text-xs font-bold uppercase tracking-wider mb-3 text-nexus-muted">Choose Avatar</h4>
                <div className="flex flex-wrap gap-3">
                    {AVATAR_SEEDS.map(seed => {
                        const url = `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`;
                        const isSelected = selectedAvatar === url;
                        return (
                            <button
                                key={seed}
                                onClick={() => setSelectedAvatar(url)}
                                className={`w-10 h-10 rounded-full border-2 transition-all ${isSelected ? 'border-nexus-green scale-110 shadow-[0_0_10px_rgba(29,185,84,0.5)]' : 'border-white/20 hover:border-white/50'}`}
                            >
                                <img src={url} alt={seed} className="w-full h-full rounded-full bg-nexus-navy" />
                            </button>
                        );
                    })}
                </div>
                <div className="mt-4 flex justify-end">
                    <button 
                        onClick={handleSaveProfile}
                        className="bg-nexus-green text-nexus-navy px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-nexus-green/90 transition-colors"
                    >
                        <Save size={14} />
                        Save Changes
                    </button>
                </div>
            </div>
         )}
         
         <div className="flex justify-between px-2 relative z-10 border-t border-white/10 pt-4">
            <div className="flex flex-col items-center">
               <span className="text-2xl font-bold font-display">{likedCount}</span>
               <div className="flex items-center text-xs text-nexus-muted uppercase tracking-wider mt-1">
                 <Heart size={10} className="mr-1" /> Liked
               </div>
            </div>
            <div className="flex flex-col items-center">
               <span className="text-2xl font-bold font-display">{dislikedCount}</span>
               <div className="flex items-center text-xs text-nexus-muted uppercase tracking-wider mt-1">
                 <ThumbsDown size={10} className="mr-1" /> Disliked
               </div>
            </div>
             <div className="flex flex-col items-center">
               <span className="text-2xl font-bold font-display">{currentInterests.length}</span>
               <div className="flex items-center text-xs text-nexus-muted uppercase tracking-wider mt-1">
                 <BookOpen size={10} className="mr-1" /> Topics
               </div>
            </div>
         </div>

         {/* Decor */}
         <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-nexus-blue/20 rounded-full blur-2xl" />
         <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      </div>

      {/* Subscription Banner */}
      <button 
        onClick={onNavigateSubscription}
        className="w-full bg-gradient-to-r from-nexus-green/10 to-nexus-blue/10 border border-nexus-green/30 rounded-3xl p-4 mb-6 flex items-center justify-between group hover:scale-[1.01] transition-transform"
      >
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-nexus-green to-nexus-blue flex items-center justify-center text-white">
                <Crown size={20} />
            </div>
            <div className="text-left">
                <h3 className="text-sm font-bold text-nexus-light-text dark:text-white">
                    {user?.isPremium ? 'Nexus Pro Active' : 'Upgrade to Pro'}
                </h3>
                <p className="text-xs text-nexus-light-muted dark:text-nexus-muted">
                    {user?.isPremium ? 'Manage your subscription' : 'Ad-free, Deep Analysis & More'}
                </p>
            </div>
        </div>
        <ChevronRight size={20} className="text-nexus-light-muted dark:text-nexus-muted group-hover:text-nexus-green" />
      </button>

      {/* Interests Section */}
      <div className="bg-white dark:bg-nexus-surface/50 rounded-3xl p-6 border border-black/5 dark:border-white/5 mb-6">
        <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-bold text-nexus-light-text dark:text-white flex items-center font-display">
            Feed Preferences
            </h3>
            {onBack && (
                <button 
                onClick={onBack}
                className="text-xs font-bold text-nexus-green hover:text-nexus-green/80 flex items-center px-3 py-1 bg-nexus-green/10 rounded-full"
                >
                <ArrowLeft size={12} className="mr-1" /> Return to Feed
                </button>
            )}
        </div>
        <p className="text-sm text-nexus-light-muted dark:text-nexus-muted mb-6 leading-relaxed">
           Toggle categories to customize your "For You" intelligence stream. Updates apply instantly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
           {CATEGORIES_LIST.map((cat) => {
             const isSelected = currentInterests.includes(cat);
             return (
               <button
                 key={cat}
                 onClick={() => toggleInterest(cat)}
                 className={`
                   p-3 px-4 rounded-xl border text-left transition-all duration-200 flex items-center justify-between group relative overflow-hidden
                   ${isSelected 
                     ? 'bg-nexus-green/10 border-nexus-green dark:bg-nexus-green/20' 
                     : 'bg-nexus-light-bg dark:bg-nexus-navy/50 border-transparent hover:border-black/10 dark:hover:border-white/10'}
                 `}
               >
                 <span className={`font-bold text-sm ${isSelected ? 'text-nexus-green' : 'text-nexus-light-text dark:text-white'}`}>{cat}</span>
                 {isSelected ? (
                   <div className="w-6 h-6 bg-nexus-green rounded-full flex items-center justify-center animate-in zoom-in shadow-lg shadow-nexus-green/30">
                     <Check size={14} className="text-white" />
                   </div>
                 ) : (
                    <div className="w-6 h-6 rounded-full border-2 border-black/10 dark:border-white/10" />
                 )}
               </button>
             );
           })}
        </div>
      </div>

      {/* Account Actions */}
      <div className="bg-white dark:bg-nexus-surface/50 rounded-3xl p-2 border border-black/5 dark:border-white/5 space-y-1">
         <button 
            onClick={onNavigateSupport}
            className="w-full text-left px-4 py-3 hover:bg-black/5 dark:hover:bg-white/5 rounded-xl flex items-center gap-2 transition-colors text-nexus-light-text dark:text-white font-medium"
         >
            <Headphones size={18} className="text-nexus-blue" />
            Help & Support
         </button>
         <div className="h-px bg-black/5 dark:bg-white/5 mx-4" />
         <button 
            onClick={onLogout}
            className="w-full text-left px-4 py-3 text-red-500 hover:bg-red-500/10 rounded-xl flex items-center gap-2 transition-colors font-bold"
         >
            <LogOut size={18} />
            Log Out
         </button>
      </div>
    </div>
  );
};