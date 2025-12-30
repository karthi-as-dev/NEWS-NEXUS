// Event Handlers
function attachLoginHandlers() {
    const form = document.getElementById('login-form');
    const navSignup = document.getElementById('nav-signup');
    
    form?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const errorDiv = document.getElementById('login-error');
        const btnText = document.getElementById('login-btn-text');
        const loader = document.getElementById('login-loader');
        
        btnText.classList.add('hidden');
        loader.classList.remove('hidden');
        errorDiv.classList.add('hidden');
        
        try {
            const user = await AuthService.login(email, password);
            AppState.currentUser = user;
            
            // Load user activity
            loadUserActivity();
            
            AppState.currentView = 'FEED';
            render();
        } catch (err) {
            errorDiv.textContent = err.message;
            errorDiv.classList.remove('hidden');
        } finally {
            btnText.classList.remove('hidden');
            loader.classList.add('hidden');
        }
    });
    
    navSignup?.addEventListener('click', () => {
        AppState.currentView = 'SIGNUP';
        render();
    });
}

function attachSignupHandlers() {
    const form = document.getElementById('signup-form');
    const navLogin = document.getElementById('nav-login');
    
    form?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const errorDiv = document.getElementById('signup-error');
        
        try {
            const user = await AuthService.signup(name, email, password);
            AppState.currentUser = user;
            
            // Initialize user activity
            loadUserActivity();
            
            AppState.currentView = 'ONBOARDING';
            render();
        } catch (err) {
            errorDiv.textContent = err.message;
            errorDiv.classList.remove('hidden');
        }
    });
    
    navLogin?.addEventListener('click', () => {
        AppState.currentView = 'LOGIN';
        render();
    });
}

function attachOnboardingHandlers() {
    const interestBtns = document.querySelectorAll('.interest-btn');
    const completeBtn = document.getElementById('complete-onboarding');
    
    interestBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            const checkIcon = btn.querySelector('.check-icon');
            
            if (AppState.interests.includes(category)) {
                AppState.interests = AppState.interests.filter(c => c !== category);
                btn.style.background = AppState.darkMode ? 'var(--nexus-surface)' : 'white';
                btn.style.border = `1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`;
                checkIcon.classList.add('hidden');
            } else {
                AppState.interests.push(category);
                btn.style.background = 'rgba(29, 185, 84, 0.1)';
                btn.style.border = '1px solid var(--nexus-green)';
                checkIcon.classList.remove('hidden');
            }
            
            completeBtn.disabled = AppState.interests.length === 0;
            completeBtn.style.opacity = AppState.interests.length === 0 ? '0.5' : '1';
            completeBtn.style.cursor = AppState.interests.length === 0 ? 'not-allowed' : 'pointer';
        });
    });
    
    completeBtn?.addEventListener('click', () => {
        if (AppState.interests.length > 0) {
            AppState.currentView = 'FEED';
            loadInitialFeed();
            render();
        }
    });
}

function attachFeedHandlers() {
    // Refresh feed button
    document.getElementById('refresh-feed')?.addEventListener('click', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const btn = e.currentTarget;
        const icon = btn.querySelector('i');
        
        // Disable button during refresh
        btn.disabled = true;
        btn.style.opacity = '0.5';
        btn.style.cursor = 'not-allowed';
        
        // Animate rotation continuously
        icon.style.animation = 'spin 1s linear infinite';
        
        try {
            // Clear cache to force fresh data
            NewsAPI.cache.clear();
            
            // Reset and reload feed
            AppState.page = 1;
            AppState.feed = [];
            await loadInitialFeed();
            
            showToast('✓ Feed refreshed with latest news!');
        } catch (error) {
            console.error('Refresh failed:', error);
            showToast('❌ Failed to refresh feed');
        } finally {
            // Re-enable button
            btn.disabled = false;
            btn.style.opacity = '1';
            btn.style.cursor = 'pointer';
            icon.style.animation = '';
        }
    });
    
    // Theme toggle
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
        toggleDarkMode();
        render();
    });
    
    // Weather button
    document.getElementById('weather-btn')?.addEventListener('click', () => {
        showToast('🌤️ Weather: 22°C, Partly Cloudy');
    });
    
    // Profile button
    document.getElementById('profile-btn')?.addEventListener('click', () => {
        AppState.currentView = 'PROFILE';
        render();
    });
    
    // Sidebar
    document.getElementById('open-sidebar')?.addEventListener('click', () => {
        AppState.isSidebarOpen = true;
        render();
    });
    
    document.getElementById('close-sidebar')?.addEventListener('click', () => {
        AppState.isSidebarOpen = false;
        render();
    });
    
    document.getElementById('sidebar-backdrop')?.addEventListener('click', () => {
        AppState.isSidebarOpen = false;
        render();
    });
    
    // Tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const tab = btn.dataset.tab;
            if (tab === 'Deep Dives' && !AppState.currentUser?.isPremium) {
                showToast('Upgrade to Pro to access Deep Dives');
                return;
            }
            
            const previousTab = AppState.activeTab;
            AppState.activeTab = tab;
            AppState.isSidebarOpen = false;
            
            // Refresh feed if category changed (except for Saved)
            if (tab !== 'Saved' && tab !== previousTab) {
                await refreshFeed();
            } else {
                render();
            }
        });
    });
    
    // Navigation buttons - Fixed to work on all pages
    document.querySelectorAll('.nav-button').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const nav = btn.dataset.nav;
            console.log('Navigation clicked:', nav);
            
            if (nav === 'feed') {
                AppState.currentView = 'FEED';
                AppState.isSidebarOpen = false;
                if (AppState.activeTab === 'Saved') AppState.activeTab = 'For You';
            } else if (nav === 'search') {
                AppState.currentView = 'SEARCH';
                AppState.isSidebarOpen = false;
                AppState.searchQuery = '';
                AppState.searchResults = [];
            } else if (nav === 'explore') {
                if (AppState.currentView !== 'FEED') {
                    AppState.currentView = 'FEED';
                }
                AppState.isSidebarOpen = !AppState.isSidebarOpen;
            } else if (nav === 'profile') {
                AppState.currentView = 'PROFILE';
                AppState.isSidebarOpen = false;
            }
            
            render();
        });
    });
    
    // Desktop navigation
    document.querySelectorAll('.desktop-nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const nav = btn.dataset.nav;
            if (nav === 'feed') {
                AppState.currentView = 'FEED';
            } else if (nav === 'search') {
                AppState.currentView = 'SEARCH';
                AppState.searchQuery = '';
                AppState.searchResults = [];
            } else if (nav === 'profile') {
                AppState.currentView = 'PROFILE';
            }
            render();
        });
    });
    
    // Desktop category buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const tab = btn.dataset.tab;
            if (tab === 'Deep Dives' && !AppState.currentUser?.isPremium) {
                showToast('Upgrade to Pro to access Deep Dives');
                return;
            }
            
            const previousTab = AppState.activeTab;
            AppState.activeTab = tab;
            
            // Refresh feed if category changed (except for Saved)
            if (tab !== 'Saved' && tab !== previousTab) {
                await refreshFeed();
            } else {
                render();
            }
        });
    });
    
    // Article interactions
    attachArticleHandlers();
    
    // Infinite scroll
    const feedScroll = document.getElementById('feed-scroll');
    feedScroll?.addEventListener('scroll', (e) => {
        const { scrollTop, scrollHeight, clientHeight } = e.target;
        // Trigger load more when user is within 300px of bottom
        if (scrollHeight - scrollTop <= clientHeight + 300 && !AppState.loadingMore) {
            loadMoreArticles();
        }
    });
}

function attachArticleHandlers() {
    // Article card clicks
    document.querySelectorAll('.article-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('button')) return;
            const articleId = card.dataset.articleId;
            const article = AppState.feed.find(a => a.id === articleId);
            if (article) {
                AppState.selectedArticle = article;
                AppState.currentView = 'READER';
                
                // Track article view
                trackArticleView(article);
                
                render();
            }
        });
    });
    
    // Like buttons
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const articleId = btn.dataset.articleId;
            if (AppState.likedArticles.has(articleId)) {
                AppState.likedArticles.delete(articleId);
            } else {
                AppState.likedArticles.add(articleId);
                AppState.dislikedArticles.delete(articleId);
            }
            render();
        });
    });
    
    // Dislike buttons
    document.querySelectorAll('.dislike-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const articleId = btn.dataset.articleId;
            if (AppState.dislikedArticles.has(articleId)) {
                AppState.dislikedArticles.delete(articleId);
            } else {
                AppState.dislikedArticles.add(articleId);
                AppState.likedArticles.delete(articleId);
            }
            render();
        });
    });
    
    // Save buttons
    document.querySelectorAll('.save-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const articleId = btn.dataset.articleId;
            if (AppState.savedArticles.has(articleId)) {
                AppState.savedArticles.delete(articleId);
                showToast('Removed from saved');
            } else {
                AppState.savedArticles.add(articleId);
                showToast('Article saved');
            }
            render();
        });
    });
    
    // Share buttons
    document.querySelectorAll('.share-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const articleId = btn.dataset.articleId;
            const article = AppState.feed.find(a => a.id === articleId);
            if (article) {
                showShareModal(article);
            }
        });
    });
    
    // Follow buttons
    document.querySelectorAll('.follow-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const source = btn.dataset.source;
            if (AppState.followedSources.has(source)) {
                AppState.followedSources.delete(source);
                showToast(`Unfollowed ${source}`);
            } else {
                AppState.followedSources.add(source);
                showToast(`Following ${source}`);
            }
            render();
        });
    });
    
    // Summarize buttons
    document.querySelectorAll('.summarize-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const articleId = btn.dataset.articleId;
            const article = AppState.feed.find(a => a.id === articleId);
            const resultDiv = document.querySelector(`.summary-result[data-article-id="${articleId}"]`);
            const textDiv = resultDiv?.querySelector('.summary-text');
            
            if (resultDiv && !resultDiv.classList.contains('hidden')) return;
            
            btn.disabled = true;
            btn.style.opacity = '0.5';
            btn.innerHTML = '<div class="loader" style="width: 16px; height: 16px; border-width: 2px;"></div><span>Analyzing...</span>';
            
            const summary = await GeminiService.summarizeArticle(article);
            
            if (textDiv) textDiv.textContent = summary;
            resultDiv?.classList.remove('hidden');
            btn.style.display = 'none';
            
            // Re-initialize icons
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        });
    });
    
    // Fact check buttons
    document.querySelectorAll('.factcheck-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const articleId = btn.dataset.articleId;
            const article = AppState.feed.find(a => a.id === articleId);
            const resultDiv = document.querySelector(`.factcheck-result[data-article-id="${articleId}"]`);
            
            if (resultDiv && !resultDiv.classList.contains('hidden')) return;
            
            btn.disabled = true;
            btn.innerHTML = '<div style="display: flex; align-items: center; gap: 0.5rem;"><div class="loader" style="width: 16px; height: 16px; border-width: 2px;"></div><span style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase;">Verifying...</span></div>';
            
            const result = await GeminiService.factCheckArticle(article.title, article.summary);
            
            if (resultDiv) {
                resultDiv.innerHTML = renderFactCheckResult(result);
                resultDiv.classList.remove('hidden');
            }
            btn.style.display = 'none';
        });
    });
}

function renderFactCheckResult(result) {
    return `
        <div style="padding: 0.75rem; background: ${AppState.darkMode ? 'rgba(22, 27, 46, 0.5)' : 'rgba(0,0,0,0.05)'}; border-radius: 0.75rem; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; margin-top: 0.5rem;">
            <div style="display: flex; align-items: center; justify-between; margin-bottom: 0.75rem;">
                <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <i data-lucide="${result.verified ? 'check' : 'alert-triangle'}" style="width: 16px; height: 16px; color: ${result.verified ? 'var(--nexus-green)' : 'var(--nexus-orange)'};"></i>
                    <span style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: ${result.verified ? 'var(--nexus-green)' : 'var(--nexus-orange)'};">
                        ${result.label}
                    </span>
                </div>
                <div style="font-size: 10px; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; font-family: monospace;">
                    Verified via Google
                </div>
            </div>
            
            <div style="margin-bottom: 0.5rem;">
                <div style="display: flex; justify-content: space-between; font-size: 10px; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; font-weight: 700; text-transform: uppercase; margin-bottom: 0.25rem;">
                    <span>Bias: ${result.biasLean} (${result.biasPercent}%)</span>
                </div>
                <div style="height: 8px; background: ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}; border-radius: 9999px; width: 100%; overflow: hidden; display: flex; position: relative;">
                    <div style="position: absolute; left: 50%; top: 0; bottom: 0; width: 2px; background: ${AppState.darkMode ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'}; z-index: 10;"></div>
                    ${result.biasLean === 'Left' ? 
                        `<div style="height: 100%; background: var(--nexus-blue); border-radius: 9999px 0 0 9999px; margin-left: auto; width: ${result.biasPercent / 2}%; margin-right: 50%;"></div>` :
                        result.biasLean === 'Right' ?
                        `<div style="height: 100%; background: var(--nexus-orange); border-radius: 0 9999px 9999px 0; margin-right: auto; width: ${result.biasPercent / 2}%; margin-left: 50%;"></div>` :
                        `<div style="width: 100%; height: 100%; display: flex; align-items: center; justify-center;"><div style="width: 8px; height: 8px; border-radius: 50%; background: #9ca3af;"></div></div>`
                    }
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 8px; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; font-weight: 500; padding: 0 2px; margin-top: 0.25rem;">
                    <span style="${result.biasLean === 'Left' ? 'color: var(--nexus-blue);' : ''}">Left</span>
                    <span style="${result.biasLean === 'Center' ? 'color: #9ca3af;' : ''}">Center</span>
                    <span style="${result.biasLean === 'Right' ? 'color: var(--nexus-orange);' : ''}">Right</span>
                </div>
            </div>
            
            <p style="font-size: 0.75rem; color: ${AppState.darkMode ? '#d1d5db' : 'var(--nexus-light-text)'}; line-height: 1.4;">
                ${result.explanation}
            </p>
        </div>
    `;
}

function attachProfileHandlers() {
    // Desktop navigation (same as feed)
    document.querySelectorAll('.desktop-nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const nav = btn.dataset.nav;
            if (nav === 'feed') {
                AppState.currentView = 'FEED';
            } else if (nav === 'search') {
                AppState.currentView = 'SEARCH';
                AppState.searchQuery = '';
                AppState.searchResults = [];
            } else if (nav === 'profile') {
                AppState.currentView = 'PROFILE';
            }
            render();
        });
    });
    
    // Desktop category buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const tab = btn.dataset.tab;
            if (tab === 'Deep Dives' && !AppState.currentUser?.isPremium) {
                showToast('Upgrade to Pro to access Deep Dives');
                return;
            }
            
            const previousTab = AppState.activeTab;
            AppState.activeTab = tab;
            AppState.currentView = 'FEED';
            
            // Refresh feed if category changed (except for Saved)
            if (tab !== 'Saved' && tab !== previousTab) {
                await refreshFeed();
            } else {
                render();
            }
        });
    });
    
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
        toggleDarkMode();
        render();
    });
    
    document.getElementById('logout-btn')?.addEventListener('click', () => {
        AuthService.logout();
        AppState.currentUser = null;
        AppState.interests = [];
        AppState.feed = [];
        AppState.currentView = 'LOGIN';
        render();
    });
    
    document.getElementById('upgrade-btn')?.addEventListener('click', () => {
        if (!AppState.currentUser?.isPremium) {
            showToast('Upgrade feature coming soon!');
        }
    });
    
    // View liked articles
    document.getElementById('view-liked-btn')?.addEventListener('click', () => {
        if (AppState.likedArticles.size === 0) {
            showToast('No liked articles yet');
            return;
        }
        AppState.currentView = 'FEED';
        AppState.activeTab = 'Liked';
        render();
    });
    
    // View saved articles
    document.getElementById('view-saved-btn')?.addEventListener('click', () => {
        if (AppState.savedArticles.size === 0) {
            showToast('No saved articles yet');
            return;
        }
        AppState.currentView = 'FEED';
        AppState.activeTab = 'Saved';
        render();
    });
    
    // Avatar change button
    document.getElementById('change-avatar-btn')?.addEventListener('click', () => {
        showAvatarPicker();
    });
    
    // Select all interests
    document.getElementById('select-all-interests')?.addEventListener('click', () => {
        if (AppState.interests.length === CATEGORIES.length) {
            AppState.interests = [];
            showToast('All interests cleared');
        } else {
            AppState.interests = [...CATEGORIES];
            showToast('All interests selected');
        }
        render();
    });
    
    document.querySelectorAll('.interest-toggle-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const category = btn.dataset.category;
            if (AppState.interests.includes(category)) {
                AppState.interests = AppState.interests.filter(c => c !== category);
                showToast(`${category} removed`);
            } else {
                AppState.interests.push(category);
                showToast(`${category} added`);
            }
            
            // Update button state without full re-render
            const isSelected = AppState.interests.includes(category);
            btn.style.border = isSelected ? '2px solid var(--nexus-green)' : '2px solid ' + (AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)');
            btn.style.background = isSelected ? 'rgba(29, 185, 84, 0.1)' : (AppState.darkMode ? 'rgba(10, 15, 31, 0.5)' : 'var(--nexus-light-bg)');
            
            const icon = btn.querySelector('div[style*="background"]');
            const text = btn.querySelector('span');
            if (icon) {
                icon.style.background = isSelected ? 'var(--nexus-green)' : (AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)');
            }
            if (text) {
                text.style.color = isSelected ? 'var(--nexus-green)' : (AppState.darkMode ? 'white' : 'var(--nexus-light-text)');
            }
            
            // Update check icon
            const checkIcon = btn.querySelector('div[style*="position: absolute"]');
            if (checkIcon) {
                checkIcon.style.display = isSelected ? 'flex' : 'none';
            } else if (isSelected) {
                const newCheck = document.createElement('div');
                newCheck.style.cssText = 'position: absolute; top: 0.5rem; right: 0.5rem; width: 20px; height: 20px; background: var(--nexus-green); border-radius: 50%; display: flex; align-items: center; justify-content: center;';
                newCheck.innerHTML = '<i data-lucide="check" style="width: 12px; height: 12px; color: white;"></i>';
                btn.appendChild(newCheck);
                if (typeof lucide !== 'undefined') lucide.createIcons();
            }
            
            // Save without re-rendering
            saveUserActivity();
        });
    });
    
    // Settings button
    document.getElementById('settings-btn')?.addEventListener('click', () => {
        showToast('⚙️ Language settings available below');
        // Scroll to language settings
        const languageSection = document.querySelector('[style*="Language Settings"]')?.parentElement;
        if (languageSection) {
            languageSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });
    
    // Add suggested category buttons
    document.querySelectorAll('.add-suggested-category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            if (!AppState.interests.includes(category)) {
                AppState.interests.push(category);
                showToast(`✨ ${category} added to your interests!`);
                saveUserActivity();
                render();
            }
        });
    });
    
    // Language selection buttons
    document.querySelectorAll('.language-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const lang = btn.dataset.lang;
            if (lang === AppState.language) return;
            
            const languageName = TranslationService.languages[lang];
            showToast(`🌐 Switching to ${languageName}...`);
            
            AppState.language = lang;
            localStorage.setItem('nexus_language', lang);
            
            // Translate current feed
            if (AppState.feed.length > 0) {
                AppState.isTranslating = true;
                render();
                
                try {
                    AppState.feed = await TranslationService.translateFeed(AppState.feed, lang);
                    
                    // Translate selected article if in reader view
                    if (AppState.selectedArticle && AppState.currentView === 'READER') {
                        AppState.selectedArticle = await TranslationService.translateArticle(AppState.selectedArticle, lang);
                    }
                    
                    showToast(`✅ Articles translated to ${languageName}`);
                } catch (error) {
                    console.error('Translation error:', error);
                    showToast('❌ Translation failed');
                }
                
                AppState.isTranslating = false;
            }
            
            render();
        });
    });
    
    // Bottom navigation
    document.querySelectorAll('.nav-button').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const nav = btn.dataset.nav;
            if (nav === 'feed') {
                AppState.currentView = 'FEED';
                AppState.isSidebarOpen = false;
            } else if (nav === 'search') {
                AppState.currentView = 'SEARCH';
                AppState.isSidebarOpen = false;
                AppState.searchQuery = '';
                AppState.searchResults = [];
            } else if (nav === 'explore') {
                AppState.currentView = 'FEED';
                AppState.isSidebarOpen = !AppState.isSidebarOpen;
            } else if (nav === 'profile') {
                AppState.currentView = 'PROFILE';
                AppState.isSidebarOpen = false;
            }
            
            render();
        });
    });
}

function showAvatarPicker() {
    const avatarStyles = [
        { name: 'Avataaars', value: 'avataaars', seeds: ['Felix', 'Aneka', 'Max', 'Bella', 'Charlie', 'Luna'] },
        { name: 'Adventurer', value: 'adventurer', seeds: ['Alex', 'Sam', 'Jordan', 'Taylor', 'Morgan', 'Casey'] },
        { name: 'Big Smile', value: 'big-smile', seeds: ['Happy', 'Joy', 'Smile', 'Grin', 'Beam', 'Cheer'] },
        { name: 'Bottts', value: 'bottts', seeds: ['Bot1', 'Bot2', 'Bot3', 'Bot4', 'Bot5', 'Bot6'] },
        { name: 'Fun Emoji', value: 'fun-emoji', seeds: ['Cool', 'Star', 'Heart', 'Fire', 'Rocket', 'Party'] },
        { name: 'Lorelei', value: 'lorelei', seeds: ['Grace', 'Emma', 'Sophia', 'Olivia', 'Ava', 'Mia'] },
        { name: 'Micah', value: 'micah', seeds: ['Mike', 'John', 'David', 'James', 'Robert', 'William'] },
        { name: 'Miniavs', value: 'miniavs', seeds: ['Mini1', 'Mini2', 'Mini3', 'Mini4', 'Mini5', 'Mini6'] },
        { name: 'Open Peeps', value: 'open-peeps', seeds: ['Peep1', 'Peep2', 'Peep3', 'Peep4', 'Peep5', 'Peep6'] },
        { name: 'Personas', value: 'personas', seeds: ['Pro1', 'Pro2', 'Pro3', 'Pro4', 'Pro5', 'Pro6'] },
        { name: 'Pixel Art', value: 'pixel-art', seeds: ['Pixel1', 'Pixel2', 'Pixel3', 'Pixel4', 'Pixel5', 'Pixel6'] },
        { name: 'Shapes', value: 'shapes', seeds: ['Shape1', 'Shape2', 'Shape3', 'Shape4', 'Shape5', 'Shape6'] }
    ];
    
    const modal = document.createElement('div');
    modal.id = 'avatar-picker-modal';
    modal.innerHTML = `
        <div style="position: fixed; inset: 0; background: rgba(0,0,0,0.7); backdrop-filter: blur(8px); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 1rem; animation: fadeIn 0.2s;" onclick="this.remove()">
            <div style="background: ${AppState.darkMode ? 'var(--nexus-surface)' : 'white'}; border-radius: 1.5rem; padding: 1.5rem; max-width: 32rem; width: 100%; max-height: 80vh; overflow-y: auto; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5);" onclick="event.stopPropagation()">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem;">
                    <h3 style="font-size: 1.25rem; font-weight: 700; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">Choose Avatar Style</h3>
                    <button onclick="document.getElementById('avatar-picker-modal').remove()" style="padding: 0.5rem; background: none; border: none; cursor: pointer; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; border-radius: 50%;">
                        <i data-lucide="x" style="width: 20px; height: 20px;"></i>
                    </button>
                </div>
                
                <p style="font-size: 0.875rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; margin-bottom: 1.5rem;">
                    Select an avatar style that represents you
                </p>
                
                <div style="max-height: 60vh; overflow-y: auto; padding-right: 0.5rem;">
                    ${avatarStyles.map(style => `
                        <div style="margin-bottom: 2rem;">
                            <h4 style="font-size: 0.875rem; font-weight: 700; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; margin-bottom: 0.75rem; padding-left: 0.25rem;">${style.name}</h4>
                            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 0.75rem;">
                                ${style.seeds.map(seed => {
                                    const avatarUrl = `https://api.dicebear.com/7.x/${style.value}/svg?seed=${seed}`;
                                    return `
                                        <button class="avatar-option" data-style="${style.value}" data-seed="${seed}" style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 0.75rem; background: ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; border: 2px solid transparent; border-radius: 1rem; cursor: pointer; transition: all 0.3s;">
                                            <div style="width: 64px; height: 64px; border-radius: 50%; overflow: hidden; background: linear-gradient(135deg, var(--nexus-green), var(--nexus-blue)); padding: 2px;">
                                                <img src="${avatarUrl}" alt="${seed}" style="width: 100%; height: 100%; border-radius: 50%; background: ${AppState.darkMode ? 'var(--nexus-navy)' : 'white'};">
                                            </div>
                                            <span style="font-size: 0.65rem; font-weight: 500; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; text-align: center;">${seed}</span>
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    lucide.createIcons();
    
    // Add avatar option handlers
    modal.querySelectorAll('.avatar-option').forEach(btn => {
        btn.addEventListener('click', async () => {
            const style = btn.dataset.style;
            const seed = btn.dataset.seed;
            const newAvatar = `https://api.dicebear.com/7.x/${style}/svg?seed=${seed}`;
            
            AppState.currentUser.avatar = newAvatar;
            await AuthService.updateUser(AppState.currentUser);
            
            showToast('✓ Avatar updated!');
            modal.remove();
            render();
        });
        
        // Hover effect
        btn.addEventListener('mouseenter', () => {
            btn.style.borderColor = 'var(--nexus-green)';
            btn.style.transform = 'translateY(-4px)';
            btn.style.boxShadow = '0 8px 16px rgba(0,0,0,0.2)';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.borderColor = 'transparent';
            btn.style.transform = 'translateY(0)';
            btn.style.boxShadow = 'none';
        });
    });
}

function attachSearchHandlers() {
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('search-input');
    const clearBtn = document.getElementById('clear-search');
    const backBtn = document.getElementById('back-from-search');
    
    // Auto-focus search input
    setTimeout(() => searchInput?.focus(), 100);
    
    // Live search as user types
    let searchTimeout;
    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value.trim();
        AppState.searchQuery = query;
        
        // Clear previous timeout
        clearTimeout(searchTimeout);
        
        if (query.length >= 2) {
            // Debounce for better performance
            searchTimeout = setTimeout(() => {
                AppState.liveSearchResults = GeminiService.liveSearch(query);
                
                // Update only the dropdown without full re-render
                const dropdown = document.getElementById('live-search-dropdown');
                if (dropdown) {
                    updateLiveSearchDropdown();
                } else {
                    render();
                }
            }, 150);
        } else {
            AppState.liveSearchResults = [];
            const dropdown = document.getElementById('live-search-dropdown');
            if (dropdown) {
                dropdown.remove();
            }
        }
    });
    
    // Attach live search item click handlers
    attachLiveSearchItemHandlers();
    
    searchForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const query = searchInput?.value.trim();
        if (!query) return;
        
        AppState.searchQuery = query;
        AppState.isSearching = true;
        AppState.liveSearchResults = []; // Clear live results
        render();
        
        try {
            console.log('Searching for:', query);
            const results = await GeminiService.searchNews(query);
            console.log('Search results:', results.length);
            AppState.searchResults = results;
        } catch (error) {
            console.error('Search failed:', error);
            AppState.searchResults = [];
        } finally {
            AppState.isSearching = false;
            render();
        }
    });
    
    clearBtn?.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (searchInput) searchInput.value = '';
        AppState.searchQuery = '';
        AppState.searchResults = [];
        AppState.liveSearchResults = [];
        render();
        setTimeout(() => searchInput?.focus(), 100);
    });
    
    backBtn?.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        AppState.currentView = 'FEED';
        AppState.searchQuery = '';
        AppState.searchResults = [];
        AppState.liveSearchResults = [];
        render();
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        const dropdown = document.getElementById('live-search-dropdown');
        const searchInput = document.getElementById('search-input');
        if (dropdown && !dropdown.contains(e.target) && e.target !== searchInput) {
            dropdown.remove();
        }
    });
}

function attachLiveSearchItemHandlers() {
    document.querySelectorAll('.live-search-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const articleId = btn.dataset.articleId;
            const article = AppState.feed.find(a => a.id === articleId);
            if (article) {
                AppState.selectedArticle = article;
                AppState.currentView = 'READER';
                AppState.aiChatOpen = false;
                AppState.chatMessages = [];
                AppState.liveSearchResults = [];
                trackArticleView(article);
                render();
            }
        });
    });
}

function updateLiveSearchDropdown() {
    const existingDropdown = document.getElementById('live-search-dropdown');
    if (existingDropdown) {
        existingDropdown.remove();
    }
    
    if (AppState.liveSearchResults.length === 0) return;
    
    const searchForm = document.getElementById('search-form');
    if (!searchForm) return;
    
    const dropdown = document.createElement('div');
    dropdown.id = 'live-search-dropdown';
    dropdown.style.cssText = `
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        margin-top: 0.5rem;
        background: ${AppState.darkMode ? 'var(--nexus-surface)' : 'white'};
        border-radius: 1rem;
        box-shadow: 0 8px 24px rgba(0,0,0,0.15);
        max-height: 400px;
        overflow-y: auto;
        z-index: 100;
        border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'};
    `;
    
    AppState.liveSearchResults.forEach(article => {
        const item = document.createElement('button');
        item.className = 'live-search-item';
        item.dataset.articleId = article.id;
        item.style.cssText = `
            width: 100%;
            padding: 1rem;
            display: flex;
            gap: 0.75rem;
            align-items: start;
            border: none;
            background: none;
            cursor: pointer;
            transition: background 0.2s;
            border-bottom: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'};
            text-align: left;
        `;
        
        item.innerHTML = `
            <img src="${article.imageUrl}" alt="${article.title}" style="width: 60px; height: 60px; border-radius: 0.5rem; object-fit: cover; flex-shrink: 0;">
            <div style="flex: 1; min-width: 0;">
                <div style="font-size: 0.875rem; font-weight: 600; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; margin-bottom: 0.25rem; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">
                    ${article.title}
                </div>
                <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.75rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">
                    <span style="padding: 0.125rem 0.5rem; background: rgba(29, 185, 84, 0.1); color: var(--nexus-green); border-radius: 9999px; font-weight: 600;">${article.category}</span>
                    <span>${article.source}</span>
                </div>
            </div>
        `;
        
        item.addEventListener('mouseenter', () => {
            item.style.background = AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)';
        });
        item.addEventListener('mouseleave', () => {
            item.style.background = 'transparent';
        });
        
        dropdown.appendChild(item);
    });
    
    searchForm.parentElement.appendChild(dropdown);
    attachLiveSearchItemHandlers();
    
    document.querySelectorAll('.search-tag-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.preventDefault();
            e.stopPropagation();
            const query = btn.dataset.query;
            AppState.searchQuery = query;
            AppState.isSearching = true;
            render();
            
            try {
                const results = await GeminiService.searchNews(query);
                AppState.searchResults = results;
            } catch (error) {
                console.error('Search failed:', error);
                AppState.searchResults = [];
            } finally {
                AppState.isSearching = false;
                render();
            }
        });
    });
    
    // Desktop navigation for search page
    document.querySelectorAll('.desktop-nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const nav = btn.dataset.nav;
            if (nav === 'feed') {
                AppState.currentView = 'FEED';
            } else if (nav === 'search') {
                AppState.currentView = 'SEARCH';
            } else if (nav === 'profile') {
                AppState.currentView = 'PROFILE';
            }
            render();
        });
    });
    
    // Desktop category buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const tab = btn.dataset.tab;
            AppState.activeTab = tab;
            AppState.currentView = 'FEED';
            await refreshFeed();
        });
    });
    
    // Bottom navigation
    document.querySelectorAll('.nav-button').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const nav = btn.dataset.nav;
            if (nav === 'feed') {
                AppState.currentView = 'FEED';
            } else if (nav === 'search') {
                AppState.currentView = 'SEARCH';
            } else if (nav === 'profile') {
                AppState.currentView = 'PROFILE';
            }
            render();
        });
    });
    
    // Attach article handlers for search results
    attachArticleHandlers();
}

function attachReaderHandlers() {
    document.getElementById('back-to-feed-reader')?.addEventListener('click', () => {
        AppState.selectedArticle = null;
        AppState.currentView = 'FEED';
        render();
    });
    
    let isSpeaking = false;
    let utterance = null;
    
    const toggleReadAloud = () => {
        if (isSpeaking) {
            window.speechSynthesis.cancel();
            isSpeaking = false;
        } else {
            const article = AppState.selectedArticle;
            if (!article) return;
            
            const textToRead = `${article.title}. ${article.author ? 'By ' + article.author : ''}. ${article.summary}`;
            utterance = new SpeechSynthesisUtterance(textToRead);
            
            const voices = window.speechSynthesis.getVoices();
            const preferredVoice = voices.find(v => 
                (v.name.includes('Google') || v.name.includes('Female')) && v.lang.startsWith('en')
            );
            
            if (preferredVoice) {
                utterance.voice = preferredVoice;
            }
            
            utterance.rate = 1.0;
            utterance.pitch = 1.1;
            
            utterance.onend = () => {
                isSpeaking = false;
            };
            utterance.onerror = () => {
                isSpeaking = false;
            };
            
            window.speechSynthesis.speak(utterance);
            isSpeaking = true;
        }
    };
    
    document.getElementById('read-aloud-btn')?.addEventListener('click', toggleReadAloud);
    document.getElementById('read-aloud-toggle')?.addEventListener('click', toggleReadAloud);
    
    const shareArticle = async () => {
        const article = AppState.selectedArticle;
        if (!article) return;
        
        if (navigator.share) {
            try {
                await navigator.share({
                    title: article.title,
                    text: article.shortDescription,
                    url: window.location.href
                });
            } catch (err) {
                console.log('Share canceled');
            }
        } else {
            navigator.clipboard.writeText(`${article.title}\n${window.location.href}`);
            showToast('Link copied to clipboard');
        }
    };
    
    document.getElementById('share-article-btn')?.addEventListener('click', shareArticle);
    document.getElementById('share-reader-btn')?.addEventListener('click', shareArticle);
    
    // AI Chatbot handlers
    document.getElementById('open-chat-btn')?.addEventListener('click', () => {
        AppState.aiChatOpen = true;
        AppState.chatContext = AppState.selectedArticle;
        AppState.chatMessages = [{
            role: 'assistant',
            content: `Hi! I'm your AI news assistant powered by Gemini. I have comprehensive knowledge beyond just this article and can answer questions about dates, locations, people involved, causes, implications, and much more about "${AppState.selectedArticle.title}". What would you like to know?`
        }];
        render();
    });
    
    document.querySelectorAll('.suggested-question-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const question = btn.dataset.question;
            AppState.aiChatOpen = true;
            AppState.chatContext = AppState.selectedArticle;
            AppState.chatMessages = [
                { role: 'user', content: question },
                { role: 'assistant', content: '🤔 Analyzing with AI...', isLoading: true }
            ];
            render();
            
            try {
                const response = await AIChatbotService.askAboutArticle(question, AppState.selectedArticle);
                AppState.chatMessages = AppState.chatMessages.filter(msg => !msg.isLoading);
                AppState.chatMessages.push({ role: 'assistant', content: response });
            } catch (error) {
                console.error('Chat error:', error);
                AppState.chatMessages = AppState.chatMessages.filter(msg => !msg.isLoading);
                AppState.chatMessages.push({ 
                    role: 'assistant', 
                    content: 'Sorry, I encountered an error. Please try asking your question again.' 
                });
            }
            render();
        });
    });
    
    document.getElementById('send-chat-btn')?.addEventListener('click', async () => {
        const input = document.getElementById('chat-input');
        const question = input.value.trim();
        if (!question) return;
        
        AppState.chatMessages.push({ role: 'user', content: question });
        input.value = '';
        
        // Add loading message
        AppState.chatMessages.push({ 
            role: 'assistant', 
            content: '🤔 Analyzing with AI...',
            isLoading: true 
        });
        render();
        
        try {
            const response = await AIChatbotService.askAboutArticle(question, AppState.chatContext);
            // Remove loading message
            AppState.chatMessages = AppState.chatMessages.filter(msg => !msg.isLoading);
            AppState.chatMessages.push({ role: 'assistant', content: response });
        } catch (error) {
            console.error('Chat error:', error);
            AppState.chatMessages = AppState.chatMessages.filter(msg => !msg.isLoading);
            AppState.chatMessages.push({ 
                role: 'assistant', 
                content: 'Sorry, I encountered an error. Please try asking your question again.' 
            });
        }
        render();
    });
    
    document.getElementById('chat-input')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            document.getElementById('send-chat-btn')?.click();
        }
    });
}

function attachWeatherHandlers() {
    document.getElementById('back-from-weather')?.addEventListener('click', () => {
        AppState.currentView = 'FEED';
        render();
    });
}
