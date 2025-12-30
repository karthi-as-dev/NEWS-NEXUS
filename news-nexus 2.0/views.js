// Additional View Renderers
function renderProfileView() {
    const avatarStyles = [
        'adventurer', 'avataaars', 'big-ears', 'big-smile', 'bottts', 'croodles',
        'fun-emoji', 'icons', 'identicon', 'lorelei', 'micah', 'miniavs',
        'open-peeps', 'personas', 'pixel-art', 'shapes', 'thumbs'
    ];
    
    return `
        <div class="main-container">
            ${renderDesktopSidebar()}
            <div class="desktop-content">
            <div class="header">
                <div class="px-5 py-4 flex items-center justify-between">
                    <h1 class="text-2xl font-display font-bold" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">
                        My <span style="color: var(--nexus-green);">Profile</span>
                    </h1>
                    <div style="display: flex; gap: 0.5rem;">
                        <button id="settings-btn" class="p-2 rounded-full" style="background: ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; border: none; cursor: pointer;">
                            <i data-lucide="settings" style="width: 18px; height: 18px;"></i>
                        </button>
                        <button id="theme-toggle" class="p-2 rounded-full" style="background: ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; border: none; cursor: pointer;">
                            <i data-lucide="${AppState.darkMode ? 'sun' : 'moon'}" style="width: 18px; height: 18px;"></i>
                        </button>
                    </div>
                </div>
            </div>
            
            <div class="main-content no-scrollbar">
                <!-- User Stats Card -->
                <div style="background: linear-gradient(135deg, var(--nexus-navy) 0%, #000 100%); padding: 1.5rem; border-radius: 1.5rem; color: white; margin-bottom: 2rem; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1); position: relative; overflow: hidden; border: 1px solid rgba(255,255,255,0.1);">
                    <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem; position: relative; z-index: 10;">
                        <div style="position: relative;">
                            <div style="width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, var(--nexus-green), var(--nexus-blue)); padding: 2px; cursor: pointer;" id="avatar-container">
                                ${AppState.currentUser?.avatar ? 
                                    `<img src="${AppState.currentUser.avatar}" alt="Profile" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover; border: 2px solid transparent;">` :
                                    `<div style="width: 100%; height: 100%; border-radius: 50%; background: var(--nexus-navy); display: flex; align-items: center; justify-content: center; border: 2px solid transparent;"><i data-lucide="user" style="width: 40px; height: 40px; color: var(--nexus-green);"></i></div>`
                                }
                            </div>
                            <button id="change-avatar-btn" style="position: absolute; bottom: 0; right: 0; width: 28px; height: 28px; border-radius: 50%; background: var(--nexus-green); border: 2px solid var(--nexus-navy); display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.3);">
                                <i data-lucide="camera" style="width: 14px; height: 14px; color: white;"></i>
                            </button>
                        </div>
                        <div>
                            <div style="display: flex; align-items: center; gap: 0.5rem;">
                                <h2 class="text-xl font-bold">${AppState.currentUser?.name || "Nexus User"}</h2>
                                ${AppState.currentUser?.isPremium ? 
                                    '<span style="background: var(--nexus-green); color: var(--nexus-navy); font-size: 10px; font-weight: 700; padding: 2px 6px; border-radius: 4px; display: flex; align-items: center; gap: 2px;"><i data-lucide="crown" style="width: 10px; height: 10px;"></i> PRO</span>' : 
                                    ''
                                }
                            </div>
                            <p style="color: var(--nexus-muted); font-size: 0.875rem;">${AppState.currentUser?.email}</p>
                        </div>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; padding: 0 0.5rem; position: relative; z-index: 10; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 1rem;">
                        <div style="display: flex; flex-direction: column; align-items: center;">
                            <span class="text-2xl font-bold font-display">${AppState.userActivity.articlesViewed.size}</span>
                            <div style="display: flex; align-items: center; font-size: 0.65rem; color: var(--nexus-muted); text-transform: uppercase; letter-spacing: 0.05em; margin-top: 0.25rem; text-align: center;">
                                <i data-lucide="eye" style="width: 10px; height: 10px; margin-right: 0.25rem;"></i> Read
                            </div>
                        </div>
                        <div style="display: flex; flex-direction: column; align-items: center;">
                            <span class="text-2xl font-bold font-display">${AppState.likedArticles.size}</span>
                            <div style="display: flex; align-items: center; font-size: 0.65rem; color: var(--nexus-muted); text-transform: uppercase; letter-spacing: 0.05em; margin-top: 0.25rem;">
                                <i data-lucide="heart" style="width: 10px; height: 10px; margin-right: 0.25rem;"></i> Liked
                            </div>
                        </div>
                        <div style="display: flex; flex-direction: column; align-items: center;">
                            <span class="text-2xl font-bold font-display">${AppState.savedArticles.size}</span>
                            <div style="display: flex; align-items: center; font-size: 0.65rem; color: var(--nexus-muted); text-transform: uppercase; letter-spacing: 0.05em; margin-top: 0.25rem;">
                                <i data-lucide="bookmark" style="width: 10px; height: 10px; margin-right: 0.25rem;"></i> Saved
                            </div>
                        </div>
                        <div style="display: flex; flex-direction: column; align-items: center;">
                            <span class="text-2xl font-bold font-display">${AppState.userActivity.totalReadingTime}</span>
                            <div style="display: flex; align-items: center; font-size: 0.65rem; color: var(--nexus-muted); text-transform: uppercase; letter-spacing: 0.05em; margin-top: 0.25rem;">
                                <i data-lucide="clock" style="width: 10px; height: 10px; margin-right: 0.25rem;"></i> Mins
                            </div>
                        </div>
                    </div>
                    
                    <div style="position: absolute; right: -1rem; bottom: -1rem; width: 8rem; height: 8rem; background: rgba(19, 137, 253, 0.2); border-radius: 50%; filter: blur(40px);"></div>
                </div>
                
                <!-- Activity Insights -->
                <div style="background: ${AppState.darkMode ? 'rgba(22, 27, 46, 0.5)' : 'white'}; border-radius: 1.5rem; padding: 1.5rem; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; margin-bottom: 1.5rem;">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-lg font-bold font-display" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">
                            Activity Insights
                        </h3>
                        <i data-lucide="trending-up" style="width: 20px; height: 20px; color: var(--nexus-green);"></i>
                    </div>
                    
                    <!-- Today's Screen Time -->
                    <div style="background: ${AppState.darkMode ? 'rgba(10, 15, 31, 0.5)' : 'var(--nexus-light-bg)'}; border-radius: 0.75rem; padding: 1rem; margin-bottom: 1rem;">
                        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem;">
                            <span style="font-size: 0.875rem; font-weight: 600; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">Today's Screen Time</span>
                            <span style="font-size: 1.25rem; font-weight: 700; color: var(--nexus-blue);">${getTodayScreenTime()} min</span>
                        </div>
                        <div style="height: 6px; background: ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}; border-radius: 9999px; overflow: hidden;">
                            <div style="height: 100%; background: linear-gradient(90deg, var(--nexus-blue), var(--nexus-purple)); width: ${Math.min((getTodayScreenTime() / 60) * 100, 100)}%; border-radius: 9999px; transition: width 0.3s;"></div>
                        </div>
                        <span style="font-size: 0.75rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; margin-top: 0.25rem; display: block;">Goal: 60 minutes</span>
                    </div>
                    
                    <!-- Top Categories -->
                    <div style="margin-bottom: 1rem;">
                        <span style="font-size: 0.875rem; font-weight: 600; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; margin-bottom: 0.75rem; display: block;">Most Read Categories</span>
                        ${getTopCategories(3).map((cat, index) => {
                            const colors = ['var(--nexus-green)', 'var(--nexus-blue)', 'var(--nexus-purple)'];
                            return `
                                <div style="display: flex; align-items: center; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'};">
                                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                                        <div style="width: 24px; height: 24px; background: ${colors[index]}20; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 700; color: ${colors[index]};">
                                            ${index + 1}
                                        </div>
                                        <span style="font-size: 0.875rem; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">${cat.category}</span>
                                    </div>
                                    <span style="font-size: 0.875rem; font-weight: 600; color: ${colors[index]};">${cat.count} articles</span>
                                </div>
                            `;
                        }).join('') || '<p style="font-size: 0.875rem; color: ' + (AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)') + '; text-align: center; padding: 1rem;">Start reading to see your top categories</p>'}
                    </div>
                    
                    <!-- Reading Stats -->
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.75rem;">
                        <div style="background: ${AppState.darkMode ? 'rgba(10, 15, 31, 0.5)' : 'var(--nexus-light-bg)'}; border-radius: 0.75rem; padding: 0.75rem; text-align: center;">
                            <div style="font-size: 1.5rem; font-weight: 700; color: var(--nexus-green);">${AppState.userActivity.totalReadingTime}</div>
                            <div style="font-size: 0.75rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; margin-top: 0.25rem;">Total Minutes</div>
                        </div>
                        <div style="background: ${AppState.darkMode ? 'rgba(10, 15, 31, 0.5)' : 'var(--nexus-light-bg)'}; border-radius: 0.75rem; padding: 0.75rem; text-align: center;">
                            <div style="font-size: 1.5rem; font-weight: 700; color: var(--nexus-blue);">${AppState.userActivity.articlesViewed.size}</div>
                            <div style="font-size: 0.75rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; margin-top: 0.25rem;">Articles Read</div>
                        </div>
                    </div>
                </div>
                
                <!-- Quick Actions -->
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 1.5rem;">
                    <button id="view-liked-btn" style="background: ${AppState.darkMode ? 'rgba(22, 27, 46, 0.5)' : 'white'}; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; border-radius: 1rem; padding: 1rem; display: flex; flex-direction: column; align-items: center; gap: 0.5rem; cursor: pointer; transition: all 0.3s;">
                        <div style="width: 48px; height: 48px; background: rgba(255, 92, 57, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                            <i data-lucide="heart" style="width: 24px; height: 24px; color: var(--nexus-orange);"></i>
                        </div>
                        <span style="font-size: 0.875rem; font-weight: 600; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">Liked Articles</span>
                        <span style="font-size: 0.75rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">${AppState.likedArticles.size} articles</span>
                    </button>
                    
                    <button id="view-saved-btn" style="background: ${AppState.darkMode ? 'rgba(22, 27, 46, 0.5)' : 'white'}; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; border-radius: 1rem; padding: 1rem; display: flex; flex-direction: column; align-items: center; gap: 0.5rem; cursor: pointer; transition: all 0.3s;">
                        <div style="width: 48px; height: 48px; background: rgba(19, 137, 253, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                            <i data-lucide="bookmark" style="width: 24px; height: 24px; color: var(--nexus-blue);"></i>
                        </div>
                        <span style="font-size: 0.875rem; font-weight: 600; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">Saved Articles</span>
                        <span style="font-size: 0.75rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">${AppState.savedArticles.size} articles</span>
                    </button>
                </div>
                
                <!-- Subscription Banner -->
                <button id="upgrade-btn" style="width: 100%; background: linear-gradient(90deg, rgba(29, 185, 84, 0.1) 0%, rgba(19, 137, 253, 0.1) 100%); border: 1px solid rgba(29, 185, 84, 0.3); border-radius: 1.5rem; padding: 1rem; margin-bottom: 1.5rem; display: flex; align-items: center; justify-content: space-between; cursor: pointer; transition: transform 0.3s;">
                    <div style="display: flex; align-items: center; gap: 0.75rem;">
                        <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, var(--nexus-green), var(--nexus-blue)); display: flex; align-items: center; justify-content: center; color: white;">
                            <i data-lucide="crown" style="width: 20px; height: 20px;"></i>
                        </div>
                        <div style="text-align: left;">
                            <h3 class="text-sm font-bold" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">
                                ${AppState.currentUser?.isPremium ? 'Nexus Pro Active' : 'Upgrade to Pro'}
                            </h3>
                            <p class="text-xs" style="color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">
                                ${AppState.currentUser?.isPremium ? 'Manage your subscription' : 'Ad-free, Deep Analysis & More'}
                            </p>
                        </div>
                    </div>
                    <i data-lucide="chevron-right" style="width: 20px; height: 20px; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}"></i>
                </button>
                
                <!-- Suggested Categories -->
                ${getSuggestedCategories().length > 0 ? `
                <div style="background: linear-gradient(135deg, rgba(29, 185, 84, 0.1) 0%, rgba(19, 137, 253, 0.1) 100%); border-radius: 1.5rem; padding: 1.5rem; border: 1px solid ${AppState.darkMode ? 'rgba(29, 185, 84, 0.2)' : 'rgba(29, 185, 84, 0.15)'}; margin-bottom: 1.5rem;">
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem;">
                        <i data-lucide="sparkles" style="width: 20px; height: 20px; color: var(--nexus-green);"></i>
                        <h3 class="font-bold" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">Suggested for You</h3>
                    </div>
                    <p class="text-sm mb-3" style="color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">
                        Based on your reading activity, you might enjoy these categories:
                    </p>
                    <div style="display: flex; flex-wrap: gap: 0.5rem;">
                        ${getSuggestedCategories().map(cat => `
                            <button class="add-suggested-category-btn" data-category="${cat}" style="padding: 0.5rem 1rem; background: ${AppState.darkMode ? 'rgba(29, 185, 84, 0.1)' : 'rgba(29, 185, 84, 0.05)'}; border: 1px solid var(--nexus-green); border-radius: 9999px; color: var(--nexus-green); font-size: 0.875rem; font-weight: 600; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 0.5rem;">
                                <i data-lucide="plus" style="width: 14px; height: 14px;"></i>
                                ${cat}
                            </button>
                        `).join('')}
                    </div>
                </div>
                ` : ''}
                
                <!-- Interests Section -->
                <div style="background: ${AppState.darkMode ? 'rgba(22, 27, 46, 0.5)' : 'white'}; border-radius: 1.5rem; padding: 1.5rem; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; margin-bottom: 1.5rem;">
                    <div class="flex items-center justify-between mb-3">
                        <div>
                            <h3 class="text-lg font-bold font-display" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">
                                Feed Preferences
                            </h3>
                            <p class="text-xs mt-1" style="color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">
                                ${AppState.interests.length} selected
                            </p>
                        </div>
                        <button id="select-all-interests" class="text-xs font-bold px-3 py-1.5 rounded-full" style="color: var(--nexus-blue); background: rgba(19, 137, 253, 0.1); border: none; cursor: pointer;">
                            ${AppState.interests.length === CATEGORIES.length ? 'Clear All' : 'Select All'}
                        </button>
                    </div>
                    <p class="text-sm mb-4" style="color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; line-height: 1.5;">
                        Tap categories to customize your "For You" feed. Selected topics will appear first.
                    </p>
                    
                    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 0.75rem;">
                        ${CATEGORIES.map(cat => {
                            const isSelected = AppState.interests.includes(cat);
                            const categoryIcons = {
                                'Tech': 'cpu', 'Business': 'trending-up', 'Politics': 'landmark',
                                'Crypto': 'bitcoin', 'Science': 'flask', 'Health': 'heart-pulse',
                                'Sports': 'trophy', 'Entertainment': 'film', 'Gaming': 'gamepad-2',
                                'Global': 'globe', 'Lifestyle': 'sparkles', 'Travel': 'plane',
                                'Automotive': 'car', 'Fashion': 'shirt'
                            };
                            return `
                                <button class="interest-toggle-btn" data-category="${cat}" style="padding: 1rem; border-radius: 1rem; border: 2px solid ${isSelected ? 'var(--nexus-green)' : (AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)')}; background: ${isSelected ? 'rgba(29, 185, 84, 0.1)' : (AppState.darkMode ? 'rgba(10, 15, 31, 0.5)' : 'var(--nexus-light-bg)')}; transition: all 0.3s; display: flex; flex-direction: column; align-items: center; gap: 0.5rem; cursor: pointer; position: relative; overflow: hidden;">
                                    ${isSelected ? '<div style="position: absolute; top: 0.5rem; right: 0.5rem; width: 20px; height: 20px; background: var(--nexus-green); border-radius: 50%; display: flex; align-items: center; justify-content: center;"><i data-lucide="check" style="width: 12px; height: 12px; color: white;"></i></div>' : ''}
                                    <div style="width: 40px; height: 40px; border-radius: 50%; background: ${isSelected ? 'var(--nexus-green)' : (AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)')}; display: flex; align-items: center; justify-content: center;">
                                        <i data-lucide="${categoryIcons[cat] || 'circle'}" style="width: 20px; height: 20px; color: ${isSelected ? 'white' : (AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)')}"></i>
                                    </div>
                                    <span class="font-bold text-sm" style="color: ${isSelected ? 'var(--nexus-green)' : (AppState.darkMode ? 'white' : 'var(--nexus-light-text)')};">${cat}</span>
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>
                
                <!-- Language Settings -->
                <div style="background: ${AppState.darkMode ? 'rgba(22, 27, 46, 0.5)' : 'white'}; border-radius: 1.5rem; padding: 1.5rem; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; margin-bottom: 1.5rem;">
                    <div class="flex items-center justify-between mb-4">
                        <div>
                            <h3 class="text-lg font-bold font-display" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">
                                Language Settings
                            </h3>
                            <p class="text-xs mt-1" style="color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">
                                Translate articles to your preferred language
                            </p>
                        </div>
                        <i data-lucide="languages" style="width: 24px; height: 24px; color: var(--nexus-blue);"></i>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 0.75rem;">
                        ${Object.entries(TranslationService.languages).map(([code, name]) => {
                            const isSelected = AppState.language === code;
                            return `
                                <button class="language-btn" data-lang="${code}" style="padding: 0.75rem; border-radius: 0.75rem; border: 2px solid ${isSelected ? 'var(--nexus-blue)' : (AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)')}; background: ${isSelected ? 'rgba(19, 137, 253, 0.1)' : (AppState.darkMode ? 'rgba(10, 15, 31, 0.5)' : 'var(--nexus-light-bg)')}; transition: all 0.3s; cursor: pointer; position: relative;">
                                    ${isSelected ? '<div style="position: absolute; top: 0.25rem; right: 0.25rem; width: 16px; height: 16px; background: var(--nexus-blue); border-radius: 50%; display: flex; align-items: center; justify-content: center;"><i data-lucide="check" style="width: 10px; height: 10px; color: white;"></i></div>' : ''}
                                    <div style="font-size: 0.875rem; font-weight: 600; color: ${isSelected ? 'var(--nexus-blue)' : (AppState.darkMode ? 'white' : 'var(--nexus-light-text)')}; text-align: center;">${name}</div>
                                    <div style="font-size: 0.65rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; text-align: center; margin-top: 0.25rem; text-transform: uppercase;">${code}</div>
                                </button>
                            `;
                        }).join('')}
                    </div>
                    
                    ${AppState.isTranslating ? `
                        <div style="margin-top: 1rem; padding: 0.75rem; background: rgba(19, 137, 253, 0.1); border-radius: 0.75rem; display: flex; align-items: center; gap: 0.5rem;">
                            <div class="loader" style="width: 16px; height: 16px; border-width: 2px; border-color: rgba(19, 137, 253, 0.2); border-top-color: var(--nexus-blue);"></div>
                            <span style="font-size: 0.875rem; color: var(--nexus-blue); font-weight: 600;">Translating articles...</span>
                        </div>
                    ` : ''}
                </div>
                
                <!-- Account Actions -->
                <div style="background: ${AppState.darkMode ? 'rgba(22, 27, 46, 0.5)' : 'white'}; border-radius: 1.5rem; padding: 0.5rem; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; display: flex; flex-direction: column; gap: 0.25rem;">
                    <button id="logout-btn" style="width: 100%; text-align: left; padding: 0.75rem 1rem; color: #ef4444; border-radius: 0.75rem; display: flex; align-items: center; gap: 0.5rem; transition: background 0.3s; font-weight: 700; background: none; border: none; cursor: pointer;">
                        <i data-lucide="log-out" style="width: 18px; height: 18px;"></i>
                        Log Out
                    </button>
                </div>
            </div>
            
            ${renderBottomNav()}
            </div>
        </div>
    `;
}

function renderSearchView() {
    return `
        <div class="main-container">
            ${renderDesktopSidebar()}
            <div class="desktop-content">
            <div class="header">
                <div class="px-4 py-4 flex items-center gap-3" style="height: 80px;">
                    <button id="back-from-search" class="p-2" style="margin-left: -0.5rem; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; background: none; border: none; cursor: pointer;">
                        <i data-lucide="arrow-left" style="width: 24px; height: 24px;"></i>
                    </button>
                    <div style="flex: 1; position: relative;">
                        <form id="search-form" style="position: relative;">
                            <input type="text" id="search-input" placeholder="Search news, topics, sources..." value="${AppState.searchQuery}" autocomplete="off"
                                style="width: 100%; background: ${AppState.darkMode ? 'var(--nexus-surface)' : 'white'}; border-radius: 1rem; padding: 0.75rem 1rem 0.75rem 3rem; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; border: none; box-shadow: 0 4px 6px rgba(0,0,0,0.05); font-size: 0.875rem;">
                            <i data-lucide="search" style="position: absolute; left: 1rem; top: 0.875rem; width: 20px; height: 20px; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};"></i>
                            ${AppState.searchQuery ? 
                                '<button type="button" id="clear-search" style="position: absolute; right: 0.75rem; top: 0.875rem; background: none; border: none; cursor: pointer; color: ' + (AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)') + ';"><i data-lucide="x" style="width: 20px; height: 20px;"></i></button>' : 
                                ''
                            }
                        </form>
                        
                        <!-- Live Search Results Dropdown -->
                        ${AppState.liveSearchResults.length > 0 && AppState.searchQuery && !AppState.isSearching ? `
                        <div id="live-search-dropdown" style="position: absolute; top: 100%; left: 0; right: 0; margin-top: 0.5rem; background: ${AppState.darkMode ? 'var(--nexus-surface)' : 'white'}; border-radius: 1rem; box-shadow: 0 8px 24px rgba(0,0,0,0.15); max-height: 400px; overflow-y: auto; z-index: 100; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'};">
                            ${AppState.liveSearchResults.map(article => `
                                <button class="live-search-item" data-article-id="${article.id}" style="width: 100%; padding: 1rem; display: flex; gap: 0.75rem; align-items: start; border: none; background: none; cursor: pointer; transition: background 0.2s; border-bottom: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; text-align: left;" onmouseover="this.style.background='${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'}'" onmouseout="this.style.background='transparent'">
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
                                </button>
                            `).join('')}
                        </div>
                        ` : ''}
                    </div>
                </div>
            </div>
            
            <div class="main-content no-scrollbar">
                ${AppState.isSearching ? `
                    <div class="text-center" style="padding: 8rem 0;">
                        <div class="loader" style="width: 48px; height: 48px; margin: 0 auto 1.5rem; border-color: rgba(19, 137, 253, 0.1); border-top-color: var(--nexus-blue);"></div>
                        <p class="font-medium" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">Scanning global networks...</p>
                        <p class="text-xs mt-2" style="color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">Analyzing bias and credibility</p>
                    </div>
                ` : AppState.searchResults.length > 0 ? `
                    <div class="article-grid">
                        ${AppState.searchResults.map((article, index) => renderArticleCard(article, index)).join('')}
                    </div>
                ` : AppState.searchQuery ? `
                    <div class="text-center" style="padding: 5rem 0; opacity: 0.5;">
                        <i data-lucide="search" style="width: 48px; height: 48px; margin: 0 auto 1rem; color: #9ca3af;"></i>
                        <p style="color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">No results found for "${AppState.searchQuery}"</p>
                    </div>
                ` : `
                    <div class="text-center" style="padding: 5rem 2rem;">
                        <div style="width: 80px; height: 80px; background: rgba(19, 137, 253, 0.1); border-radius: 50%; display: flex; align-items: center; justify-center; margin: 0 auto 1.5rem;">
                            <i data-lucide="globe" style="width: 40px; height: 40px; color: var(--nexus-blue);"></i>
                        </div>
                        <p class="font-bold text-lg mb-2" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">Search the Global Nexus</p>
                        <p class="text-sm mb-6" style="color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; line-height: 1.5;">
                            Access real-time intelligence from thousands of sources worldwide.
                        </p>
                        
                        <div style="display: flex; flex-wrap: justify-center; gap: 0.5rem;">
                            ${['Climate Change', 'NVIDIA Stock', 'Election Results', 'Mars Mission'].map(tag => `
                                <button class="search-tag-btn" data-query="${tag}" style="padding: 0.5rem 1rem; background: ${AppState.darkMode ? 'var(--nexus-surface)' : 'white'}; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}; border-radius: 9999px; font-size: 0.75rem; font-weight: 700; cursor: pointer; transition: all 0.3s; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">
                                    ${tag}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                `}
            </div>
            
            ${renderBottomNav()}
            </div>
        </div>
    `;
}

function renderReaderView() {
    if (!AppState.selectedArticle) return renderFeedView();
    
    const article = AppState.selectedArticle;
    
    return `
        <div style="min-height: 100vh; background: ${AppState.darkMode ? 'var(--nexus-navy)' : 'white'}; padding-bottom: 5rem;">
            <!-- Sticky Header -->
            <div style="position: sticky; top: 0; z-index: 50; background: ${AppState.darkMode ? 'rgba(10, 15, 31, 0.9)' : 'rgba(255, 255, 255, 0.9)'}; backdrop-filter: blur(20px); border-bottom: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; padding: 0 1rem; height: 56px; display: flex; align-items: center; justify-content: space-between;">
                <button id="back-to-feed-reader" style="padding: 0.5rem; margin-left: -0.5rem; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; background: none; border: none; cursor: pointer;">
                    <i data-lucide="arrow-left" style="width: 24px; height: 24px;"></i>
                </button>
                <div style="display: flex; gap: 0.5rem;">
                    <button id="read-aloud-btn" style="padding: 0.5rem; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; background: none; border: none; cursor: pointer;">
                        <i data-lucide="play-circle" style="width: 20px; height: 20px;"></i>
                    </button>
                    <button id="share-article-btn" style="padding: 0.5rem; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; background: none; border: none; cursor: pointer;">
                        <i data-lucide="share-2" style="width: 20px; height: 20px;"></i>
                    </button>
                </div>
            </div>
            
            <!-- Hero Image -->
            <div style="width: 100%; height: 18rem; position: relative; overflow: hidden;">
                <img src="${article.imageUrl}" alt="${article.title}" style="width: 100%; height: 100%; object-fit: cover;">
                <div style="position: absolute; inset: 0; background: linear-gradient(to top, ${AppState.darkMode ? 'var(--nexus-navy)' : 'white'}, transparent); opacity: 0.8;"></div>
            </div>
            
            <!-- Content -->
            <div style="padding: 0 1.25rem; margin-top: -5rem; position: relative; z-index: 10; max-width: 48rem; margin-left: auto; margin-right: auto;">
                <div style="background: var(--nexus-green); width: fit-content; padding: 0.25rem 0.75rem; border-radius: 9999px; color: var(--nexus-navy); font-weight: 700; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 1rem; box-shadow: 0 0 15px rgba(29, 185, 84, 0.4);">
                    ${article.category}
                </div>
                
                <h1 class="text-3xl font-bold font-display mb-4" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; line-height: 1.2; text-shadow: ${AppState.darkMode ? '0 2px 4px rgba(0,0,0,0.3)' : 'none'};">
                    ${article.title}
                </h1>
                
                <div class="flex items-center justify-between pb-6 mb-6" style="border-bottom: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'};">
                    <div style="display: flex; align-items: center; gap: 0.75rem;">
                        <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, var(--nexus-blue), var(--nexus-purple)); display: flex; align-items: center; justify-content: center; font-weight: 700; color: white;">
                            ${article.author ? article.author.charAt(0) : "N"}
                        </div>
                        <div>
                            <div class="text-sm font-semibold" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">${article.author || "News Nexus"}</div>
                            <div class="text-xs" style="color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">${article.timestamp} • ${article.source}</div>
                        </div>
                    </div>
                    <button id="read-aloud-toggle" style="width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}; color: var(--nexus-green); border: none; cursor: pointer; transition: all 0.3s;">
                        <i data-lucide="play-circle" style="width: 24px; height: 24px;"></i>
                    </button>
                </div>
                
                <!-- Article Content -->
                <article class="text-lg mb-6" style="color: ${AppState.darkMode ? '#d1d5db' : 'var(--nexus-light-text)'}; line-height: 1.8; font-family: Georgia, serif;">
                    ${article.summary.split('\n\n').map(para => `<p style="margin-bottom: 1.5rem;">${para.trim()}</p>`).join('')}
                </article>
                
                <!-- Read Full Article Button -->
                ${article.link ? `
                <div style="margin-bottom: 2rem;">
                    <a href="${article.link}" target="_blank" rel="noopener noreferrer" class="read-more-btn" style="width: 100%; display: flex; align-items: center; justify-content: center; gap: 0.75rem; padding: 1rem; border-radius: 1rem; transition: all 0.3s; background: linear-gradient(135deg, var(--nexus-blue), var(--nexus-purple)); color: white; font-weight: 700; font-size: 1rem; text-decoration: none; box-shadow: 0 8px 20px rgba(19, 137, 253, 0.3); border: none;">
                        <i data-lucide="external-link" style="width: 20px; height: 20px;"></i>
                        <span>Read Full Article on ${article.source}</span>
                    </a>
                </div>
                ` : ''}
                
                <!-- AI Assistant Widget -->
                <div style="background: linear-gradient(135deg, rgba(123, 63, 242, 0.1) 0%, rgba(19, 137, 253, 0.1) 100%); border-radius: 1.5rem; padding: 1.5rem; border: 1px solid ${AppState.darkMode ? 'rgba(123, 63, 242, 0.2)' : 'rgba(123, 63, 242, 0.15)'}; margin-bottom: 1.5rem;">
                    <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                        <div style="width: 48px; height: 48px; background: linear-gradient(135deg, var(--nexus-purple), var(--nexus-blue)); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                            <i data-lucide="bot" style="width: 24px; height: 24px; color: white;"></i>
                        </div>
                        <div>
                            <h3 class="font-bold" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">AI News Assistant</h3>
                            <p class="text-xs" style="color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">Ask me anything about this article</p>
                        </div>
                    </div>
                    
                    ${AppState.aiChatOpen ? `
                        <!-- Chat Messages -->
                        <div id="chat-messages" style="max-height: 300px; overflow-y: auto; margin-bottom: 1rem; padding: 0.75rem; background: ${AppState.darkMode ? 'rgba(10, 15, 31, 0.5)' : 'rgba(255, 255, 255, 0.5)'}; border-radius: 0.75rem;">
                            ${AppState.chatMessages.map(msg => `
                                <div style="margin-bottom: 1rem; display: flex; gap: 0.5rem; ${msg.role === 'user' ? 'flex-direction: row-reverse' : ''};">
                                    <div style="width: 32px; height: 32px; border-radius: 50%; background: ${msg.role === 'user' ? 'var(--nexus-green)' : 'var(--nexus-purple)'}; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                                        <i data-lucide="${msg.role === 'user' ? 'user' : 'bot'}" style="width: 16px; height: 16px; color: white;"></i>
                                    </div>
                                    <div style="flex: 1; padding: 0.75rem; background: ${msg.role === 'user' ? 'rgba(29, 185, 84, 0.1)' : 'rgba(123, 63, 242, 0.1)'}; border-radius: 0.75rem; font-size: 0.875rem; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">
                                        ${msg.content}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                        
                        <!-- Chat Input -->
                        <div style="display: flex; gap: 0.5rem;">
                            <input type="text" id="chat-input" placeholder="Ask about this article..." style="flex: 1; padding: 0.75rem; border-radius: 0.75rem; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}; background: ${AppState.darkMode ? 'rgba(10, 15, 31, 0.5)' : 'white'}; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; font-size: 0.875rem;">
                            <button id="send-chat-btn" style="padding: 0.75rem 1rem; background: linear-gradient(135deg, var(--nexus-purple), var(--nexus-blue)); color: white; border: none; border-radius: 0.75rem; cursor: pointer; font-weight: 600;">
                                <i data-lucide="send" style="width: 16px; height: 16px;"></i>
                            </button>
                        </div>
                    ` : `
                        <!-- Suggested Questions -->
                        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                            ${AIChatbotService.getSuggestedQuestions(article).slice(0, 3).map(q => `
                                <button class="suggested-question-btn" data-question="${q}" style="padding: 0.75rem; background: ${AppState.darkMode ? 'rgba(123, 63, 242, 0.1)' : 'rgba(123, 63, 242, 0.05)'}; border: 1px solid ${AppState.darkMode ? 'rgba(123, 63, 242, 0.2)' : 'rgba(123, 63, 242, 0.1)'}; border-radius: 0.75rem; text-align: left; cursor: pointer; transition: all 0.2s; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; font-size: 0.875rem;">
                                    <i data-lucide="message-circle" style="width: 14px; height: 14px; margin-right: 0.5rem; color: var(--nexus-purple);"></i>
                                    ${q}
                                </button>
                            `).join('')}
                        </div>
                        
                        <button id="open-chat-btn" style="width: 100%; margin-top: 1rem; padding: 0.75rem; background: linear-gradient(135deg, var(--nexus-purple), var(--nexus-blue)); color: white; border: none; border-radius: 0.75rem; cursor: pointer; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                            <i data-lucide="message-square" style="width: 16px; height: 16px;"></i>
                            Start Conversation
                        </button>
                    `}
                </div>
            </div>
        </div>
    `;
}


function renderWeatherView() {
    const weather = AppState.weatherData;
    const t = (text) => TranslationService.translateUI(text, AppState.language);
    
    return `
        <div style="min-height: 100vh; background: ${AppState.darkMode ? 'var(--nexus-navy)' : 'white'}; padding-bottom: 5rem;">
            <!-- Header -->
            <div style="position: sticky; top: 0; z-index: 50; background: ${AppState.darkMode ? 'rgba(10, 15, 31, 0.9)' : 'rgba(255, 255, 255, 0.9)'}; backdrop-filter: blur(20px); border-bottom: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; padding: 0 1rem; height: 56px; display: flex; align-items: center; justify-content: space-between;">
                <button id="back-from-weather" style="padding: 0.5rem; margin-left: -0.5rem; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; background: none; border: none; cursor: pointer;">
                    <i data-lucide="arrow-left" style="width: 24px; height: 24px;"></i>
                </button>
                <h2 class="font-bold text-lg" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">Weather Sense</h2>
                <div style="width: 40px;"></div>
            </div>
            
            <!-- Content -->
            <div style="padding: 1.5rem; max-width: 1200px; margin: 0 auto;">
                <!-- Current Weather Card -->
                <div style="background: linear-gradient(135deg, rgba(19, 137, 253, 0.2) 0%, rgba(147, 51, 234, 0.2) 100%); border-radius: 2rem; padding: 2rem; margin-bottom: 2rem; position: relative; overflow: hidden; border: 1px solid ${AppState.darkMode ? 'rgba(19, 137, 253, 0.3)' : 'rgba(19, 137, 253, 0.2)'};">
                    <div style="position: absolute; top: 1rem; right: 1rem; opacity: 0.1;">
                        <i data-lucide="cloud-sun" style="width: 120px; height: 120px; color: var(--nexus-blue);"></i>
                    </div>
                    
                    <div style="position: relative; z-index: 10;">
                        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                            <i data-lucide="map-pin" style="width: 16px; height: 16px; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};"></i>
                            <h3 class="font-bold" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">${weather.location}</h3>
                        </div>
                        <p class="text-xs mb-4" style="color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">Local Time: ${new Date().toLocaleTimeString()}</p>
                        
                        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 2rem;">
                            <div>
                                <div style="font-size: 4rem; font-weight: 700; line-height: 1; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">${weather.temp}°C</div>
                                <div style="font-size: 1.25rem; margin-top: 0.5rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">${weather.condition}</div>
                            </div>
                            <div style="width: 80px; height: 80px; background: rgba(19, 137, 253, 0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                                <i data-lucide="cloud-sun" style="width: 48px; height: 48px; color: var(--nexus-blue);"></i>
                            </div>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; padding-top: 1.5rem; border-top: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'};">
                            <div>
                                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                                    <i data-lucide="droplets" style="width: 16px; height: 16px; color: var(--nexus-blue);"></i>
                                    <span style="font-size: 0.75rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">${t('Humidity')}</span>
                                </div>
                                <div style="font-size: 1.5rem; font-weight: 700; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">${weather.humidity}%</div>
                            </div>
                            <div>
                                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                                    <i data-lucide="wind" style="width: 16px; height: 16px; color: var(--nexus-blue);"></i>
                                    <span style="font-size: 0.75rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">${t('Wind')}</span>
                                </div>
                                <div style="font-size: 1.5rem; font-weight: 700; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">${weather.wind} km/h</div>
                            </div>
                            <div>
                                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                                    <i data-lucide="thermometer" style="width: 16px; height: 16px; color: var(--nexus-blue);"></i>
                                    <span style="font-size: 0.75rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">${t('Feels Like')}</span>
                                </div>
                                <div style="font-size: 1.5rem; font-weight: 700; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">${weather.feelsLike}°C</div>
                            </div>
                        </div>
                        
                        <div style="margin-top: 1.5rem; padding: 1rem; background: rgba(19, 137, 253, 0.1); border-radius: 1rem; display: flex; align-items: center; gap: 0.75rem;">
                            <i data-lucide="sparkles" style="width: 20px; height: 20px; color: var(--nexus-blue);"></i>
                            <span style="font-size: 0.875rem; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">AI Insight: Expect ${weather.condition.toLowerCase()} conditions to continue with a high of ${weather.high}°C.</span>
                        </div>
                    </div>
                </div>
                
                <!-- 5-Day Forecast -->
                <div style="background: ${AppState.darkMode ? 'rgba(22, 27, 46, 0.5)' : 'white'}; border-radius: 1.5rem; padding: 1.5rem; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; margin-bottom: 2rem;">
                    <h3 class="text-lg font-bold mb-4" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">${t('5-Day Forecast')}</h3>
                    
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 1rem;">
                        ${weather.forecast.map(day => `
                            <div style="background: ${AppState.darkMode ? 'rgba(10, 15, 31, 0.5)' : 'var(--nexus-light-bg)'}; border-radius: 1rem; padding: 1.5rem; text-align: center; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'};">
                                <div style="font-size: 0.875rem; font-weight: 600; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; margin-bottom: 1rem;">${day.day}</div>
                                <div style="width: 48px; height: 48px; margin: 0 auto 1rem; background: rgba(19, 137, 253, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                                    <i data-lucide="${day.icon}" style="width: 24px; height: 24px; color: var(--nexus-blue);"></i>
                                </div>
                                <div style="font-size: 1.5rem; font-weight: 700; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; margin-bottom: 0.5rem;">${day.temp}°C</div>
                                <div style="font-size: 0.75rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">${day.condition}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <!-- Additional Details -->
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                    <div style="background: ${AppState.darkMode ? 'rgba(22, 27, 46, 0.5)' : 'white'}; border-radius: 1rem; padding: 1.5rem; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; text-align: center;">
                        <div style="font-size: 0.875rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; margin-bottom: 0.5rem;">${t('High')}</div>
                        <div style="font-size: 2rem; font-weight: 700; color: var(--nexus-orange);">${weather.high}°C</div>
                    </div>
                    <div style="background: ${AppState.darkMode ? 'rgba(22, 27, 46, 0.5)' : 'white'}; border-radius: 1rem; padding: 1.5rem; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; text-align: center;">
                        <div style="font-size: 0.875rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; margin-bottom: 0.5rem;">${t('Low')}</div>
                        <div style="font-size: 2rem; font-weight: 700; color: var(--nexus-blue);">${weather.low}°C</div>
                    </div>
                </div>
            </div>
            
            ${renderBottomNav()}
        </div>
    `;
}
