
import React, { useState, useEffect, useRef } from 'react';
import { Article, FactCheckResult } from '../types';
import { Share2, Bookmark, MoreHorizontal, Sparkles, X, Check, ThumbsUp, ThumbsDown, MessageSquare, EyeOff, Flag, ShieldCheck, ShieldAlert, Loader2, AlertTriangle } from 'lucide-react';
import { summarizeArticleContent, factCheckArticle } from '../services/geminiService';
import { useCachedImage } from '../hooks/useCachedImage';

interface ArticleCardProps {
  article: Article;
  onPress: (article: Article) => void;
  onLike: (id: string) => void;
  onDislike: (id: string) => void;
  likeStatus: 'liked' | 'disliked' | null;
  onFollow: (source: string) => void;
  isFollowed: boolean;
  onSave: (article: Article) => void;
  isSaved: boolean;
  onShowLess: (id: string) => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ 
  article, 
  onPress, 
  onLike, 
  onDislike, 
  likeStatus,
  onFollow,
  isFollowed,
  onSave,
  isSaved,
  onShowLess
}) => {
  const [summary, setSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  
  // Fact Check State
  const [isChecking, setIsChecking] = useState(false);
  const [checkResult, setCheckResult] = useState<FactCheckResult | null>(null);

  const menuRef = useRef<HTMLDivElement>(null);
  
  // Use cached image for offline support
  const cachedImageUrl = useCachedImage(article.imageUrl);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };

    if (showMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showMenu]);

  const handleSummarize = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (summary) return; // Already summarized
    
    setIsSummarizing(true);
    const result = await summarizeArticleContent(article.summary);
    setSummary(result);
    setIsSummarizing(false);
  };

  const handleFactCheck = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (checkResult) return;
    
    setIsChecking(true);
    const result = await factCheckArticle(article.title, article.summary);
    setCheckResult(result);
    setIsChecking(false);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    onLike(article.id);
  };

  const handleDislike = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDislike(article.id);
  };

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSave(article);
  };

  const handleShowLess = (e: React.MouseEvent) => {
    e.stopPropagation();
    onShowLess(article.id);
    setShowMenu(false);
  };

  const handleReport = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Placeholder for report functionality
    setShowMenu(false);
  };

  return (
    <div 
      onClick={() => onPress(article)}
      className="relative w-full bg-nexus-light-surface dark:bg-nexus-surface rounded-3xl overflow-hidden shadow-xl dark:shadow-2xl border border-black/5 dark:border-white/5 active:scale-[0.99] transition-all duration-300 cursor-pointer group flex flex-col h-full"
    >
      {/* Image Section - Responsive Aspect Ratio */}
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={cachedImageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-nexus-light-surface dark:from-nexus-surface via-transparent to-transparent" />
        
        {/* Category Tag */}
        <div className="absolute top-4 left-4 bg-nexus-navy/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
          <span className="text-nexus-green text-xs font-bold uppercase tracking-wider">
            {article.category}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 relative -mt-12 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
            <div className="flex items-center flex-wrap gap-2 text-white dark:text-nexus-muted text-xs font-medium drop-shadow-md dark:drop-shadow-none z-10 relative flex-1 mr-2">
                <span className="truncate max-w-[150px]">{article.source}</span>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onFollow(article.source);
                    }}
                    className={`
                        px-2 py-0.5 rounded-full text-[10px] font-bold transition-all uppercase tracking-wider
                        ${isFollowed
                            ? 'bg-nexus-green text-nexus-navy shadow-[0_0_10px_rgba(29,185,84,0.4)]'
                            : 'bg-black/30 dark:bg-white/10 hover:bg-nexus-green/20 backdrop-blur-md text-white border border-white/20'}
                    `}
                >
                    {isFollowed ? 'Following' : '+ Follow'}
                </button>
                <span>•</span>
                <span>{article.timestamp}</span>
            </div>
            
            <div className="relative z-20" ref={menuRef}>
                <button 
                  onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
                  className="p-1 rounded-full text-white/80 dark:text-white/50 hover:bg-white/10 transition-colors"
                >
                    <MoreHorizontal size={18} />
                </button>
                
                {showMenu && (
                    <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-nexus-surface rounded-xl shadow-xl border border-black/5 dark:border-white/10 overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200">
                        <button 
                            onClick={handleShowLess}
                            className="w-full text-left px-4 py-3 text-sm hover:bg-black/5 dark:hover:bg-white/5 flex items-center gap-2 text-nexus-light-text dark:text-white transition-colors"
                        >
                            <EyeOff size={16} className="text-nexus-light-muted dark:text-nexus-muted" />
                            Show less like this
                        </button>
                        <button 
                            onClick={handleReport}
                            className="w-full text-left px-4 py-3 text-sm hover:bg-black/5 dark:hover:bg-white/5 flex items-center gap-2 text-red-500 transition-colors"
                        >
                            <Flag size={16} />
                            Report issue
                        </button>
                    </div>
                )}
            </div>
        </div>

        <h3 className="text-xl font-bold text-nexus-light-text dark:text-white leading-tight mb-3 font-display">
          {article.title}
        </h3>

        <p className="text-nexus-light-muted dark:text-nexus-muted text-sm leading-relaxed line-clamp-3 mb-4">
          {article.shortDescription}
        </p>

        {/* Spacer to push interactions to bottom */}
        <div className="flex-1" />

        {/* AI Summary Section */}
        <div className={`mt-2 transition-all duration-500 ease-in-out`}>
          {!summary ? (
            <button 
              onClick={handleSummarize}
              disabled={isSummarizing}
              className={`
                w-full flex items-center justify-center space-x-2 py-3 rounded-xl transition-all group/btn border
                ${isSummarizing 
                  ? 'bg-nexus-purple/10 border-nexus-purple/50 animate-pulse cursor-not-allowed' 
                  : 'bg-nexus-purple/5 hover:bg-nexus-purple/10 border-nexus-purple/20'}
              `}
            >
              <Sparkles size={16} className={`text-nexus-purple ${isSummarizing ? 'animate-spin' : ''}`} />
              <span className={`text-nexus-purple font-semibold text-sm ${isSummarizing ? 'animate-pulse' : ''}`}>
                {isSummarizing ? 'Nexus AI is Analyzing...' : 'AI Summarize'}
              </span>
            </button>
          ) : (
            <div className="bg-white dark:bg-nexus-navy/50 p-4 rounded-xl border border-nexus-purple/20 relative overflow-hidden shadow-sm">
               <div className="absolute top-0 left-0 w-1 h-full bg-nexus-purple" />
               <div className="flex items-center space-x-2 mb-2">
                  <Sparkles size={14} className="text-nexus-purple" />
                  <span className="text-xs font-bold text-nexus-purple uppercase tracking-wider">Nexus Intelligence</span>
               </div>
               <div className="text-sm text-nexus-light-text dark:text-gray-300 leading-relaxed whitespace-pre-line animate-in fade-in duration-500">
                 {summary}
               </div>
            </div>
          )}
        </div>

        {/* Interactive Fact Check / Bias Verifier */}
        <div className="mt-4">
            {!checkResult ? (
                <button
                    onClick={handleFactCheck}
                    disabled={isChecking}
                    className={`
                      w-full flex items-center justify-between p-3 rounded-xl border transition-all duration-300
                      ${isChecking 
                        ? 'bg-nexus-blue/10 border-nexus-blue/50 animate-pulse' 
                        : 'bg-black/5 dark:bg-white/5 border-black/5 dark:border-white/5 hover:bg-black/10 dark:hover:bg-white/10'}
                    `}
                >
                    <div className="flex items-center gap-2">
                        {isChecking ? <Loader2 size={16} className="animate-spin text-nexus-blue" /> : <ShieldCheck size={16} className="text-nexus-blue" />}
                        <span className="text-xs font-bold text-nexus-light-text dark:text-white uppercase tracking-wider">
                            {isChecking ? 'Verifying Sources...' : 'Verify Facts & Bias'}
                        </span>
                    </div>
                    {!isChecking && <span className="text-[10px] text-nexus-light-muted dark:text-nexus-muted">Tap to check</span>}
                </button>
            ) : (
                <div className="p-3 bg-black/5 dark:bg-nexus-surface/50 rounded-xl border border-black/5 dark:border-white/5 animate-in fade-in duration-500">
                    <div className="flex items-center justify-between mb-3">
                         <div className="flex items-center gap-2">
                            {checkResult.verified ? (
                                <Check size={16} className="text-nexus-green" />
                            ) : (
                                <AlertTriangle size={16} className="text-nexus-orange" />
                            )}
                            <span className={`text-xs font-bold uppercase tracking-wider ${checkResult.verified ? 'text-nexus-green' : 'text-nexus-orange'}`}>
                                {checkResult.label}
                            </span>
                         </div>
                         <div className="text-[10px] text-nexus-light-muted dark:text-nexus-muted font-mono">
                            Verified via Google
                         </div>
                    </div>
                    
                    {/* Bias Percent Bar */}
                    <div className="mb-2">
                        <div className="flex justify-between text-[10px] text-nexus-light-muted dark:text-nexus-muted mb-1 font-bold uppercase">
                             <span>Bias: {checkResult.biasLean} ({checkResult.biasPercent}%)</span>
                        </div>
                        <div className="h-2 bg-black/10 dark:bg-white/10 rounded-full w-full overflow-hidden flex relative">
                            {/* Center Marker */}
                            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-black/20 dark:bg-white/20 z-10" />
                            
                            {/* Bar fill based on lean */}
                            {checkResult.biasLean === 'Left' ? (
                                <div 
                                    className="h-full bg-nexus-blue rounded-l-full ml-auto"
                                    style={{ width: `${checkResult.biasPercent / 2}%`, marginRight: '50%' }}
                                />
                            ) : checkResult.biasLean === 'Right' ? (
                                <div 
                                    className="h-full bg-nexus-orange rounded-r-full mr-auto"
                                    style={{ width: `${checkResult.biasPercent / 2}%`, marginLeft: '50%' }}
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <div className="w-2 h-2 rounded-full bg-gray-400" />
                                </div>
                            )}
                        </div>
                        <div className="flex justify-between text-[8px] text-nexus-light-muted dark:text-nexus-muted mt-1 font-medium px-0.5">
                            <span className={checkResult.biasLean === 'Left' ? "text-nexus-blue" : ""}>Left</span>
                            <span className={checkResult.biasLean === 'Center' ? "text-gray-400" : ""}>Center</span>
                            <span className={checkResult.biasLean === 'Right' ? "text-nexus-orange" : ""}>Right</span>
                        </div>
                    </div>
                    
                    <p className="text-xs text-nexus-light-text dark:text-gray-300 leading-tight">
                        {checkResult.explanation}
                    </p>
                </div>
            )}
        </div>

        {/* Footer Interactions */}
        <div className="mt-4 flex items-center justify-between pt-4 border-t border-black/5 dark:border-white/5">
          <div className="flex space-x-4">
             <button 
               onClick={handleLike}
               className={`flex items-center space-x-1 transition-colors ${likeStatus === 'liked' ? 'text-nexus-green' : 'text-nexus-light-muted dark:text-nexus-muted hover:text-nexus-green'}`}
             >
                <ThumbsUp size={18} className={likeStatus === 'liked' ? 'fill-current' : ''} />
             </button>
             <button 
               onClick={handleDislike}
               className={`flex items-center space-x-1 transition-colors ${likeStatus === 'disliked' ? 'text-nexus-orange' : 'text-nexus-light-muted dark:text-nexus-muted hover:text-nexus-orange'}`}
             >
                <ThumbsDown size={18} className={likeStatus === 'disliked' ? 'fill-current' : ''} />
             </button>
          </div>
          
          <div className="flex items-center space-x-3 text-nexus-light-muted dark:text-nexus-muted">
            <span className="text-xs font-mono">{article.readTime}</span>
            <button 
                onClick={handleSave}
                className={`transition-colors ${isSaved ? 'text-nexus-blue fill-current' : 'hover:text-nexus-blue'}`}
            >
              <Bookmark size={18} className={isSaved ? 'fill-current' : ''} />
            </button>
            <button className="hover:text-nexus-blue transition-colors">
              <Share2 size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
