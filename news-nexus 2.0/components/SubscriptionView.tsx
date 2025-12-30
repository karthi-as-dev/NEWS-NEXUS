import React, { useState } from 'react';
import { User } from '../types';
import { Check, X, Shield, Zap, Layers, ArrowLeft, Star, Crown } from 'lucide-react';

interface SubscriptionViewProps {
  user: User | null;
  onUpgrade: (user: User) => void;
  onBack: () => void;
}

export const SubscriptionView: React.FC<SubscriptionViewProps> = ({ user, onUpgrade, onBack }) => {
  const [loading, setLoading] = useState(false);

  const handleSubscribe = () => {
    if (!user) return;
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
        const upgradedUser: User = { ...user, isPremium: true, plan: 'premium' };
        onUpgrade(upgradedUser);
        setLoading(false);
        onBack();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-nexus-light-bg dark:bg-nexus-navy pb-20 animate-in slide-in-from-bottom duration-300">
       {/* Header */}
       <div className="sticky top-0 z-50 bg-white/90 dark:bg-nexus-navy/90 backdrop-blur-xl border-b border-black/5 dark:border-white/5 px-4 h-16 flex items-center justify-between">
         <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 -ml-2 text-nexus-light-text dark:text-white hover:text-nexus-green transition-colors">
            <ArrowLeft size={24} />
            </button>
            <span className="font-bold text-lg text-nexus-light-text dark:text-white">Premium Plans</span>
         </div>
       </div>

       <div className="p-6 max-w-4xl mx-auto">
          <div className="text-center mb-10">
              <h1 className="text-3xl font-display font-bold text-nexus-light-text dark:text-white mb-3">
                  Unlock the full power of <span className="text-nexus-green">Nexus</span>
              </h1>
              <p className="text-nexus-light-muted dark:text-nexus-muted">
                  Choose the plan that fits your intelligence needs.
              </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Free Plan */}
              <div className="bg-white dark:bg-nexus-surface rounded-3xl p-8 border border-black/5 dark:border-white/5 flex flex-col relative opacity-80 hover:opacity-100 transition-opacity">
                  <h3 className="text-xl font-bold text-nexus-light-text dark:text-white mb-2">Basic Access</h3>
                  <div className="text-4xl font-display font-bold text-nexus-light-text dark:text-white mb-6">Free</div>
                  
                  <ul className="space-y-4 mb-8 flex-1">
                      <li className="flex items-center gap-3 text-sm text-nexus-light-text dark:text-gray-300">
                          <Check size={16} className="text-nexus-green" /> Standard News Feed
                      </li>
                      <li className="flex items-center gap-3 text-sm text-nexus-light-text dark:text-gray-300">
                          <Check size={16} className="text-nexus-green" /> Basic AI Summaries
                      </li>
                      <li className="flex items-center gap-3 text-sm text-nexus-light-text dark:text-gray-300">
                          <Check size={16} className="text-nexus-green" /> Daily Weather
                      </li>
                      <li className="flex items-center gap-3 text-sm text-gray-400">
                          <X size={16} /> Ad-Free Experience
                      </li>
                      <li className="flex items-center gap-3 text-sm text-gray-400">
                          <X size={16} /> Deep Strategic Analysis
                      </li>
                  </ul>

                  <button 
                    disabled
                    className="w-full py-4 rounded-xl font-bold text-sm bg-black/5 dark:bg-white/5 text-nexus-light-muted dark:text-nexus-muted cursor-default"
                  >
                      Current Plan
                  </button>
              </div>

              {/* Premium Plan */}
              <div className="bg-nexus-navy dark:bg-black/40 rounded-3xl p-8 border border-nexus-green/30 flex flex-col relative overflow-hidden shadow-2xl">
                  <div className="absolute top-0 right-0 bg-nexus-green text-nexus-navy text-xs font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                      Most Popular
                  </div>
                  <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-nexus-green/20 rounded-full blur-3xl pointer-events-none" />

                  <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                      Nexus Pro <Crown size={18} className="text-nexus-orange" />
                  </h3>
                  <div className="flex items-baseline gap-2 mb-6">
                      <span className="text-4xl font-display font-bold text-white">$4.99</span>
                      <span className="text-nexus-muted">/month</span>
                  </div>
                  
                  <ul className="space-y-4 mb-8 flex-1 relative z-10">
                      <li className="flex items-center gap-3 text-sm text-white">
                          <Shield size={16} className="text-nexus-green" /> 
                          <span className="font-bold">Ad-Free Experience</span>
                      </li>
                      <li className="flex items-center gap-3 text-sm text-white">
                          <Layers size={16} className="text-nexus-green" /> 
                          <span className="font-bold">Deep Dive Analysis Feed</span>
                      </li>
                      <li className="flex items-center gap-3 text-sm text-white">
                          <Zap size={16} className="text-nexus-green" /> 
                          <span>Unlimited AI Chat & Image Edits</span>
                      </li>
                      <li className="flex items-center gap-3 text-sm text-white">
                          <Star size={16} className="text-nexus-green" /> 
                          <span>Premium Executive Briefs</span>
                      </li>
                  </ul>

                  {user?.isPremium ? (
                      <button 
                        className="w-full py-4 rounded-xl font-bold text-sm bg-nexus-green text-nexus-navy cursor-default"
                      >
                          Active Subscription
                      </button>
                  ) : (
                      <button 
                        onClick={handleSubscribe}
                        disabled={loading}
                        className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-nexus-green to-nexus-blue text-white shadow-lg hover:shadow-nexus-green/30 hover:scale-[1.02] transition-all relative z-10 flex items-center justify-center gap-2"
                      >
                          {loading ? "Processing..." : "Upgrade Now"}
                      </button>
                  )}
                  <p className="text-xs text-center text-white/40 mt-3">Cancel anytime. Secure payment.</p>
              </div>
          </div>
       </div>
    </div>
  );
};