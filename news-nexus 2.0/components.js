// Component Renderers
function renderArticleCard(article, index) {
    const isLiked = AppState.likedArticles.has(article.id);
    const isDisliked = AppState.dislikedArticles.has(article.id);
    const isSaved = AppState.savedArticles.has(article.id);
    const isFollowed = AppState.followedSources.has(article.source);
    
    return `
        <div class="article-card" data-article-id="${article.id}">
            <div style="position: relative; width: 100%; height: 200px; overflow: hidden; border-radius: 1rem 1rem 0 0; background: linear-gradient(135deg, ${AppState.darkMode ? '#1a1f3a' : '#e5e7eb'}, ${AppState.darkMode ? '#0a0f1f' : '#f3f4f6'});">
                <img 
                    src="${article.imageUrl}" 
                    alt="${article.title}" 
                    class="article-image" 
                    style="width: 100%; height: 100%; object-fit: cover; display: block;" 
                    loading="eager"
                    decoding="async"
                    fetchpriority="high"
                    onerror="this.style.display='none'; this.parentElement.innerHTML += '<div style=\\'position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: ${AppState.darkMode ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)'};\\'><i data-lucide=\\'image\\' style=\\'width: 48px; height: 48px;\\'></i></div>';">
                <div style="position: absolute; inset: 0; background: linear-gradient(to top, ${AppState.darkMode ? 'var(--nexus-surface)' : 'var(--nexus-light-surface)'}, transparent);"></div>
                
                <div style="position: absolute; top: 1rem; left: 1rem; right: 1rem; display: flex; justify-content: space-between; align-items: start;">
                    <div style="background: rgba(10, 15, 31, 0.8); backdrop-filter: blur(12px); padding: 0.25rem 0.75rem; border-radius: 9999px; border: 1px solid rgba(255,255,255,0.1);">
                        <span style="color: var(--nexus-green); font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">
                            ${article.category}
                        </span>
                    </div>
                    ${article.breaking ? `
                        <div style="background: var(--nexus-orange); padding: 0.25rem 0.75rem; border-radius: 9999px; box-shadow: 0 0 20px rgba(255, 92, 57, 0.5); animation: pulse 2s infinite;">
                            <span style="color: white; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">
                                Breaking
                            </span>
                        </div>
                    ` : ''}
                </div>
            </div>
            
            <div class="p-5" style="position: relative; margin-top: -3rem; display: flex; flex-direction: column; flex: 1;">
                <div class="flex justify-between items-start mb-2">
                    <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 0.5rem; color: white; font-size: 0.75rem; font-weight: 500; text-shadow: 0 2px 4px rgba(0,0,0,0.3); z-index: 10; position: relative; flex: 1; margin-right: 0.5rem;">
                        <div style="display: flex; align-items: center; gap: 0.25rem; background: rgba(0,0,0,0.4); padding: 0.25rem 0.5rem; border-radius: 9999px; backdrop-filter: blur(8px);">
                            <i data-lucide="radio" style="width: 10px; height: 10px; color: var(--nexus-green);"></i>
                            <span style="max-width: 120px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${article.source}</span>
                        </div>
                        <button class="follow-btn" data-source="${article.source}" style="padding: 0.125rem 0.5rem; border-radius: 9999px; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; transition: all 0.3s; background: ${isFollowed ? 'var(--nexus-green)' : 'rgba(0,0,0,0.3)'}; color: ${isFollowed ? 'var(--nexus-navy)' : 'white'}; border: 1px solid ${isFollowed ? 'var(--nexus-green)' : 'rgba(255,255,255,0.2)'}; cursor: pointer; backdrop-filter: blur(8px);">
                            ${isFollowed ? 'Following' : '+ Follow'}
                        </button>
                        <span>•</span>
                        <span>${article.timestamp}</span>
                    </div>
                </div>
                
                <h3 class="text-xl font-bold mb-3 font-display" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; line-height: 1.2;">
                    ${article.title}
                </h3>
                
                <p class="text-sm mb-4" style="color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">
                    ${article.shortDescription}
                </p>
                
                <div style="flex: 1;"></div>
                
                <!-- AI Summarize Button -->
                <div class="mt-2">
                    <button class="summarize-btn" data-article-id="${article.id}" style="width: 100%; display: flex; align-items: center; justify-content: center; gap: 0.5rem; padding: 0.75rem; border-radius: 0.75rem; transition: all 0.3s; background: rgba(123, 63, 242, 0.05); border: 1px solid rgba(123, 63, 242, 0.2); color: var(--nexus-purple); font-weight: 600; font-size: 0.875rem; cursor: pointer;">
                        <i data-lucide="sparkles" style="width: 16px; height: 16px;"></i>
                        <span>AI Summarize</span>
                    </button>
                    <div class="summary-result hidden" data-article-id="${article.id}" style="margin-top: 0.5rem; background: ${AppState.darkMode ? 'rgba(10, 15, 31, 0.5)' : 'white'}; padding: 1.25rem; border-radius: 0.75rem; border: 1px solid rgba(123, 63, 242, 0.2); position: relative; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                        <div style="position: absolute; top: 0; left: 0; width: 4px; height: 100%; background: linear-gradient(180deg, var(--nexus-purple), var(--nexus-blue));"></div>
                        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem;">
                            <div style="display: flex; align-items: center; gap: 0.5rem;">
                                <i data-lucide="sparkles" style="width: 16px; height: 16px; color: var(--nexus-purple);"></i>
                                <span style="font-size: 0.75rem; font-weight: 700; color: var(--nexus-purple); text-transform: uppercase; letter-spacing: 0.05em;">AI Summary</span>
                            </div>
                            <span style="font-size: 0.65rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; font-weight: 500;">Quick Read</span>
                        </div>
                        <div class="summary-text" style="font-size: 0.875rem; color: ${AppState.darkMode ? '#e5e7eb' : 'var(--nexus-light-text)'}; line-height: 1.8; white-space: pre-line;"></div>
                    </div>
                </div>
                
                <!-- Fact Check Button -->
                <div class="mt-4">
                    <button class="factcheck-btn" data-article-id="${article.id}" style="width: 100%; display: flex; align-items: center; justify-between; padding: 0.75rem; border-radius: 0.75rem; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; background: ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; cursor: pointer; transition: all 0.3s;">
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <i data-lucide="shield-check" style="width: 16px; height: 16px; color: var(--nexus-blue);"></i>
                            <span style="font-size: 0.75rem; font-weight: 700; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; text-transform: uppercase; letter-spacing: 0.05em;">Verify Facts & Bias</span>
                        </div>
                        <span style="font-size: 10px; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">Tap to check</span>
                    </button>
                    <div class="factcheck-result hidden" data-article-id="${article.id}"></div>
                </div>
                
                <!-- Footer Actions -->
                <div class="mt-4 flex items-center justify-between pt-4" style="border-top: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'};">
                    <div style="display: flex; gap: 1rem;">
                        <button class="like-btn" data-article-id="${article.id}" style="background: none; border: none; cursor: pointer; color: ${isLiked ? 'var(--nexus-green)' : (AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)')}; transition: color 0.3s;">
                            <i data-lucide="thumbs-up" style="width: 18px; height: 18px; ${isLiked ? 'fill: currentColor;' : ''}"></i>
                        </button>
                        <button class="dislike-btn" data-article-id="${article.id}" style="background: none; border: none; cursor: pointer; color: ${isDisliked ? 'var(--nexus-orange)' : (AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)')}; transition: color 0.3s;">
                            <i data-lucide="thumbs-down" style="width: 18px; height: 18px; ${isDisliked ? 'fill: currentColor;' : ''}"></i>
                        </button>
                    </div>
                    
                    <div style="display: flex; align-items: center; gap: 0.75rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">
                        <span style="font-size: 0.75rem; font-family: monospace;">${article.readTime}</span>
                        <button class="save-btn" data-article-id="${article.id}" style="background: none; border: none; cursor: pointer; color: ${isSaved ? 'var(--nexus-blue)' : 'inherit'}; transition: color 0.3s;">
                            <i data-lucide="bookmark" style="width: 18px; height: 18px; ${isSaved ? 'fill: currentColor;' : ''}"></i>
                        </button>
                        <button class="share-btn" data-article-id="${article.id}" style="background: none; border: none; cursor: pointer; color: inherit; transition: color 0.3s;">
                            <i data-lucide="share-2" style="width: 18px; height: 18px;"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderBottomNav() {
    return `
        <div class="bottom-nav">
            <div class="nav-buttons">
                <button class="nav-button ${AppState.currentView === 'FEED' ? 'active' : ''}" data-nav="feed">
                    <i data-lucide="home" style="width: 24px; height: 24px; ${AppState.currentView === 'FEED' ? 'fill: currentColor;' : ''}"></i>
                </button>
                <button class="nav-button" data-nav="search">
                    <i data-lucide="search" style="width: 24px; height: 24px;"></i>
                </button>
                <button class="nav-button ${AppState.isSidebarOpen ? 'active' : ''}" data-nav="explore">
                    <i data-lucide="compass" style="width: 24px; height: 24px; ${AppState.isSidebarOpen ? 'fill: currentColor;' : ''}"></i>
                </button>
                <button class="nav-button ${AppState.currentView === 'PROFILE' ? 'active' : ''}" data-nav="profile">
                    <i data-lucide="user" style="width: 24px; height: 24px; ${AppState.currentView === 'PROFILE' ? 'fill: currentColor;' : ''}"></i>
                </button>
            </div>
        </div>
    `;
}

function renderSidebar() {
    return `
        <div class="sidebar-backdrop ${AppState.isSidebarOpen ? 'open' : ''}" id="sidebar-backdrop"></div>
        <div class="sidebar ${AppState.isSidebarOpen ? 'open' : ''}" id="sidebar">
            <div class="p-5 flex items-center justify-between" style="border-bottom: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'};">
                <h2 class="font-display font-bold text-xl" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">Explore Nexus</h2>
                <button id="close-sidebar" style="padding: 0.5rem; background: none; border: none; cursor: pointer; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; border-radius: 9999px;">
                    <i data-lucide="x" style="width: 20px; height: 20px;"></i>
                </button>
            </div>
            
            <div style="flex: 1; overflow-y: auto; padding: 1.25rem; display: flex; flex-direction: column; gap: 1.5rem;">
                <!-- Core Feeds -->
                <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                    <h3 style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; margin-bottom: 0.5rem; padding: 0 0.5rem;">Core Feeds</h3>
                    <button class="tab-btn" data-tab="For You" style="width: 100%; text-align: left; padding: 0.75rem 1rem; border-radius: 0.75rem; font-weight: 700; display: flex; align-items: center; gap: 0.75rem; transition: all 0.3s; background: ${AppState.activeTab === 'For You' ? 'var(--nexus-green)' : 'transparent'}; color: ${AppState.activeTab === 'For You' ? 'white' : (AppState.darkMode ? 'white' : 'var(--nexus-light-text)')}; border: none; cursor: pointer;">
                        <i data-lucide="zap" style="width: 18px; height: 18px;"></i> For You
                    </button>
                    <button class="tab-btn" data-tab="Saved" style="width: 100%; text-align: left; padding: 0.75rem 1rem; border-radius: 0.75rem; font-weight: 700; display: flex; align-items: center; gap: 0.75rem; transition: all 0.3s; background: ${AppState.activeTab === 'Saved' ? 'var(--nexus-blue)' : 'transparent'}; color: ${AppState.activeTab === 'Saved' ? 'white' : (AppState.darkMode ? 'white' : 'var(--nexus-light-text)')}; border: none; cursor: pointer;">
                        <i data-lucide="bookmark" style="width: 18px; height: 18px;"></i> Saved
                    </button>
                    <button class="tab-btn" data-tab="Deep Dives" style="width: 100%; text-align: left; padding: 0.75rem 1rem; border-radius: 0.75rem; font-weight: 700; display: flex; align-items: center; justify-content: space-between; transition: all 0.3s; background: ${AppState.activeTab === 'Deep Dives' ? 'var(--nexus-purple)' : 'transparent'}; color: ${AppState.activeTab === 'Deep Dives' ? 'white' : (AppState.darkMode ? 'white' : 'var(--nexus-light-text)')}; border: none; cursor: pointer;">
                        <div style="display: flex; align-items: center; gap: 0.75rem;">
                            <i data-lucide="layers" style="width: 18px; height: 18px;"></i> Deep Dives
                        </div>
                        ${!AppState.currentUser?.isPremium ? '<i data-lucide="lock" style="width: 14px; height: 14px; opacity: 0.5;"></i>' : ''}
                    </button>
                </div>
                
                <!-- Categories -->
                <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                    <h3 style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; margin-bottom: 0.5rem; padding: 0 0.5rem;">Topics</h3>
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.5rem;">
                        ${CATEGORIES.map(cat => `
                            <button class="tab-btn" data-tab="${cat}" style="padding: 0.5rem 1rem; border-radius: 0.5rem; font-size: 0.875rem; font-weight: 500; transition: all 0.3s; border: 1px solid ${AppState.activeTab === cat ? 'var(--nexus-green)' : (AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)')}; background: ${AppState.activeTab === cat ? 'rgba(29, 185, 84, 0.1)' : 'transparent'}; color: ${AppState.activeTab === cat ? 'var(--nexus-green)' : (AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)')}; cursor: pointer;">
                                ${cat}
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getFilteredFeed() {
    let filtered = AppState.feed.filter(a => !AppState.hiddenArticles.has(a.id));
    
    if (AppState.activeTab === 'For You') {
        if (AppState.interests.length > 0) {
            const personalized = filtered.filter(a => AppState.interests.includes(a.category));
            const others = filtered.filter(a => !AppState.interests.includes(a.category));
            filtered = [...personalized, ...others];
        }
    } else if (AppState.activeTab === 'Saved') {
        filtered = filtered.filter(a => AppState.savedArticles.has(a.id));
    } else if (AppState.activeTab === 'Liked') {
        filtered = filtered.filter(a => AppState.likedArticles.has(a.id));
    } else if (AppState.activeTab === 'Deep Dives') {
        filtered = filtered.filter(a => a.biasScore !== 0 || a.readTime.includes('min read'));
    } else {
        // Use exact match for category filtering (case-insensitive)
        filtered = filtered.filter(a => a.category.toUpperCase() === AppState.activeTab.toUpperCase());
    }
    
    // If selected category has no articles, generate some
    if (filtered.length === 0 && CATEGORIES.includes(AppState.activeTab)) {
        console.log(`Generating ${AppState.activeTab} articles...`);
        const startId = 9000 + Math.floor(Math.random() * 1000);
        const generatedArticles = AppState.activeTab === 'Hackathons' 
            ? ArticleGenerator.generateHackathonArticles(startId, 10)
            : ArticleGenerator.generateBatch(startId, 10, [AppState.activeTab]);
        AppState.feed = [...AppState.feed, ...generatedArticles];
        filtered = generatedArticles;
    }
    
    return filtered;
}


// Desktop Sidebar Component
function renderDesktopSidebar() {
    const categoryIcons = {
        'For You': 'zap',
        'Tech': 'cpu',
        'Hackathons': 'code-2',
        'Business': 'trending-up',
        'Politics': 'landmark',
        'Crypto': 'bitcoin',
        'Science': 'flask',
        'Health': 'heart-pulse',
        'Sports': 'trophy',
        'Entertainment': 'film',
        'Gaming': 'gamepad-2',
        'Global': 'globe',
        'Lifestyle': 'sparkles',
        'Travel': 'plane',
        'Automotive': 'car',
        'Fashion': 'shirt'
    };
    
    return `
        <div class="desktop-sidebar no-scrollbar">
            <!-- Logo -->
            <div style="margin-bottom: 2rem; padding: 0 0.5rem;">
                <h1 class="text-2xl font-display font-bold" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">
                    NEWS <span style="color: var(--nexus-green);">NEXUS</span>
                </h1>
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-top: 0.5rem;">
                    <div style="display: flex; align-items: center; gap: 0.25rem; padding: 0.125rem 0.5rem; border-radius: 9999px; background: ${AppState.apiConnected ? 'rgba(29, 185, 84, 0.1)' : 'rgba(255, 92, 57, 0.1)'}; border: 1px solid ${AppState.apiConnected ? 'rgba(29, 185, 84, 0.3)' : 'rgba(255, 92, 57, 0.3)'};">
                        <div style="width: 6px; height: 6px; border-radius: 50%; background: ${AppState.apiConnected ? 'var(--nexus-green)' : 'var(--nexus-orange)'}; animation: ${AppState.apiConnected ? 'pulse 2s infinite' : 'none'};"></div>
                        <span style="font-size: 10px; font-weight: 700; color: ${AppState.apiConnected ? 'var(--nexus-green)' : 'var(--nexus-orange)'}; text-transform: uppercase;">
                            ${AppState.apiConnected ? 'Live' : 'Offline'}
                        </span>
                    </div>
                    <span style="font-size: 10px; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">${AppState.feed.length} articles</span>
                </div>
            </div>
            
            <!-- Navigation -->
            <div style="margin-bottom: 2rem;">
                <button class="desktop-nav-btn" data-nav="feed" style="width: 100%; text-align: left; padding: 0.75rem 1rem; border-radius: 0.75rem; font-weight: 600; display: flex; align-items: center; gap: 0.75rem; transition: all 0.3s; background: ${AppState.currentView === 'FEED' ? (AppState.darkMode ? 'rgba(29, 185, 84, 0.1)' : 'rgba(29, 185, 84, 0.1)') : 'transparent'}; color: ${AppState.currentView === 'FEED' ? 'var(--nexus-green)' : (AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)')}; border: none; cursor: pointer; margin-bottom: 0.5rem;">
                    <i data-lucide="home" style="width: 20px; height: 20px;"></i>
                    <span>Home</span>
                </button>
                <button class="desktop-nav-btn" data-nav="search" style="width: 100%; text-align: left; padding: 0.75rem 1rem; border-radius: 0.75rem; font-weight: 600; display: flex; align-items: center; gap: 0.75rem; transition: all 0.3s; background: ${AppState.currentView === 'SEARCH' ? (AppState.darkMode ? 'rgba(19, 137, 253, 0.1)' : 'rgba(19, 137, 253, 0.1)') : 'transparent'}; color: ${AppState.currentView === 'SEARCH' ? 'var(--nexus-blue)' : (AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)')}; border: none; cursor: pointer; margin-bottom: 0.5rem;">
                    <i data-lucide="search" style="width: 20px; height: 20px;"></i>
                    <span>Search</span>
                </button>
                <button class="desktop-nav-btn" data-nav="profile" style="width: 100%; text-align: left; padding: 0.75rem 1rem; border-radius: 0.75rem; font-weight: 600; display: flex; align-items: center; gap: 0.75rem; transition: all 0.3s; background: ${AppState.currentView === 'PROFILE' ? (AppState.darkMode ? 'rgba(123, 63, 242, 0.1)' : 'rgba(123, 63, 242, 0.1)') : 'transparent'}; color: ${AppState.currentView === 'PROFILE' ? 'var(--nexus-purple)' : (AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)')}; border: none; cursor: pointer;">
                    <i data-lucide="user" style="width: 20px; height: 20px;"></i>
                    <span>Profile</span>
                </button>
            </div>
            
            <!-- Categories -->
            <div>
                <h3 style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; margin-bottom: 0.75rem; padding: 0 0.5rem;">Categories</h3>
                
                <button class="category-btn" data-tab="For You" style="width: 100%; text-align: left; padding: 0.75rem 1rem; border-radius: 0.75rem; font-weight: 600; display: flex; align-items: center; gap: 0.75rem; transition: all 0.3s; background: ${AppState.activeTab === 'For You' ? 'var(--nexus-green)' : 'transparent'}; color: ${AppState.activeTab === 'For You' ? 'white' : (AppState.darkMode ? 'white' : 'var(--nexus-light-text)')}; border: none; cursor: pointer; margin-bottom: 0.25rem;">
                    <i data-lucide="${categoryIcons['For You']}" style="width: 18px; height: 18px;"></i>
                    <span>For You</span>
                </button>
                
                <button class="category-btn" data-tab="Saved" style="width: 100%; text-align: left; padding: 0.75rem 1rem; border-radius: 0.75rem; font-weight: 600; display: flex; align-items: center; gap: 0.75rem; transition: all 0.3s; background: ${AppState.activeTab === 'Saved' ? 'var(--nexus-blue)' : 'transparent'}; color: ${AppState.activeTab === 'Saved' ? 'white' : (AppState.darkMode ? 'white' : 'var(--nexus-light-text)')}; border: none; cursor: pointer; margin-bottom: 0.75rem;">
                    <i data-lucide="bookmark" style="width: 18px; height: 18px;"></i>
                    <span>Saved</span>
                </button>
                
                ${CATEGORIES.map(cat => `
                    <button class="category-btn" data-tab="${cat}" style="width: 100%; text-align: left; padding: 0.5rem 1rem; border-radius: 0.5rem; font-weight: 500; font-size: 0.875rem; display: flex; align-items: center; gap: 0.75rem; transition: all 0.3s; background: ${AppState.activeTab === cat ? 'rgba(29, 185, 84, 0.1)' : 'transparent'}; color: ${AppState.activeTab === cat ? 'var(--nexus-green)' : (AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)')}; border: none; cursor: pointer; margin-bottom: 0.25rem;">
                        <i data-lucide="${categoryIcons[cat] || 'circle'}" style="width: 16px; height: 16px;"></i>
                        <span>${cat}</span>
                    </button>
                `).join('')}
            </div>
        </div>
    `;
}
