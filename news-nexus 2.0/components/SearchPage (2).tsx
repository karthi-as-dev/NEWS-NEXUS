import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Article, Category } from '../types';
import { ArticleCard } from './ArticleCard';
import { Search, Globe, ArrowLeft, Loader2, Library, X, Filter, TrendingUp, Clock, Sparkles, Zap } from 'lucide-react';
import { searchNews } from '../services/geminiService';

interface SearchPageProps {
  localFeed: Article[];
  onArticlePress: (article: Article) => void;
  onBack: () => void;
  onLike: (id: string) => void;
  onDislike: (id: string) => void;
  likedIds: Set<string>;
  dislikedIds: Set<string>;
  onFollow: (source: string) => void;
  followedSources: Set<string>;
  onSave: (article: Article) => void;
  savedIds: Set<string>;
  onShowLess: (id: string) => void;
}

export const SearchPage: React.FC<SearchPageProps> = ({ 
  localFeed, 
  onArticlePress, 
  onBack,
  onLike,
  onDislike,
  likedIds,
  dislikedIds,
  onFollow,
  followedSources,
  onSave,
  savedIds,
  onShowLess
}) => {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'library' | 'web'>('library');
  const [isSearching, setIsSearching] = useState(false);
  const [webResults, setWebResults] = useState<Article[]>([]);
  const [hasSearchedWeb, setHasSearchedWeb] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [sortBy, setSortBy] = useState<'relevance' | 'date' | 'source'>('relevance');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Load search history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('nexus_search_history');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to parse search history:', error);
        localStorage.removeItem('nexus_search_history');
      }
    }
  }, []);

  // Save search to history
  const saveSearchToHistory = useCallback((searchQuery: string) => {
    if (!searchQuery.trim()) return;
    
    const updated = [searchQuery, ...recentSearches.filter(s => s !== searchQuery)].slice(0, 10);
    setRecentSearches(updated);
    localStorage.setItem('nexus_search_history', JSON.stringify(updated));
  }, [recentSearches]);

  // Enhanced search function with better error handling and caching
  const handleSearch = useCallback(async (e?: React.FormEvent, searchQuery?: string) => {
    if (e) e.preventDefault();
    
    const finalQuery = searchQuery || query;
    if (!finalQuery.trim()) return;

    // Update query if using suggested search
    if (searchQuery) {
      setQuery(searchQuery);
    }

    setActiveTab('web');
    setIsSearching(true);
    setWebResults([]);
    saveSearchToHistory(finalQuery);
    
    try {
      const results = await searchNews(finalQuery);
      setWebResults(results || []);
      setHasSearchedWeb(true);
    } catch (error) {
      console.error('Search failed:', error);
      setWebResults([]);
      // You could add a toast notification here for better UX
    } finally {
      setIsSearching(false);
    }
  }, [query, saveSearchToHistory]);

  // Enhanced local filtering with category and sorting
  const getFilteredLocal = () => {
    let filtered = localFeed.filter(a => {
      const matchesQuery = !query || 
        a.title.toLowerCase().includes(query.toLowerCase()) || 
        a.shortDescription.toLowerCase().includes(query.toLowerCase()) ||
        a.category.toLowerCase().includes(query.toLowerCase()) ||
        a.source.toLowerCase().includes(query.toLowerCase()) ||
        a.author.toLowerCase().includes(query.toLowerCase());
      
      const matchesCategory = selectedCategory === 'all' || a.category.toString() === selectedCategory;
      
      return matchesQuery && matchesCategory;
    });

    // Apply sorting
    switch (sortBy) {
      case 'date':
        filtered.sort((a, b) => {
          // Simple timestamp comparison (in real app, parse actual dates)
          return b.timestamp.localeCompare(a.timestamp);
        });
        break;
      case 'source':
        filtered.sort((a, b) => a.source.localeCompare(b.source));
        break;
      case 'relevance':
      default:
        // Keep original order for relevance
        break;
    }

    return filtered;
  };

  const filteredLocal = useMemo(() => getFilteredLocal(), [localFeed, query, selectedCategory, sortBy]);

  // Trending topics and suggestions
  const trendingTopics = [
    'AI Technology', 'Climate Summit', 'Space Exploration', 'Cryptocurrency', 
    'Electric Vehicles', 'Quantum Computing', 'Renewable Energy', 'Biotechnology'
  ];

  const categories = [
    'all', 'Tech', 'Business', 'Politics', 'Science', 'Health', 
    'Sports', 'Entertainment', 'Global', 'Crypto'
  ] as const;

  // Memoized input change handler to prevent cursor jumping
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  }, []);

  // Memoized clear handler
  const handleClear = useCallback(() => {
    setQuery('');
    setTimeout(() => {
      if (searchInputRef.current) {
        searchInputRef.current.focus();
      }
    }, 0);
  }, []);

  return (
    <div className="min-h-screen bg-nexus-light-bg dark:bg-nexus-navy pb-24 animate-in slide-in-from-right duration-300">
       {/* Enhanced Search Header */}
       <div className="sticky top-0 z-50 bg-nexus-light-bg/95 dark:bg-nexus-navy/95 backdrop-blur-xl border-b border-black/5 dark:border-white/5">
         <div className="px-4 h-20 flex items-center gap-3">
           <button onClick={onBack} className="p-2 -ml-2 text-nexus-light-text dark:text-white hover:text-nexus-green transition-colors">
             <ArrowLeft size={24} />
           </button>
           <form onSubmit={handleSearch} className="flex-1 relative group">
              <input 
                ref={searchInputRef}
                type="text" 
                placeholder="Search news, topics, sources..." 
                value={query}
                onChange={handleInputChange}
                className="w-full bg-white dark:bg-nexus-surface rounded-2xl py-3 pl-12 pr-20 text-nexus-light-text dark:text-white placeholder:text-nexus-light-muted dark:placeholder:text-nexus-muted focus:outline-none focus:ring-2 focus:ring-nexus-green shadow-sm transition-all"
                autoFocus
              />
              <Search className="absolute left-4 top-3.5 text-nexus-light-muted dark:text-nexus-muted group-focus-within:text-nexus-green transition-colors" size={20} />
              <div className="absolute right-2 top-2 flex items-center gap-1">
                {query.length > 0 && (
                  <button 
                    type="button"
                    onClick={handleClear}
                    className="p-1 text-nexus-light-muted dark:text-nexus-muted hover:text-nexus-orange rounded-lg"
                  >
                    <X size={16} />
                  </button>
                )}
                <button 
                  type="button"
                  onClick={() => setShowFilters(!showFilters)}
                  className={`p-1 rounded-lg transition-colors ${showFilters ? 'text-nexus-blue bg-nexus-blue/10' : 'text-nexus-light-muted dark:text-nexus-muted hover:text-nexus-blue'}`}
                >
                  <Filter size={16} />
                </button>
              </div>
           </form>
         </div>

         {/* Filters Panel */}
         {showFilters && (
           <div className="px-4 pb-4 border-t border-black/5 dark:border-white/5 animate-in slide-in-from-top-2">
             <div className="flex flex-wrap items-center gap-4 pt-4">
               {/* Category Filter */}
               <div className="flex items-center gap-2">
                 <span className="text-xs font-bold text-nexus-light-muted dark:text-nexus-muted uppercase tracking-wider">Category:</span>
                 <select 
                   value={selectedCategory}
                   onChange={(e) => setSelectedCategory(e.target.value as Category | 'all')}
                   className="bg-white dark:bg-nexus-surface border border-black/10 dark:border-white/10 rounded-lg px-3 py-1 text-sm text-nexus-light-text dark:text-white focus:outline-none focus:ring-1 focus:ring-nexus-green"
                 >
                   {categories.map(cat => (
                     <option key={cat} value={cat}>
                       {cat === 'all' ? 'All Categories' : cat}
                     </option>
                   ))}
                 </select>
               </div>

               {/* Sort Filter */}
               <div className="flex items-center gap-2">
                 <span className="text-xs font-bold text-nexus-light-muted dark:text-nexus-muted uppercase tracking-wider">Sort:</span>
                 <select 
                   value={sortBy}
                   onChange={(e) => setSortBy(e.target.value as 'relevance' | 'date' | 'source')}
                   className="bg-white dark:bg-nexus-surface border border-black/10 dark:border-white/10 rounded-lg px-3 py-1 text-sm text-nexus-light-text dark:text-white focus:outline-none focus:ring-1 focus:ring-nexus-green"
                 >
                   <option value="relevance">Relevance</option>
                   <option value="date">Date</option>
                   <option value="source">Source</option>
                 </select>
               </div>
             </div>
           </div>
         )}
       </div>

       {/* Recent Searches & Trending (when no query) */}
       {!query && (
         <div className="px-4 py-6">
           {/* Recent Searches */}
           {recentSearches.length > 0 && (
             <div className="mb-6">
               <h3 className="text-nexus-light-text dark:text-white font-bold mb-3 flex items-center">
                 <Clock size={18} className="mr-2 text-nexus-blue" />
                 Recent Searches
               </h3>
               <div className="flex flex-wrap gap-2">
                 {recentSearches.slice(0, 5).map((search, idx) => (
                   <button 
                     key={idx}
                     onClick={() => handleSearch(undefined, search)}
                     className="px-3 py-2 bg-nexus-light-surface dark:bg-nexus-surface border border-black/5 dark:border-white/10 rounded-xl text-sm font-medium text-nexus-light-text dark:text-white hover:border-nexus-green hover:text-nexus-green transition-colors"
                   >
                     {search}
                   </button>
                 ))}
               </div>
             </div>
           )}

           {/* Trending Topics */}
           <div className="mb-6">
             <h3 className="text-nexus-light-text dark:text-white font-bold mb-3 flex items-center">
               <TrendingUp size={18} className="mr-2 text-nexus-orange" />
               Trending Topics
             </h3>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
               {trendingTopics.map((topic, idx) => (
                 <button 
                   key={idx}
                   onClick={() => handleSearch(undefined, topic)}
                   className="p-4 bg-gradient-to-br from-nexus-light-surface to-white dark:from-nexus-surface dark:to-nexus-navy/50 border border-black/5 dark:border-white/10 rounded-2xl text-left hover:border-nexus-blue hover:shadow-lg transition-all group"
                 >
                   <div className="flex items-center justify-between mb-2">
                     <Sparkles size={16} className="text-nexus-blue group-hover:text-nexus-green transition-colors" />
                     <span className="text-xs text-nexus-light-muted dark:text-nexus-muted">#{idx + 1}</span>
                   </div>
                   <div className="font-bold text-sm text-nexus-light-text dark:text-white group-hover:text-nexus-blue transition-colors">
                     {topic}
                   </div>
                 </button>
               ))}
             </div>
           </div>
         </div>
       )}

       {/* Scope Tabs (only when there's a query) */}
       {query && (
         <div className="px-4 py-4">
            <div className="flex bg-black/5 dark:bg-white/5 p-1 rounded-xl max-w-lg mx-auto md:mx-0">
              <button 
                onClick={() => setActiveTab('library')}
                className={`flex-1 py-3 rounded-lg flex items-center justify-center gap-2 font-bold text-sm transition-all ${activeTab === 'library' ? 'bg-white dark:bg-nexus-surface text-nexus-light-text dark:text-white shadow-md' : 'text-nexus-light-muted dark:text-nexus-muted hover:text-nexus-light-text dark:hover:text-white'}`}
              >
                 <Library size={16} />
                 In Feed
                 {filteredLocal.length > 0 && <span className="bg-nexus-green/20 text-nexus-green px-2 py-0.5 rounded-full text-xs font-bold">{filteredLocal.length}</span>}
              </button>
              <button 
                onClick={() => setActiveTab('web')}
                className={`flex-1 py-3 rounded-lg flex items-center justify-center gap-2 font-bold text-sm transition-all ${activeTab === 'web' ? 'bg-white dark:bg-nexus-surface text-nexus-blue shadow-md' : 'text-nexus-light-muted dark:text-nexus-muted hover:text-nexus-blue'}`}
              >
                 <Globe size={16} />
                 Global Web
                 {webResults.length > 0 && <span className="bg-nexus-blue/20 text-nexus-blue px-2 py-0.5 rounded-full text-xs font-bold">{webResults.length}</span>}
              </button>
            </div>
         </div>
       )}

       {/* Content Area */}
       <div className="px-4">
          {!query ? (
            // Show welcome state when no query
            <div className="text-center py-20 px-8">
              <div className="w-24 h-24 bg-nexus-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
                 <Search size={48} className="text-nexus-green" />
              </div>
              <h2 className="text-nexus-light-text dark:text-white font-bold text-2xl mb-3">Discover News Intelligence</h2>
              <p className="text-nexus-light-muted dark:text-nexus-muted leading-relaxed max-w-md mx-auto">
                Search your local feed or explore global news powered by Gemini 2.0 Flash with real-time fact checking and bias analysis.
              </p>
            </div>
          ) : activeTab === 'library' ? (
             // Local feed results
             <div>
               {filteredLocal.length > 0 && (
                 <div className="mb-4 flex items-center justify-between">
                   <p className="text-sm text-nexus-light-muted dark:text-nexus-muted">
                     Found {filteredLocal.length} result{filteredLocal.length !== 1 ? 's' : ''} in your feed
                   </p>
                 </div>
               )}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {filteredLocal.length > 0 ? (
                   filteredLocal.map(article => (
                     <ArticleCard 
                       key={article.id}
                       article={article}
                       onPress={onArticlePress}
                       onLike={onLike}
                       onDislike={onDislike}
                       likeStatus={likedIds.has(article.id) ? 'liked' : dislikedIds.has(article.id) ? 'disliked' : null}
                       onFollow={onFollow}
                       isFollowed={followedSources.has(article.source)}
                       onSave={onSave}
                       isSaved={savedIds.has(article.id)}
                       onShowLess={onShowLess}
                     />
                   ))
                 ) : (
                   <div className="col-span-1 md:col-span-2 text-center py-20">
                      <Library size={48} className="mx-auto mb-4 text-nexus-light-muted dark:text-nexus-muted opacity-50" />
                      <p className="text-nexus-light-text dark:text-white font-bold mb-2">No matches in your feed</p>
                      <p className="text-nexus-light-muted dark:text-nexus-muted text-sm mb-6">
                        Try adjusting your filters or search the global web for "{query}"
                      </p>
                      <button 
                        onClick={() => handleSearch()}
                        className="px-6 py-3 bg-nexus-blue text-white rounded-xl font-bold hover:bg-nexus-blue/90 transition-colors flex items-center gap-2 mx-auto"
                      >
                        <Zap size={18} />
                        Search Global Web
                      </button>
                   </div>
                 )}
               </div>
             </div>
          ) : (
             // Global web results
             <div>
                {!hasSearchedWeb && !isSearching && (
                   <div className="text-center py-20 px-8">
                     <div className="w-20 h-20 bg-nexus-blue/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Globe size={40} className="text-nexus-blue" />
                     </div>
                     <p className="text-nexus-light-text dark:text-white font-bold text-lg mb-2">Search Global Intelligence</p>
                     <p className="text-sm text-nexus-light-muted dark:text-nexus-muted leading-relaxed mb-6 max-w-md mx-auto">
                       Access real-time news from thousands of sources worldwide with AI-powered fact checking and bias analysis.
                     </p>
                     <button 
                       onClick={() => handleSearch()}
                       className="px-6 py-3 bg-nexus-blue text-white rounded-xl font-bold hover:bg-nexus-blue/90 transition-colors flex items-center gap-2 mx-auto"
                     >
                       <Search size={18} />
                       Search for "{query}"
                     </button>
                   </div>
                )}

                {isSearching && (
                   <div className="text-center py-32">
                     <Loader2 size={48} className="mx-auto mb-6 text-nexus-blue animate-spin" />
                     <p className="text-nexus-light-text dark:text-white font-medium animate-pulse mb-2">Scanning global networks...</p>
                     <p className="text-nexus-light-muted dark:text-nexus-muted text-xs">Powered by Gemini 2.0 Flash • Analyzing credibility & bias</p>
                   </div>
                )}

                {webResults.length > 0 && (
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm text-nexus-light-muted dark:text-nexus-muted">
                      Found {webResults.length} global result{webResults.length !== 1 ? 's' : ''} for "{query}"
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {webResults.map(article => (
                     <ArticleCard 
                       key={article.id}
                       article={article}
                       onPress={onArticlePress}
                       onLike={onLike}
                       onDislike={onDislike}
                       likeStatus={likedIds.has(article.id) ? 'liked' : dislikedIds.has(article.id) ? 'disliked' : null}
                       onFollow={onFollow}
                       isFollowed={followedSources.has(article.source)}
                       onSave={onSave}
                       isSaved={savedIds.has(article.id)}
                       onShowLess={onShowLess}
                     />
                  ))}
                </div>
                
                {hasSearchedWeb && webResults.length === 0 && !isSearching && (
                   <div className="text-center py-20">
                     <Globe size={48} className="mx-auto mb-4 text-nexus-light-muted dark:text-nexus-muted opacity-50" />
                     <p className="text-nexus-light-text dark:text-white font-bold mb-2">No global results found</p>
                     <p className="text-nexus-light-muted dark:text-nexus-muted text-sm">
                       Try different keywords or check your internet connection
                     </p>
                   </div>
                )}
             </div>
          )}
       </div>
    </div>
  );
};