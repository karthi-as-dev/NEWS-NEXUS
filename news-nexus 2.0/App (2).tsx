

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Onboarding } from './components/Onboarding';
import { ArticleCard } from './components/ArticleCard';
import { ReaderView } from './components/ReaderView';
import { WeatherView } from './components/WeatherView';
import { BreakingNewsTicker } from './components/BreakingNewsTicker';
import { SearchPage } from './components/SearchPage';
import { ProfileView } from './components/ProfileView';
import { LoginView } from './components/LoginView';
import { SignupView } from './components/SignupView';
import { SupportView } from './components/SupportView';
import { SubscriptionView } from './components/SubscriptionView';
import { AdBanner } from './components/AdBanner';
import FloatingNewsChat from './components/FloatingNewsChat';
import { MobileHeader } from './components/MobileHeader';
import { MobileCategoryBar } from './components/MobileCategoryBar';
import { MobileNavigation } from './components/MobileNavigation';
import { useIsMobile } from './hooks/useIsMobile';
import { MOCK_ARTICLES, MOCK_WEATHER } from './constants';
import { Article, Category, ViewState, WeatherData, User } from './types';
import { Home, Compass, User as UserIcon, Search, Sun, Moon, Loader2, SlidersHorizontal, Bookmark, PanelRightOpen, PanelRightClose, X, Zap, Layers, Headphones, Lock } from 'lucide-react';
import { fetchRealtimeNews, fetchWeather } from './services/geminiService';
import { authService } from './services/authService';
import { imageCacheService } from './services/imageCacheService';
import { throttle, performanceMonitor, cache } from './services/performanceService';

const App: React.FC = () => {
  // Mobile Detection
  const isMobile = useIsMobile();

  // Authentication State
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Initial view is controlled by auth status check
  const [view, setView] = useState<ViewState>('LOGIN'); 
  const [interests, setInterests] = useState<Category[]>([]);
  const [feed, setFeed] = useState<Article[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [activeTab, setActiveTab] = useState('For You');
  const [darkMode, setDarkMode] = useState(true);
  
  // Mobile-specific state
  const [selectedMobileCategory, setSelectedMobileCategory] = useState<Category | 'all'>('all');
  
  // Sidebar State
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Data Loading State
  const [loadingRealtime, setLoadingRealtime] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasFetchedNational, setHasFetchedNational] = useState(false);
  const [hasFetchedLocal, setHasFetchedLocal] = useState(false);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | undefined>(undefined);
  const [weatherData, setWeatherData] = useState<WeatherData>(MOCK_WEATHER);

  // User interaction state
  const [likedArticles, setLikedArticles] = useState<Set<string>>(new Set());
  const [dislikedArticles, setDislikedArticles] = useState<Set<string>>(new Set());
  const [followedSources, setFollowedSources] = useState<Set<string>>(new Set());
  const [savedArticles, setSavedArticles] = useState<Set<string>>(new Set());
  const [hiddenArticles, setHiddenArticles] = useState<Set<string>>(new Set());

  const mainScrollRef = useRef<HTMLDivElement>(null);

  // Check Auth Session on Mount
  useEffect(() => {
    // Initialize image cache service
    imageCacheService.init().catch(err => console.warn('Failed to init image cache:', err));
    
    // Clear old cached images (older than 7 days)
    imageCacheService.clearOldCache().catch(err => console.warn('Failed to clear old cache:', err));
    
    const user = authService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
      // Load user interests from localStorage
      const savedInterests = localStorage.getItem(`nexus_interests_${user.id}`);
      if (savedInterests) {
        setInterests(JSON.parse(savedInterests));
      }
      // If user exists, assume onboarding is done for now or check preferences
      setView('FEED');
    } else {
      setView('LOGIN');
    }
  }, []);

  // Handle Theme Toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Get Location on Mount
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.log("Location access denied or error:", error);
        }
      );
    }
  }, []);

  // Fetch Weather when location is available
  useEffect(() => {
    if (userLocation) {
      fetchWeather(userLocation.lat, userLocation.lng).then(data => {
        if (data) {
          setWeatherData(data);
        }
      });
    }
  }, [userLocation]);

  // Optimized initial data load with caching
  useEffect(() => {
    const loadData = async () => {
      // Only fetch feed if we are in the main app flow
      if (['LOGIN', 'SIGNUP', 'ONBOARDING'].includes(view) || hasFetchedNational) return;

      const timer = performanceMonitor.startTimer('load_initial_data');
      
      // Check cache first
      const cachedNews = cache.get('national_news_page_1');
      if (cachedNews && cachedNews.length > 0) {
        setFeed(prev => {
          const existingIds = new Set(prev.map(p => p.id));
          const newItems = cachedNews.filter((n: Article) => !existingIds.has(n.id));
          return [...newItems, ...prev];
        });
        setHasFetchedNational(true);
        timer();
        return;
      }

      setLoadingRealtime(true);
      try {
        const nationalNews = await fetchRealtimeNews('national', undefined, 1);
        if (nationalNews && nationalNews.length > 0) {
          // Cache the results
          cache.set('national_news_page_1', nationalNews, 10);
          
          setFeed(prev => {
             // Avoid duplicates on initial load
             const existingIds = new Set(prev.map(p => p.id));
             const newItems = nationalNews.filter(n => !existingIds.has(n.id));
             return [...newItems, ...prev];
          });
        } else {
          setFeed(prev => [...MOCK_ARTICLES, ...prev]);
        }
        setHasFetchedNational(true);
      } catch (e) {
        console.error("Failed to load national news", e);
        if (feed.length === 0) setFeed(MOCK_ARTICLES);
      } finally {
        setLoadingRealtime(false);
        timer();
      }
    };

    loadData();
  }, [view, hasFetchedNational]);

  // Local News Fetch (Dependent on Location)
  useEffect(() => {
    const loadLocal = async () => {
      if (['LOGIN', 'SIGNUP', 'ONBOARDING'].includes(view) || !userLocation || hasFetchedLocal) return;
      
      setLoadingRealtime(true);
      try {
        const localNews = await fetchRealtimeNews('local', userLocation, 1);
        if (localNews && localNews.length > 0) {
          setFeed(prev => {
             const existingIds = new Set(prev.map(p => p.id));
             const newItems = localNews.filter(n => !existingIds.has(n.id));
             return [...newItems, ...prev];
          });
        }
        setHasFetchedLocal(true);
      } catch (e) {
         console.error("Failed to load local news", e);
      } finally {
        setLoadingRealtime(false);
      }
    };
    
    loadLocal();
  }, [view, userLocation, hasFetchedLocal]);

  // Optimized infinite scroll load with caching
  useEffect(() => {
    const loadMore = async () => {
        if (page <= 1) return;
        
        const timer = performanceMonitor.startTimer('load_more_data');
        const cacheKey = `national_news_page_${page}`;
        
        // Check cache first
        const cachedNews = cache.get(cacheKey);
        if (cachedNews && cachedNews.length > 0) {
          setFeed(prev => {
            const existingIds = new Set(prev.map(p => p.id));
            const uniqueNew = cachedNews.filter((n: Article) => !existingIds.has(n.id));
            return [...prev, ...uniqueNew];
          });
          timer();
          return;
        }
        
        setLoadingMore(true);
        try {
            // We rotate topics based on page number in the service
            const moreNews = await fetchRealtimeNews('national', undefined, page);
            
            if (moreNews && moreNews.length > 0) {
                // Cache the results
                cache.set(cacheKey, moreNews, 5);
                
                setFeed(prev => {
                    const existingIds = new Set(prev.map(p => p.id));
                    const uniqueNew = moreNews.filter(n => !existingIds.has(n.id));
                    return [...prev, ...uniqueNew];
                });
            }
        } catch (e) {
            console.error("Failed to load more news", e);
        } finally {
            setLoadingMore(false);
            timer();
        }
    };

    loadMore();
  }, [page]);

  // Optimized scroll handler with throttling
  const handleScroll = useCallback(
    throttle((e: React.UIEvent<HTMLDivElement>) => {
      if (view !== 'FEED' || loadingRealtime || loadingMore) return;
      
      const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
      // Trigger when within 100px of bottom
      if (scrollHeight - scrollTop <= clientHeight + 100) {
        setPage(prev => prev + 1);
      }
    }, 100),
    [view, loadingRealtime, loadingMore]
  );

  // Optimized filter logic with memoization
  const displayFeed = useMemo(() => {
    const timer = performanceMonitor.startTimer('filter_feed');
    
    let filtered = feed;
    
    // First, remove hidden articles
    filtered = filtered.filter(a => !hiddenArticles.has(a.id));

    // Mobile category filtering (takes precedence on mobile)
    if (isMobile && selectedMobileCategory !== 'all') {
      filtered = filtered.filter(a => a.category === selectedMobileCategory);
    }

    if (activeTab === 'For You') {
       if (interests.length > 0 && (!isMobile || selectedMobileCategory === 'all')) {
          // Only show articles from user-selected categories (unless mobile category is selected)
          filtered = filtered.filter(a => interests.includes(a.category));
       }
       // If no interests selected, show all articles
    } else if (activeTab === 'Saved') {
       filtered = filtered.filter(a => savedArticles.has(a.id));
    } else if (activeTab === 'Deep Dives') {
       // Deep Dives - Prioritize long-form or analysis pieces
       filtered = filtered.filter(a => a.biasScore !== 0 || a.readTime.includes('min read'));
    } else {
       filtered = filtered.filter(a => 
           a.category.toString().toUpperCase().includes(activeTab.toUpperCase())
       );
    }
    
    // Remove duplicates efficiently
    const seen = new Set();
    const result = filtered.filter(item => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
    
    timer();
    return result;
  }, [feed, hiddenArticles, activeTab, interests, savedArticles, isMobile, selectedMobileCategory]);

  // --- Auth Handlers ---
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    // Load user interests from localStorage
    const savedInterests = localStorage.getItem(`nexus_interests_${user.id}`);
    if (savedInterests) {
      setInterests(JSON.parse(savedInterests));
      setView('FEED');
    } else {
      // First time user, go to onboarding
      setView('ONBOARDING');
    }
  };

  const handleSignupSuccess = (user: User) => {
    setCurrentUser(user);
    setView('ONBOARDING');
  };

  const handleLogout = () => {
    authService.logout();
    setCurrentUser(null);
    setInterests([]);
    setFeed([]);
    setHasFetchedNational(false);
    setView('LOGIN');
  };

  const handleUpdateUser = async (updatedUser: User) => {
    try {
      const savedUser = await authService.updateUser(updatedUser);
      setCurrentUser(savedUser);
    } catch (e) {
      console.error("Failed to update user", e);
    }
  };

  const handleOnboardingComplete = (selectedInterests: Category[]) => {
    setInterests(selectedInterests);
    // Save interests to localStorage
    if (currentUser) {
      localStorage.setItem(`nexus_interests_${currentUser.id}`, JSON.stringify(selectedInterests));
    }
    setView('FEED');
  };

  const handleArticlePress = (article: Article) => {
    setSelectedArticle(article);
    setView('READER');
  };

  const handleBackToFeed = () => {
    setSelectedArticle(null);
    setView('FEED');
  };

  const handleLike = (id: string) => {
    setLikedArticles(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else {
        next.add(id);
        setDislikedArticles(d => { const n = new Set(d); n.delete(id); return n; });
      }
      return next;
    });
  };

  const handleDislike = (id: string) => {
    setDislikedArticles(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else {
        next.add(id);
        setLikedArticles(l => { const n = new Set(l); n.delete(id); return n; });
      }
      return next;
    });
  };

  const handleFollowSource = (source: string) => {
    setFollowedSources(prev => {
      const next = new Set(prev);
      if (next.has(source)) {
        next.delete(source);
      } else {
        next.add(source);
      }
      return next;
    });
  };

  const handleSaveArticle = (article: Article) => {
    setSavedArticles(prev => {
      const next = new Set(prev);
      if (next.has(article.id)) {
        next.delete(article.id);
      } else {
        next.add(article.id);
      }
      return next;
    });

    // If saving an article that isn't in the main feed (e.g., from search results),
    // add it to the feed so it appears in the 'Saved' tab.
    setFeed(currentFeed => {
      if (!currentFeed.find(a => a.id === article.id)) {
        return [article, ...currentFeed];
      }
      return currentFeed;
    });
  };

  const handleShowLess = (id: string) => {
    setHiddenArticles(prev => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const handleTabSelect = (tab: string) => {
      if (tab === 'Deep Dives' && !currentUser?.isPremium) {
          // Gate the tab
          setView('SUBSCRIPTION');
          setIsSidebarOpen(false);
          return;
      }
      setActiveTab(tab);
      setIsSidebarOpen(false);
      setView('FEED');
  };

  // --- View Rendering ---

  if (view === 'LOGIN') {
    return (
      <LoginView 
        onLoginSuccess={handleLoginSuccess}
        onNavigateSignup={() => setView('SIGNUP')}
      />
    );
  }

  if (view === 'SIGNUP') {
    return (
      <SignupView 
        onSignupSuccess={handleSignupSuccess}
        onNavigateLogin={() => setView('LOGIN')}
      />
    );
  }

  if (view === 'ONBOARDING') {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  if (view === 'READER' && selectedArticle) {
    return (
        <ReaderView 
            article={selectedArticle} 
            onBack={handleBackToFeed}
            user={currentUser}
            onUpgrade={() => setView('SUBSCRIPTION')}
        />
    );
  }
  
  if (view === 'WEATHER') {
    return <WeatherView weather={weatherData} onBack={() => setView('FEED')} />;
  }

  if (view === 'SUPPORT') {
    return <SupportView onBack={() => setView('PROFILE')} />;
  }
  
  if (view === 'SUBSCRIPTION') {
      return (
        <SubscriptionView 
            user={currentUser}
            onUpgrade={handleUpdateUser}
            onBack={() => setView('FEED')}
        />
      );
  }

  if (view === 'SEARCH') {
    return (
      <SearchPage 
        localFeed={feed}
        onArticlePress={handleArticlePress}
        onBack={() => setView('FEED')}
        onLike={handleLike}
        onDislike={handleDislike}
        likedIds={likedArticles}
        dislikedIds={dislikedArticles}
        onFollow={handleFollowSource}
        followedSources={followedSources}
        onSave={handleSaveArticle}
        savedIds={savedArticles}
        onShowLess={handleShowLess}
      />
    );
  }

  return (
    <div className="h-screen w-full bg-nexus-light-bg dark:bg-nexus-navy flex justify-center transition-colors duration-300 overflow-hidden">
      {/* Responsive Constraint Wrapper - Fixed Height to enable internal scrolling */}
      <div className="w-full md:max-w-3xl lg:max-w-5xl bg-nexus-light-bg dark:bg-nexus-navy relative shadow-2xl h-full flex flex-col transition-colors duration-300 border-x border-black/5 dark:border-white/5">
        
        {/* Mobile Header - Only visible on mobile */}
        {isMobile && view === 'FEED' && (
          <MobileHeader
            currentUser={currentUser}
            onSearchClick={() => setView('SEARCH')}
            onProfileClick={() => setView('PROFILE')}
            onMenuClick={() => setIsSidebarOpen(true)}
            weatherTemp={weatherData.temp}
            weatherLocation={weatherData.location}
          />
        )}

        {/* Mobile Category Bar - Only visible on mobile */}
        {isMobile && view === 'FEED' && (
          <MobileCategoryBar
            selectedCategory={selectedMobileCategory}
            onCategorySelect={setSelectedMobileCategory}
          />
        )}
        
        {/* Desktop Sticky Header - Hidden on mobile */}
        {view === 'FEED' && !isMobile ? (
          <header className="hidden md:block flex-none z-40 bg-nexus-light-bg/80 dark:bg-nexus-navy/80 backdrop-blur-xl border-b border-black/5 dark:border-white/5 transition-colors duration-300">
            <div className="px-5 py-4 flex items-center justify-between">
              <div>
                 <button 
                    onClick={() => setView('WEATHER')}
                    className="text-xs text-nexus-light-muted dark:text-nexus-muted font-medium mb-1 hover:text-nexus-blue transition-colors flex items-center gap-1"
                 >
                    {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).toUpperCase()} • <span className="text-nexus-green">{weatherData.temp}°C {weatherData.location.split(',')[0]}</span>
                 </button>
                 <h1 className="text-2xl font-display font-bold text-nexus-light-text dark:text-white tracking-tighter">
                   NEWS <span className="text-nexus-green">NEXUS</span>
                 </h1>
              </div>
              <div className="flex items-center space-x-3">
                 <button 
                   onClick={() => setDarkMode(!darkMode)}
                   className="p-2 rounded-full bg-black/5 dark:bg-white/10 text-nexus-light-text dark:text-white hover:bg-black/10 dark:hover:bg-white/20 transition-colors hidden sm:block"
                 >
                   {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                 </button>
                 
                 <div onClick={() => setView('PROFILE')} className="cursor-pointer hidden sm:block">
                    {currentUser?.avatar ? (
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-nexus-green to-nexus-blue p-[2px]">
                        <img src={currentUser.avatar} alt="Profile" className="w-full h-full rounded-full object-cover border-2 border-white dark:border-nexus-navy" />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center">
                        <UserIcon size={20} className="text-nexus-light-text dark:text-white" />
                      </div>
                    )}
                 </div>
              </div>
            </div>
            
            <BreakingNewsTicker />
            
            {/* Current Active Filter Indicator (Visual Only) */}
            <div className="px-5 py-2 border-b border-black/5 dark:border-white/5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-nexus-light-muted dark:text-nexus-muted">
                <span className="flex items-center gap-2">
                    <Layers size={14} className="text-nexus-green" />
                    Viewing: <span className="text-nexus-light-text dark:text-white">{activeTab}</span>
                </span>
                <span onClick={() => setIsSidebarOpen(true)} className="cursor-pointer hover:text-nexus-blue">Change Filter</span>
            </div>
          </header>
        ) : (
          <header className="flex-none z-40 bg-nexus-light-bg/80 dark:bg-nexus-navy/80 backdrop-blur-xl border-b border-black/5 dark:border-white/5 px-5 py-4 flex items-center justify-between">
             <h1 className="text-2xl font-display font-bold text-nexus-light-text dark:text-white">
                 My <span className="text-nexus-green">Profile</span>
             </h1>
             <button 
               onClick={() => setDarkMode(!darkMode)}
               className="p-2 rounded-full bg-black/5 dark:bg-white/10 text-nexus-light-text dark:text-white hover:bg-black/10 dark:hover:bg-white/20 transition-colors"
             >
               {darkMode ? <Sun size={18} /> : <Moon size={18} />}
             </button>
          </header>
        )}

        {/* --- RIGHT SIDEBAR NAVIGATION --- */}
        {/* Backdrop */}
        {isSidebarOpen && (
            <div 
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
                onClick={() => setIsSidebarOpen(false)}
            />
        )}
        
        {/* Panel */}
        <div className={`fixed inset-y-0 right-0 w-80 bg-white dark:bg-nexus-surface z-[70] shadow-2xl transform transition-transform duration-300 ease-out border-l border-black/5 dark:border-white/10 flex flex-col ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            <div className="p-5 border-b border-black/5 dark:border-white/10 flex items-center justify-between">
                <h2 className="font-display font-bold text-xl text-nexus-light-text dark:text-white">Explore Nexus</h2>
                <button 
                    onClick={() => setIsSidebarOpen(false)}
                    className="p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full text-nexus-light-muted dark:text-nexus-muted"
                >
                    <X size={20} />
                </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
                
                {/* Primary Feeds */}
                <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-nexus-light-muted dark:text-nexus-muted mb-2 px-2">Core Feeds</h3>
                    <button 
                        onClick={() => handleTabSelect('For You')}
                        className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center gap-3 transition-colors ${activeTab === 'For You' ? 'bg-nexus-green text-white shadow-lg shadow-nexus-green/20' : 'hover:bg-black/5 dark:hover:bg-white/5 text-nexus-light-text dark:text-white'}`}
                    >
                        <Zap size={18} /> For You
                    </button>
                    <button 
                        onClick={() => handleTabSelect('Saved')}
                        className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center gap-3 transition-colors ${activeTab === 'Saved' ? 'bg-nexus-blue text-white shadow-lg shadow-nexus-blue/20' : 'hover:bg-black/5 dark:hover:bg-white/5 text-nexus-light-text dark:text-white'}`}
                    >
                        <Bookmark size={18} /> Saved
                    </button>
                    <button 
                        onClick={() => handleTabSelect('Deep Dives')}
                        className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center justify-between transition-colors ${activeTab === 'Deep Dives' ? 'bg-nexus-purple text-white shadow-lg shadow-nexus-purple/20' : 'hover:bg-black/5 dark:hover:bg-white/5 text-nexus-light-text dark:text-white'}`}
                    >
                        <div className="flex items-center gap-3">
                            <Layers size={18} /> Deep Dives
                        </div>
                        {!currentUser?.isPremium && <Lock size={14} className="opacity-50" />}
                    </button>
                </div>

                {/* Categories */}
                <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-nexus-light-muted dark:text-nexus-muted mb-2 px-2">Topics</h3>
                    <div className="grid grid-cols-2 gap-2">
                        {['Tech', 'Business', 'Politics', 'Crypto', 'Science', 'Health', 'Sports', 'Entertainment', 'Gaming', 'Global'].map(cat => (
                            <button
                                key={cat}
                                onClick={() => handleTabSelect(cat)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${activeTab === cat ? 'border-nexus-green text-nexus-green bg-nexus-green/10' : 'border-black/5 dark:border-white/5 hover:border-black/10 dark:hover:border-white/20 text-nexus-light-text dark:text-nexus-muted'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Account Link in Sidebar (Mobile ease) */}
                <div className="pt-6 border-t border-black/5 dark:border-white/10 space-y-2">
                     <button 
                        onClick={() => { setView('SUPPORT'); setIsSidebarOpen(false); }}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-black/5 dark:hover:bg-white/5 rounded-xl transition-colors"
                     >
                        <div className="w-8 h-8 rounded-full bg-nexus-blue/20 flex items-center justify-center text-nexus-blue">
                            <Headphones size={16} />
                        </div>
                        <div className="text-left font-bold text-nexus-light-text dark:text-white">Help & Support</div>
                     </button>
                     <button 
                        onClick={() => { setView('PROFILE'); setIsSidebarOpen(false); }}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-black/5 dark:hover:bg-white/5 rounded-xl transition-colors"
                     >
                         <div className="w-8 h-8 rounded-full bg-nexus-green/20 flex items-center justify-center text-nexus-green">
                            <UserIcon size={16} />
                         </div>
                         <div className="text-left">
                             <div className="text-sm font-bold text-nexus-light-text dark:text-white">My Profile</div>
                             <div className="text-xs text-nexus-light-muted dark:text-nexus-muted">Manage Preferences</div>
                         </div>
                     </button>
                </div>
            </div>
        </div>

        {/* Main Content Area */}
        <main 
            ref={mainScrollRef}
            onScroll={handleScroll}
            className={`flex-1 p-5 overflow-y-auto no-scrollbar relative scroll-smooth ${
              isMobile ? 'pb-20' : 'pb-24'
            }`}
        >
           
           {view === 'FEED' && (
             <>
               {loadingRealtime && (
                  <div className="flex items-center justify-center p-4 space-x-2 text-nexus-green text-sm animate-pulse mb-4 bg-nexus-green/10 rounded-xl mx-2">
                    <Loader2 size={16} className="animate-spin" />
                    <span className="font-semibold">Fetching live intelligence...</span>
                  </div>
               )}
               
               {activeTab === 'Saved' && displayFeed.length === 0 && (
                   <div className="flex flex-col items-center justify-center py-20 text-nexus-light-muted dark:text-nexus-muted">
                        <div className="p-4 bg-black/5 dark:bg-white/5 rounded-full mb-4">
                            <Bookmark size={48} className="opacity-50" />
                        </div>
                        <p className="font-bold text-lg mb-2">No saved articles yet</p>
                        <p className="text-sm max-w-xs text-center">Tap the bookmark icon on any article to save it for later reading.</p>
                   </div>
               )}

               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {displayFeed.map((article, index) => (
                   <React.Fragment key={article.id}>
                       <ArticleCard 
                         article={article} 
                         onPress={handleArticlePress}
                         onLike={handleLike}
                         onDislike={handleDislike}
                         likeStatus={likedArticles.has(article.id) ? 'liked' : dislikedArticles.has(article.id) ? 'disliked' : null}
                         onFollow={handleFollowSource}
                         isFollowed={followedSources.has(article.source)}
                         onSave={handleSaveArticle}
                         isSaved={savedArticles.has(article.id)}
                         onShowLess={handleShowLess}
                       />
                       {/* Insert Ad for Free Users roughly every 4th item */}
                       {!currentUser?.isPremium && (index + 1) % 4 === 0 && (
                           <div className="md:col-span-2">
                               <AdBanner />
                           </div>
                       )}
                   </React.Fragment>
                 ))}
               </div>
               
               {/* Infinite Scroll Loader */}
               {loadingMore && (
                  <div className="flex items-center justify-center p-6 space-x-2 text-nexus-light-muted dark:text-nexus-muted">
                     <Loader2 size={24} className="animate-spin text-nexus-green" />
                     <span className="text-sm font-bold">Discovering more content...</span>
                  </div>
               )}

               {!loadingMore && displayFeed.length > 0 && activeTab !== 'Saved' && (
                 <div className="text-center text-nexus-light-muted dark:text-nexus-muted text-xs py-10 opacity-50">
                    Scroll for more
                 </div>
               )}
             </>
           )}

           {view === 'PROFILE' && (
             <ProfileView 
                currentInterests={interests}
                onUpdateInterests={setInterests}
                likedCount={likedArticles.size}
                dislikedCount={dislikedArticles.size}
                onBack={() => setView('FEED')}
                onLogout={handleLogout}
                user={currentUser}
                onUpdateUser={handleUpdateUser}
                onNavigateSupport={() => setView('SUPPORT')}
                onNavigateSubscription={() => setView('SUBSCRIPTION')}
             />
           )}

        </main>

        {/* Desktop Bottom Navigation - Hidden on mobile */}
        <nav className="hidden md:block fixed bottom-0 left-1/2 -translate-x-1/2 w-full md:max-w-3xl lg:max-w-5xl bg-white/90 dark:bg-nexus-surface/90 backdrop-blur-lg border-t border-black/5 dark:border-white/5 pb-6 pt-4 px-6 z-50 transition-colors duration-300">
          <div className="flex justify-between items-center max-w-sm mx-auto md:max-w-full md:justify-around">
             <button 
               onClick={() => {
                   setView('FEED');
                   if (activeTab === 'Saved') setActiveTab('For You');
               }}
               className={`flex flex-col items-center space-y-1 transition-colors ${view === 'FEED' ? 'text-nexus-green' : 'text-nexus-light-muted dark:text-nexus-muted'}`}
             >
               <Home size={24} fill={view === 'FEED' ? "currentColor" : "none"} className={view !== 'FEED' ? "opacity-70" : ""} />
               {view === 'FEED' && <div className="w-1 h-1 bg-nexus-green rounded-full absolute -bottom-2" />}
             </button>
             
             <button 
               onClick={() => setView('SEARCH')}
               className="flex flex-col items-center space-y-1 transition-colors text-nexus-light-muted dark:text-nexus-muted hover:text-nexus-light-text dark:hover:text-white"
             >
               <Search size={24} />
             </button>
             
             <button 
                onClick={() => setIsSidebarOpen(true)}
                className={`flex flex-col items-center space-y-1 transition-colors ${isSidebarOpen ? 'text-nexus-green' : 'text-nexus-light-muted dark:text-nexus-muted hover:text-nexus-light-text dark:hover:text-white'}`}
             >
               <Compass size={24} fill={isSidebarOpen ? "currentColor" : "none"} />
             </button>
             
             <button 
               onClick={() => setView('PROFILE')}
               className={`flex flex-col items-center space-y-1 transition-colors ${view === 'PROFILE' ? 'text-nexus-green' : 'text-nexus-light-muted dark:text-nexus-muted'}`}
             >
               <UserIcon size={24} fill={view === 'PROFILE' ? "currentColor" : "none"} className={view !== 'PROFILE' ? "opacity-70" : ""} />
               {view === 'PROFILE' && <div className="w-1 h-1 bg-nexus-green rounded-full absolute -bottom-2" />}
             </button>
          </div>
        </nav>
      </div>
      
      {/* Mobile Navigation - Only visible on mobile */}
      {isMobile && view === 'FEED' && (
        <MobileNavigation
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onWeatherClick={() => setView('WEATHER')}
          onProfileClick={() => setView('PROFILE')}
          onSupportClick={() => setView('SUPPORT')}
        />
      )}

      {/* Floating Global News Chat */}
      {view === 'FEED' && <FloatingNewsChat />}
    </div>
  );
};

export default App;