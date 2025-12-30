// NEWS NEXUS - Main Application
// State Management
const AppState = {
    currentView: 'LOGIN',
    currentUser: null,
    interests: [],
    feed: [],
    selectedArticle: null,
    activeTab: 'For You',
    darkMode: true,
    isSidebarOpen: false,
    likedArticles: new Set(),
    dislikedArticles: new Set(),
    followedSources: new Set(),
    savedArticles: new Set(),
    hiddenArticles: new Set(),
    page: 1,
    loadingRealtime: false,
    loadingMore: false,
    userLocation: null,
    weatherData: {
        location: 'Coimbatore',
        temp: 28,
        condition: 'Scattered Clouds',
        humidity: 78,
        wind: 5.14,
        feelsLike: 32,
        high: 30,
        low: 24,
        forecast: [
            { day: 'Thu', temp: 28, condition: 'Light Rain', icon: 'cloud-rain' },
            { day: 'Fri', temp: 21, condition: 'Light Rain', icon: 'cloud-rain' },
            { day: 'Sat', temp: 20, condition: 'Light Rain', icon: 'cloud-rain' },
            { day: 'Sun', temp: 20, condition: 'Light Rain', icon: 'cloud-rain' },
            { day: 'Mon', temp: 21, condition: 'Light Rain', icon: 'cloud-rain' }
        ]
    },
    searchQuery: '',
    searchResults: [],
    isSearching: false,
    seenArticleIds: new Set(), // Track all article IDs ever shown
    liveSearchResults: [],
    apiConnected: false,
    lastFetchTime: null,
    offlineNotified: false,
    language: 'en',
    translationCache: new Map(),
    isTranslating: false,
    aiChatOpen: false,
    chatMessages: [],
    chatContext: null,
    userActivity: {
        totalReadingTime: 0, // in minutes
        articlesViewed: new Set(),
        categoryViews: {},
        dailyScreenTime: {},
        sessionStartTime: Date.now(),
        lastActiveTime: Date.now(),
        viewedArticleDetails: [],
        categoryEngagement: {}, // Track engagement per category
        readingPatterns: {} // Track reading patterns
    }
};

// Constants
const API_KEY = 'AIzaSyDSmbajXBKE6hfm1y3x3A3e5v5ZV2Xn2Xc';  // Gemini API key
const CATEGORIES = [
    'Tech', 'Hackathons', 'Business', 'Politics', 'Crypto', 'Science', 
    'Health', 'Sports', 'Entertainment', 'Gaming', 'Global',
    'Lifestyle', 'Travel', 'Automotive', 'Fashion'
];

const MOCK_ARTICLES = [
    {
        id: '1',
        title: "SpaceX Starship Successfully Reaches Orbit in Historic Test",
        shortDescription: "The massive rocket achieved orbital velocity for the first time.",
        summary: "SpaceX's Starship has successfully reached orbit in its latest test flight, marking a historic milestone in space exploration and bringing humanity one step closer to becoming a multi-planetary species.\n\nThe massive rocket achieved orbital velocity after a flawless launch sequence from Starbase, Texas, at 7:00 AM local time. Engineers at SpaceX headquarters erupted in celebration as telemetry confirmed the spacecraft had reached its target altitude of 150 kilometers and velocity of 28,000 kilometers per hour.\n\nThis achievement represents years of iterative development and testing, with previous attempts providing valuable data that led to this success. The test flight included several critical milestones: successful stage separation, booster return and landing, orbital insertion, and controlled re-entry demonstration.\n\n'This is a defining moment for space exploration,' said Elon Musk, SpaceX CEO, during a post-launch press conference. 'Starship is designed to carry up to 100 people to Mars, and today we proved the fundamental architecture works.'\n\nThe implications for future Mars missions and satellite deployment are significant. Starship's fully reusable design promises to dramatically reduce the cost of space access from approximately $10,000 per kilogram to potentially under $100 per kilogram. This cost reduction could revolutionize space-based industries, from telecommunications to scientific research.\n\nNASA Administrator Bill Nelson congratulated the SpaceX team, noting that Starship will play a crucial role in the Artemis program's goal of returning humans to the Moon. The spacecraft is contracted to serve as the lunar lander for Artemis III, currently scheduled for 2026.\n\nIndustry experts predict this success will accelerate the timeline for Mars missions, with some analysts suggesting a crewed mission could occur within the next decade. The test also demonstrated new heat shield technology that will be critical for protecting astronauts during atmospheric re-entry from deep space missions.\n\nThe next phase of testing will focus on orbital refueling capabilities, a key requirement for missions beyond Earth orbit. SpaceX plans to conduct multiple test flights over the coming months to validate all systems before carrying crew.",
        imageUrl: "https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=400&h=300&fit=crop&q=60",
        category: 'Science',
        source: "Orbital News",
        timestamp: "12m ago",
        readTime: "8 min read",
        biasScore: 2,
        breaking: true,
        author: "Dr. Sarah Jensen"
    },
    {
        id: '2',
        title: "Federal Reserve Signals Pause on Interest Rate Hikes",
        shortDescription: "Central bank indicates potential shift in monetary policy amid cooling inflation.",
        summary: "The Federal Reserve has signaled a potential pause in its aggressive interest rate hiking campaign, citing recent data showing inflation beginning to moderate, in a move that could reshape the economic landscape for millions of Americans.\n\nFed Chair Jerome Powell indicated during Wednesday's Federal Open Market Committee (FOMC) meeting that the central bank would take a more measured approach in upcoming meetings, carefully weighing economic data before making further policy adjustments. The federal funds rate currently stands at 5.25-5.50%, the highest level in 22 years.\n\n'We have come a long way in our fight against inflation,' Powell stated during the press conference. 'While we remain committed to bringing inflation down to our 2% target, we recognize the need to balance our inflation mandate with our employment mandate.'\n\nThis shift comes as consumer price increases have shown signs of slowing. The Consumer Price Index (CPI) rose 3.2% year-over-year in the latest report, down from a peak of 9.1% in June 2022. Core inflation, which excludes volatile food and energy prices, has also moderated to 4.1%.\n\nMarket analysts are interpreting this as a dovish pivot that could provide relief to borrowers and support economic growth. Stock markets rallied on the news, with the S&P 500 gaining 2.1% and the Nasdaq climbing 2.8%. Bond yields fell sharply, with the 10-year Treasury yield dropping to 4.2%.\n\n'This is a significant shift in Fed policy,' said Dr. Elizabeth Warren, chief economist at Goldman Sachs. 'The pause gives the economy time to absorb the cumulative impact of previous rate hikes while maintaining the Fed's credibility on inflation.'\n\nThe decision has immediate implications for consumers. Mortgage rates, which have been hovering near 7%, could begin to decline, potentially reviving the housing market. Credit card rates and auto loan rates may also see downward pressure in the coming months.\n\nHowever, some economists warn that pausing too soon could allow inflation to re-accelerate. 'The Fed needs to remain vigilant,' cautioned Professor James Martinez of MIT. 'Historical precedent shows that premature policy easing can lead to persistent inflation.'\n\nThe labor market remains robust, with unemployment at 3.8% and job creation averaging 200,000 per month. This strength gives the Fed flexibility to pause without risking a sharp economic downturn. The central bank will continue to monitor incoming data closely, with particular attention to wage growth, housing costs, and services inflation.",
        imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=300&fit=crop&q=60",
        category: 'Business',
        source: "Financial Times",
        timestamp: "1h ago",
        readTime: "9 min read",
        biasScore: 1,
        breaking: true,
        author: "Michael Chen"
    },
    {
        id: '3',
        title: "Apple Vision Pro 2 Details Leaked Ahead of Launch",
        shortDescription: "Next-generation spatial computer promises improved performance and lower price point.",
        summary: "Leaked documents reveal Apple's ambitious plans for the Vision Pro 2, featuring significant improvements over the first generation that could finally bring spatial computing to the mainstream market.\n\nThe new model is expected to include Apple's latest M3 chip, delivering up to 40% better graphics performance and 30% improved power efficiency compared to the M2-powered original. This performance boost will enable more sophisticated augmented reality applications and longer battery life, addressing two key limitations of the first-generation device.\n\nEnhanced eye-tracking capabilities represent another major upgrade. According to sources familiar with the development, Apple has refined the eye-tracking system to reduce latency by 50% and improve accuracy in low-light conditions. The new system uses additional infrared cameras and advanced machine learning algorithms to predict user intent more accurately.\n\nPerhaps most significantly, the Vision Pro 2 will feature a redesigned chassis that reduces weight by approximately 20%, from 600 grams to around 480 grams. This addresses one of the most common complaints from early adopters, who reported discomfort during extended use. The lighter design incorporates new materials, including a carbon fiber frame and thinner display panels.\n\nPricing details suggest Apple is targeting a more accessible market segment. Sources indicate the base model will start at $2,499, compared to the original's $3,499 price tag. This $1,000 reduction comes from manufacturing efficiencies, component cost reductions, and Apple's strategy to drive adoption through volume sales.\n\nThe company is also reportedly working on expanding the visionOS app ecosystem with major partnerships. Gaming companies including Epic Games, Unity, and several major publishers are developing exclusive titles. Productivity software makers like Adobe, Microsoft, and Autodesk are creating professional applications that leverage the device's spatial computing capabilities.\n\n'The Vision Pro 2 represents Apple's commitment to making spatial computing a mainstream technology,' said industry analyst Ming-Chi Kuo. 'The combination of improved performance, better ergonomics, and lower pricing could drive adoption rates 3-4 times higher than the first generation.'\n\nApple is expected to announce the Vision Pro 2 at its annual Worldwide Developers Conference in June, with availability beginning in September. The company is reportedly planning a significant marketing campaign to educate consumers about spatial computing use cases, from immersive entertainment to remote collaboration and creative workflows.\n\nEarly developer feedback has been overwhelmingly positive, with many praising the improved development tools and expanded API capabilities. The new visionOS 2.0 will include better hand tracking, spatial audio enhancements, and support for multi-user experiences.",
        imageUrl: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=400&h=300&fit=crop&q=60",
        category: 'Tech',
        source: "TechCrunch",
        timestamp: "2h ago",
        readTime: "10 min read",
        biasScore: 0,
        breaking: false,
        author: "Emma Rodriguez"
    },
    {
        id: '4',
        title: "Global Climate Accord Signed by 150 Nations",
        shortDescription: "Historic agreement commits countries to accelerated carbon reduction targets.",
        summary: "In a landmark moment for environmental policy and international cooperation, 150 nations have signed a comprehensive climate accord committing to aggressive carbon reduction targets by 2035, marking the most ambitious global climate agreement since the Paris Accord.\n\nThe agreement, negotiated over six months of intensive diplomatic efforts in Geneva, includes binding commitments for developed nations to provide $500 billion annually in climate financing to developing countries. This represents a threefold increase from current levels and addresses a longstanding demand from nations most vulnerable to climate change.\n\n'This accord represents a new era of climate action,' declared UN Secretary-General António Guterres during the signing ceremony. 'For the first time, we have achieved consensus on both emission reduction targets and the financial mechanisms to support the transition to a sustainable future.'\n\nThe agreement sets specific targets for different country groups. Developed nations must reduce emissions by 60% below 2020 levels by 2035, while developing nations commit to peak emissions by 2030 and achieve net-zero by 2050. The accord also includes sector-specific targets for energy, transportation, agriculture, and industry.\n\nEnvironmental groups have cautiously welcomed the deal while noting that implementation will be crucial. Greenpeace International called it 'a significant step forward' but emphasized the need for immediate action. The World Wildlife Fund praised the inclusion of nature-based solutions and biodiversity protection measures.\n\nThe accord establishes new mechanisms for monitoring and enforcing compliance, addressing a key weakness of previous international climate agreements. An independent verification body will conduct annual reviews of each country's progress, with results made public. Countries failing to meet interim targets will face diplomatic pressure and potential trade implications.\n\nFinancing mechanisms include a new Green Climate Fund capitalized at $200 billion, technology transfer agreements, and innovative financing tools such as debt-for-climate swaps. Developed nations have also committed to ending fossil fuel subsidies by 2030.\n\n'The economic opportunities from this transition are enormous,' said Dr. Fatih Birol, Executive Director of the International Energy Agency. 'Clean energy investments will create millions of jobs while reducing energy costs and improving air quality.'\n\nBusiness leaders have largely supported the accord, with over 1,000 major corporations pledging to align their operations with the new targets. The renewable energy sector anticipates accelerated growth, with solar and wind capacity expected to triple by 2035.\n\nHowever, some critics argue the targets don't go far enough. Climate activists point to recent scientific reports suggesting more aggressive action is needed to limit warming to 1.5°C. Several small island nations pushed for stronger commitments but ultimately supported the accord as a foundation for future progress.\n\nThe agreement will enter into force once ratified by 100 countries, a threshold expected to be reached within six months. Implementation begins immediately, with the first progress review scheduled for 2026.",
        imageUrl: "https://images.unsplash.com/photo-1569163139394-de4798aa62b6?w=400&h=300&fit=crop&q=60",
        category: 'Global',
        source: "World News Network",
        timestamp: "3h ago",
        readTime: "11 min read",
        biasScore: 1,
        breaking: false,
        author: "Dr. Aisha Patel"
    },
    {
        id: '5',
        title: "Bitcoin Surges Past $75,000 on ETF Approval News",
        shortDescription: "Cryptocurrency markets rally as SEC approves multiple spot Bitcoin ETFs.",
        summary: "Bitcoin has surged past $75,000 for the first time in history following the Securities and Exchange Commission's approval of multiple spot Bitcoin exchange-traded funds, in a watershed moment for cryptocurrency adoption and mainstream financial integration.\n\nThe landmark decision, announced Wednesday morning, approves 11 spot Bitcoin ETF applications from major financial institutions including BlackRock, Fidelity, Invesco, and VanEck. This represents a major shift in regulatory stance after years of rejections and is expected to bring significant institutional capital into the cryptocurrency market.\n\nTrading volumes have exploded across major exchanges, with over $50 billion in Bitcoin changing hands in the first 24 hours following the announcement. Coinbase, Binance, and Kraken all reported record traffic, with some platforms experiencing temporary slowdowns due to unprecedented demand.\n\n'This is the moment the crypto industry has been waiting for,' said Michael Saylor, Executive Chairman of MicroStrategy. 'Spot Bitcoin ETFs provide a regulated, accessible vehicle for institutional and retail investors to gain Bitcoin exposure without the complexities of self-custody.'\n\nAnalysts predict further price appreciation as traditional investors gain easier access to Bitcoin exposure. JPMorgan estimates that spot ETFs could attract $100-200 billion in new capital over the next two years, potentially driving Bitcoin's price to $100,000 or higher.\n\nThe approval comes after years of applications and rejections, marking a turning point in crypto's mainstream acceptance. SEC Chair Gary Gensler, previously skeptical of cryptocurrency products, cited improved market surveillance and investor protection measures as key factors in the decision.\n\n'The crypto market has matured significantly,' Gensler stated. 'Enhanced custody solutions, better price discovery mechanisms, and robust compliance frameworks have addressed many of our previous concerns.'\n\nThe approved ETFs will begin trading next week, with expense ratios ranging from 0.20% to 0.50%. BlackRock's iShares Bitcoin Trust (IBIT) and Fidelity's Wise Origin Bitcoin Fund (FBTC) are expected to be among the largest, given these firms' distribution capabilities and brand recognition.\n\nInstitutional interest has been building for months in anticipation of approval. Hedge funds, pension funds, and family offices have been preparing allocation strategies, with many planning to dedicate 1-5% of portfolios to Bitcoin exposure through these ETFs.\n\nThe broader cryptocurrency market has rallied in sympathy, with Ethereum gaining 15% and other major cryptocurrencies posting double-digit gains. Market participants are now speculating about potential Ethereum ETF approvals, which could follow within 6-12 months.\n\nHowever, some crypto purists express concern that ETF-driven adoption could centralize Bitcoin ownership and reduce the emphasis on self-custody and decentralization. 'Not your keys, not your coins,' remains a mantra among Bitcoin maximalists who prefer direct ownership.\n\nThe approval also has implications for Bitcoin mining companies, whose stocks have surged 20-30% on the news. Increased demand for Bitcoin is expected to support mining economics and drive further investment in mining infrastructure and renewable energy solutions.\n\nGlobal regulators are watching closely, with several countries considering similar ETF approvals. The European Union and United Kingdom are reportedly reviewing applications, while Asian markets await regulatory clarity on cryptocurrency investment products.",
        imageUrl: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=400&h=300&fit=crop&q=60",
        category: 'Crypto',
        source: "CoinDesk",
        timestamp: "4h ago",
        readTime: "12 min read",
        biasScore: 2,
        breaking: false,
        author: "James Park"
    }
];

// Authentication Service
const AuthService = {
    signup: async (name, email, password) => {
        await new Promise(resolve => setTimeout(resolve, 800));
        const users = JSON.parse(localStorage.getItem('nexus_db_users') || '[]');
        
        if (users.find(u => u.email === email)) {
            throw new Error("User already exists with this email.");
        }
        
        const newUser = {
            id: Math.random().toString(36).substr(2, 9),
            name,
            email,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
            isPremium: false,
            plan: 'free'
        };
        
        users.push({ ...newUser, password });
        localStorage.setItem('nexus_db_users', JSON.stringify(users));
        localStorage.setItem('nexus_db_session', JSON.stringify(newUser));
        
        return newUser;
    },
    
    login: async (email, password) => {
        await new Promise(resolve => setTimeout(resolve, 800));
        const users = JSON.parse(localStorage.getItem('nexus_db_users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        
        if (!user) {
            throw new Error("Invalid email or password.");
        }
        
        const userSession = {
            id: user.id,
            name: user.name,
            email: user.email,
            avatar: user.avatar,
            isPremium: user.isPremium || false,
            plan: user.plan || 'free'
        };
        localStorage.setItem('nexus_db_session', JSON.stringify(userSession));
        
        return userSession;
    },
    
    logout: () => {
        localStorage.removeItem('nexus_db_session');
    },
    
    getCurrentUser: () => {
        const sessionStr = localStorage.getItem('nexus_db_session');
        return sessionStr ? JSON.parse(sessionStr) : null;
    },
    
    updateUser: async (user) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        const users = JSON.parse(localStorage.getItem('nexus_db_users') || '[]');
        const index = users.findIndex(u => u.id === user.id);
        
        if (index !== -1) {
            users[index] = { ...users[index], ...user };
            localStorage.setItem('nexus_db_users', JSON.stringify(users));
            localStorage.setItem('nexus_db_session', JSON.stringify(user));
            return user;
        }
        throw new Error("User not found");
    }
};

// Article Generator for Infinite Scroll
const ArticleGenerator = {
    titles: {
        Tech: [
            "AI Breakthrough: New Model Achieves Human-Level Reasoning",
            "Quantum Computing Startup Raises $500M Series B",
            "Major Security Vulnerability Discovered in Popular Framework",
            "Tech Giant Announces Revolutionary Battery Technology",
            "Open Source Project Reaches 1 Million Contributors"
        ],
        Hackathons: [
            "Global Hackathon Announces $1M Prize Pool for AI Solutions",
            "Major Tech Companies Sponsor 48-Hour Coding Marathon",
            "Student Team Wins International Blockchain Hackathon",
            "Virtual Reality Hackathon Attracts 10,000 Developers",
            "Climate Tech Hackathon Produces Breakthrough Solutions",
            "Healthcare Innovation Challenge Opens Registration"
        ],
        Business: [
            "Market Rally Continues as Tech Stocks Surge",
            "Major Merger Announced in Pharmaceutical Industry",
            "Startup Unicorn Files for IPO at $10B Valuation",
            "Economic Indicators Point to Sustained Growth",
            "Corporate Earnings Beat Expectations Across Sectors"
        ],
        Politics: [
            "New Legislation Passes with Bipartisan Support",
            "International Summit Addresses Trade Relations",
            "Policy Reform Debate Intensifies in Congress",
            "Election Results Show Shifting Political Landscape",
            "Diplomatic Breakthrough in Long-Standing Dispute"
        ],
        Crypto: [
            "Ethereum Upgrade Reduces Gas Fees by 80%",
            "Major Bank Launches Cryptocurrency Trading Platform",
            "DeFi Protocol Reaches $50B in Total Value Locked",
            "Regulatory Framework Proposed for Digital Assets",
            "NFT Market Shows Signs of Recovery"
        ],
        Science: [
            "Breakthrough in Cancer Treatment Shows Promise",
            "New Exoplanet Discovered in Habitable Zone",
            "Fusion Energy Experiment Exceeds Expectations",
            "Archaeological Discovery Rewrites Ancient History",
            "Climate Study Reveals Unexpected Findings"
        ],
        Health: [
            "New Study Links Diet to Longevity",
            "Medical Device Receives FDA Approval",
            "Mental Health Awareness Campaign Launches Globally",
            "Vaccine Development Shows Promising Results",
            "Healthcare Technology Improves Patient Outcomes"
        ],
        Sports: [
            "Championship Game Breaks Viewership Records",
            "Athlete Signs Record-Breaking Contract",
            "Underdog Team Advances to Finals",
            "Olympic Committee Announces New Events",
            "Sports Technology Revolutionizes Training"
        ],
        Entertainment: [
            "Blockbuster Film Dominates Box Office",
            "Streaming Service Announces Original Series",
            "Music Festival Lineup Revealed",
            "Award Show Celebrates Industry Achievements",
            "Celebrity Partnership Launches New Venture"
        ],
        Gaming: [
            "Highly Anticipated Game Launches to Critical Acclaim",
            "Esports Tournament Offers Record Prize Pool",
            "Gaming Console Sales Exceed Projections",
            "Indie Developer's Game Goes Viral",
            "Virtual Reality Platform Gains Mainstream Adoption"
        ],
        Global: [
            "International Aid Effort Responds to Crisis",
            "Trade Agreement Strengthens Economic Ties",
            "Cultural Exchange Program Expands Globally",
            "Humanitarian Mission Achieves Major Milestone",
            "Global Initiative Addresses Pressing Challenge"
        ]
    },
    
    sources: [
        "Global News Network", "Tech Insider", "Business Daily", "Science Today",
        "Digital Times", "Market Watch", "Innovation Hub", "World Report",
        "Future Now", "The Daily Brief", "Insight Magazine", "Prime News"
    ],
    
    authors: [
        "Dr. Sarah Jensen", "Michael Chen", "Emma Rodriguez", "Dr. Aisha Patel",
        "James Park", "Lisa Thompson", "David Kumar", "Rachel Martinez",
        "Dr. John Williams", "Sophie Anderson", "Marcus Johnson", "Dr. Emily Zhang"
    ],
    
    categoryImages: {
        Tech: ['technology', 'computer', 'coding', 'innovation', 'digital'],
        Hackathons: ['hackathon', 'coding', 'programming', 'developer', 'competition'],
        Business: ['business', 'finance', 'office', 'meeting', 'corporate'],
        Politics: ['government', 'capitol', 'politics', 'democracy', 'voting'],
        Crypto: ['cryptocurrency', 'bitcoin', 'blockchain', 'digital-currency', 'finance'],
        Science: ['science', 'laboratory', 'research', 'space', 'astronomy'],
        Health: ['health', 'medical', 'hospital', 'wellness', 'fitness'],
        Sports: ['sports', 'athlete', 'stadium', 'competition', 'game'],
        Entertainment: ['entertainment', 'music', 'concert', 'movie', 'performance'],
        Gaming: ['gaming', 'esports', 'video-games', 'controller', 'gamer'],
        Global: ['world', 'globe', 'international', 'travel', 'culture'],
        Lifestyle: ['lifestyle', 'fashion', 'design', 'home', 'living'],
        Travel: ['travel', 'destination', 'adventure', 'vacation', 'explore'],
        Automotive: ['car', 'automotive', 'vehicle', 'driving', 'transportation'],
        Fashion: ['fashion', 'style', 'clothing', 'runway', 'design']
    },
    
    getImageUrl: (id, category) => {
        const keywords = ArticleGenerator.categoryImages[category] || ArticleGenerator.categoryImages.Tech;
        const keyword = keywords[id % keywords.length];
        // Using Unsplash API with specific dimensions for faster loading
        return `https://images.unsplash.com/photo-${1500000000000 + id}?w=400&h=300&fit=crop&q=60&auto=format`;
    },
    
    getPlaceholderImage: (category) => {
        // Solid color placeholders based on category
        const colors = {
            Tech: '#3b82f6',
            Business: '#10b981',
            Politics: '#8b5cf6',
            Crypto: '#f59e0b',
            Science: '#06b6d4',
            Health: '#ec4899',
            Sports: '#ef4444',
            Entertainment: '#f97316',
            Gaming: '#a855f7',
            Global: '#6366f1'
        };
        const color = colors[category] || colors.Tech;
        return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='${encodeURIComponent(color)}' width='400' height='300'/%3E%3C/svg%3E`;
    },
    
    generateArticle: (id, category) => {
        const categoryTitles = ArticleGenerator.titles[category] || ArticleGenerator.titles.Tech;
        const title = categoryTitles[Math.floor(Math.random() * categoryTitles.length)];
        const source = ArticleGenerator.sources[Math.floor(Math.random() * ArticleGenerator.sources.length)];
        const author = ArticleGenerator.authors[Math.floor(Math.random() * ArticleGenerator.authors.length)];
        
        const timeUnits = ['m', 'h'];
        const timeUnit = timeUnits[Math.floor(Math.random() * timeUnits.length)];
        const timeValue = timeUnit === 'm' ? Math.floor(Math.random() * 59) + 1 : Math.floor(Math.random() * 12) + 1;
        const timestamp = `${timeValue}${timeUnit} ago`;
        
        const readTime = `${Math.floor(Math.random() * 6) + 7} min read`;
        
        const shortDescription = `Breaking developments in ${category.toLowerCase()} as experts weigh in on the implications and potential impact.`;
        
        // Generate detailed, comprehensive article content
        const summary = `${title}\n\nIn a significant development that has captured the attention of industry observers worldwide, new information has emerged that could reshape the ${category.toLowerCase()} landscape. This breaking story represents a culmination of months of speculation and behind-the-scenes developments that are now coming to light.\n\nAccording to multiple sources familiar with the matter, the situation has evolved rapidly over the past 48 hours. Key stakeholders have been working around the clock to address the implications and chart a path forward. Industry experts are closely monitoring this development as it could have far-reaching consequences for the sector and beyond.\n\nLeading analysts suggest that this represents a major shift in the landscape, with potential ripple effects across related industries and markets. The timing of these developments is particularly significant, coming at a moment when the industry is already navigating several other major challenges and opportunities.\n\n"This is a watershed moment," said ${author}, a leading expert in the field. "The implications extend far beyond what we're seeing on the surface. This will likely influence decision-making and strategy across the entire ecosystem for years to come."\n\nStakeholders are being advised to stay informed as the situation continues to evolve. Multiple organizations have already begun adjusting their strategies in response to these developments, with more expected to follow suit in the coming days and weeks.\n\nEarly reactions from the community have been mixed, with some expressing optimism about the potential opportunities while others urge caution and careful consideration of the risks. Several prominent voices have called for a measured approach that balances innovation with responsibility.\n\nThe broader context of these developments includes ongoing debates about regulation, sustainability, and the future direction of the industry. Policymakers are reportedly monitoring the situation closely and considering whether any regulatory response may be necessary.\n\nFurther updates are expected as more information becomes available and experts complete their analysis of the situation. Industry conferences and forums in the coming months are likely to feature extensive discussion of these developments and their implications.\n\nFor now, all eyes remain on how this situation unfolds and what it means for the future of ${category.toLowerCase()} and related sectors. The coming weeks will be crucial in determining the long-term impact and trajectory of these significant developments.`;
        
        return {
            id: id.toString(),
            title,
            shortDescription,
            summary,
            imageUrl: ArticleGenerator.getImageUrl(id, category),
            category,
            source,
            timestamp,
            readTime,
            biasScore: Math.floor(Math.random() * 3),
            breaking: Math.random() > 0.8,
            author
        };
    },
    
    generateBatch: (startId, count, categories) => {
        const articles = [];
        for (let i = 0; i < count; i++) {
            const category = categories[Math.floor(Math.random() * categories.length)];
            articles.push(ArticleGenerator.generateArticle(startId + i, category));
        }
        return articles;
    },
    
    // Generate specific hackathon articles
    generateHackathonArticles: (startId, count) => {
        const articles = [];
        for (let i = 0; i < count; i++) {
            articles.push(ArticleGenerator.generateArticle(startId + i, 'Hackathons'));
        }
        return articles;
    }
};

// News API Service - Fetches real RSS feeds from backend
const NewsAPI = {
    baseURL: 'http://localhost:3001/api',
    cache: new Map(),
    cacheTimeout: 5 * 60 * 1000, // 5 minutes
    
    checkConnection: async () => {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 3000);
            
            const response = await fetch(`${NewsAPI.baseURL}/health`, { 
                method: 'GET',
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);
            AppState.apiConnected = response.ok;
            return response.ok;
        } catch (error) {
            console.warn('API server not reachable:', error.message);
            AppState.apiConnected = false;
            return false;
        }
    },
    
    getCacheKey: (page, category) => `${category || 'all'}-${page}`,
    
    fetchNews: async (page = 1, category = null) => {
        // Check cache first
        const cacheKey = NewsAPI.getCacheKey(page, category);
        const cached = NewsAPI.cache.get(cacheKey);
        
        if (cached && Date.now() - cached.timestamp < NewsAPI.cacheTimeout) {
            console.log('Using cached data for', cacheKey);
            AppState.apiConnected = true;
            return cached.data;
        }
        
        try {
            const url = new URL(`${NewsAPI.baseURL}/news`);
            url.searchParams.append('page', page);
            url.searchParams.append('limit', 20);
            if (category && category !== 'For You' && category !== 'Saved') {
                url.searchParams.append('category', category);
            }
            
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 15000);
            
            const response = await fetch(url, {
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            const articles = data.articles || [];
            
            // Cache the result
            NewsAPI.cache.set(cacheKey, {
                data: articles,
                timestamp: Date.now()
            });
            
            AppState.apiConnected = true;
            AppState.lastFetchTime = new Date();
            return articles;
        } catch (error) {
            console.error('Error fetching news:', error);
            AppState.apiConnected = false;
            
            // Try to use stale cache if available
            if (cached) {
                console.log('Using stale cache for', cacheKey);
                return cached.data;
            }
            
            // Show user-friendly error only once
            if (page === 1 && !AppState.offlineNotified) {
                showToast('⚠️ Using offline mode - Check backend server');
                AppState.offlineNotified = true;
            }
            
            // Fallback to generated articles if API fails
            const startId = 1000 + (page * 10);
            return ArticleGenerator.generateBatch(startId, 10, CATEGORIES);
        }
    }
};

// Gemini AI Service (Mock implementation - replace with actual API calls)
const GeminiService = {
    summarizeArticle: async (article) => {
        await new Promise(resolve => setTimeout(resolve, 600));
        
        // Combine title and summary for better context
        const fullText = `${article.title}. ${article.summary || article.shortDescription}`;
        
        // Extract key sentences
        const sentences = fullText
            .split(/[.!?]+/)
            .map(s => s.trim())
            .filter(s => s.length > 30 && s.length < 200) // Filter reasonable length
            .filter(s => !s.match(/^(http|www|click|read more)/i)); // Remove links/CTAs
        
        // Get 3-4 most important sentences
        const summary = sentences.slice(0, 4).map((s) => {
            const cleaned = s.trim();
            if (!cleaned) return '';
            
            // Ensure proper capitalization
            const formatted = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
            
            // Add period if missing
            const withPeriod = formatted.endsWith('.') ? formatted : formatted + '.';
            
            return `• ${withPeriod}`;
        }).filter(s => s).join('\n\n');
        
        return summary || `• ${article.title}\n\n• ${article.shortDescription}\n\n• Read the full article for complete details.`;
    },
    
    factCheckArticle: async (headline, summary) => {
        await new Promise(resolve => setTimeout(resolve, 1500));
        const biasOptions = ['Left', 'Center', 'Right'];
        const biasLean = biasOptions[Math.floor(Math.random() * biasOptions.length)];
        const biasPercent = Math.floor(Math.random() * 40) + 10;
        
        return {
            verified: Math.random() > 0.2,
            label: Math.random() > 0.2 ? 'Credible' : 'Unverified',
            biasPercent,
            biasLean,
            explanation: 'Analysis based on source credibility, cross-referencing with multiple outlets, and fact-checking databases.'
        };
    },
    
    searchNews: async (query) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        
        const searchTerm = query.toLowerCase().trim();
        if (!searchTerm) return [];
        
        // Search through current feed with enhanced relevance scoring
        const results = AppState.feed.map(article => {
            let score = 0;
            const title = article.title.toLowerCase();
            const description = article.shortDescription.toLowerCase();
            const category = article.category.toLowerCase();
            const source = article.source.toLowerCase();
            const summary = article.summary.toLowerCase();
            const author = (article.author || '').toLowerCase();
            
            // Split search term into words for better matching
            const searchWords = searchTerm.split(' ').filter(w => w.length > 2);
            
            // Title matches are most important
            if (title.includes(searchTerm)) score += 20;
            if (title.startsWith(searchTerm)) score += 10;
            searchWords.forEach(word => {
                if (title.includes(word)) score += 8;
            });
            
            // Description matches
            if (description.includes(searchTerm)) score += 10;
            searchWords.forEach(word => {
                if (description.includes(word)) score += 5;
            });
            
            // Category and source matches
            if (category.includes(searchTerm)) score += 6;
            if (source.includes(searchTerm)) score += 4;
            if (author.includes(searchTerm)) score += 4;
            
            // Summary matches
            if (summary.includes(searchTerm)) score += 3;
            searchWords.forEach(word => {
                if (summary.includes(word)) score += 1;
            });
            
            // Word boundary matches (whole word) - bonus points
            const wordBoundary = new RegExp(`\\b${searchTerm}\\b`, 'i');
            if (wordBoundary.test(title)) score += 15;
            if (wordBoundary.test(description)) score += 8;
            
            // Exact phrase match - highest bonus
            if (title === searchTerm || description === searchTerm) score += 50;
            
            return { article, score };
        })
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .map(item => item.article);
        
        return results;
    },
    
    // Live search for instant results
    liveSearch: (query) => {
        const searchTerm = query.toLowerCase().trim();
        if (!searchTerm || searchTerm.length < 2) return [];
        
        // Quick search without delay for live results
        const results = AppState.feed.map(article => {
            let score = 0;
            const title = article.title.toLowerCase();
            const category = article.category.toLowerCase();
            
            if (title.includes(searchTerm)) score += 10;
            if (category.includes(searchTerm)) score += 5;
            
            return { article, score };
        })
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 5) // Show top 5 results for live search
        .map(item => item.article);
        
        return results;
    }
};

// AI Chatbot Service - Enhanced News Agent
const AIChatbotService = {
    // Knowledge base for enhanced responses
    knowledgeBase: {
        categories: {
            'Tech': {
                context: 'technology industry, innovation, digital transformation, AI, software, hardware',
                trends: 'artificial intelligence, machine learning, cloud computing, cybersecurity, blockchain',
                keyPlayers: 'major tech companies, startups, venture capital, research institutions'
            },
            'Business': {
                context: 'economic markets, corporate strategy, financial performance, mergers and acquisitions',
                trends: 'market volatility, interest rates, inflation, supply chain, global trade',
                keyPlayers: 'Fortune 500 companies, central banks, regulatory bodies, investors'
            },
            'Science': {
                context: 'scientific research, discoveries, space exploration, environmental studies',
                trends: 'climate change, renewable energy, space missions, medical breakthroughs',
                keyPlayers: 'research institutions, NASA, universities, scientific journals'
            },
            'Politics': {
                context: 'government policy, elections, international relations, legislation',
                trends: 'political movements, policy reforms, diplomatic relations, governance',
                keyPlayers: 'government officials, political parties, international organizations'
            },
            'Crypto': {
                context: 'cryptocurrency markets, blockchain technology, digital assets, DeFi',
                trends: 'Bitcoin, Ethereum, NFTs, regulation, institutional adoption',
                keyPlayers: 'exchanges, regulators, blockchain projects, investors'
            },
            'Health': {
                context: 'medical research, healthcare systems, public health, wellness',
                trends: 'medical innovations, disease prevention, healthcare policy, mental health',
                keyPlayers: 'hospitals, pharmaceutical companies, health organizations, researchers'
            }
        },
        
        getEnhancedContext(category) {
            return this.categories[category] || {
                context: 'current events and developments',
                trends: 'emerging patterns and changes',
                keyPlayers: 'relevant stakeholders and organizations'
            };
        }
    },
    
    async askAboutArticle(question, article) {
        // Always try Gemini AI first for the most accurate and comprehensive answers
        if (API_KEY) {
            try {
                const geminiResponse = await this.askGemini(question, article);
                if (geminiResponse) {
                    return geminiResponse;
                }
            } catch (error) {
                console.error('Gemini API error:', error);
                return `I apologize, but I'm having trouble connecting to my AI service right now. Please try asking your question again in a moment. Error: ${error.message}`;
            }
        }
        
        // Fallback if no API key
        return "I need an API key to provide intelligent answers. Please configure the Gemini API key to enable AI-powered responses.";
    },
    
    async askGemini(question, article) {
        if (!API_KEY) return null;
        
        const currentDate = new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        
        const prompt = `You are an expert AI news assistant with comprehensive real-world knowledge. You can answer ANY question the user asks, whether it's directly about the article or completely unrelated.

CURRENT DATE: ${currentDate}

ARTICLE CONTEXT (for reference):
Title: "${article.title}"
Category: ${article.category}
Source: ${article.source}
Author: ${article.author}
Published: ${article.timestamp}
Description: ${article.shortDescription}
Full Summary: ${article.summary}

USER QUESTION: "${question}"

INSTRUCTIONS:
1. Answer the user's question accurately using your full knowledge base
2. If the question is about the article, provide detailed insights with context
3. If the question is about dates/times/events, use your knowledge to provide accurate information
4. If the question is about locations, people, organizations, or facts, answer with real information
5. If the question is completely unrelated to the article (like "What is the capital of France?"), answer it correctly anyway
6. If asked about current events not in the article, use your knowledge to provide accurate, up-to-date information
7. If you're unsure about something, be honest but still provide the best possible answer
8. Keep responses clear, informative, and conversational (2-4 paragraphs)
9. Always maintain accuracy - don't make up information
10. If the question requires very recent information you might not have, acknowledge this but provide the most current information you do have

IMPORTANT: Answer ALL questions to the best of your ability, whether they relate to the article or not. You are a helpful AI assistant, not just an article analyzer.

Your answer:`;

        try {
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: prompt
                        }]
                    }],
                    generationConfig: {
                        temperature: 0.8,
                        topK: 40,
                        topP: 0.95,
                        maxOutputTokens: 800,
                        stopSequences: []
                    },
                    safetySettings: [
                        {
                            category: "HARM_CATEGORY_HARASSMENT",
                            threshold: "BLOCK_MEDIUM_AND_ABOVE"
                        },
                        {
                            category: "HARM_CATEGORY_HATE_SPEECH",
                            threshold: "BLOCK_MEDIUM_AND_ABOVE"
                        },
                        {
                            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
                            threshold: "BLOCK_MEDIUM_AND_ABOVE"
                        },
                        {
                            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
                            threshold: "BLOCK_MEDIUM_AND_ABOVE"
                        }
                    ]
                })
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(`Gemini API error: ${response.status} - ${JSON.stringify(errorData)}`);
            }

            const data = await response.json();
            
            if (data.candidates && data.candidates[0] && data.candidates[0].content) {
                const text = data.candidates[0].content.parts[0].text;
                return text.trim();
            }
            
            if (data.error) {
                throw new Error(data.error.message || 'Unknown API error');
            }
            
            return null;
        } catch (error) {
            console.error('Gemini API call failed:', error);
            throw error;
        }
    },
    
    estimateEventDate(article) {
        const timestamp = article.timestamp;
        if (timestamp.includes('m ago')) {
            return 'very recent events, likely within the past hour';
        } else if (timestamp.includes('h ago')) {
            return 'recent events from earlier today';
        } else if (timestamp.includes('d ago')) {
            return 'events from the past few days';
        }
        return 'recent developments';
    },
    
    getSuggestedQuestions(article) {
        const categoryQuestions = {
            'Tech': [
                "When did this happen?",
                "What is this article about?",
                "What are the technical implications?",
                "How will this affect consumers?",
                "What companies are involved?"
            ],
            'Business': [
                "What is this article about?",
                "What are the market implications?",
                "How will this affect the economy?",
                "Who are the key players?",
                "What happens next?"
            ],
            'Science': [
                "What is this discovery about?",
                "When did this happen?",
                "What are the scientific implications?",
                "How does this work?",
                "What's the significance?"
            ],
            'Politics': [
                "What is this article about?",
                "What are the political implications?",
                "Who are the key figures?",
                "How will this affect policy?",
                "What happens next?"
            ],
            'default': [
                "What is this article about?",
                "When did this happen?",
                "Why is this important?",
                "What are the implications?",
                "Who are the key people involved?"
            ]
        };
        
        return categoryQuestions[article.category] || categoryQuestions['default'];
    }
};

// Translation Service
const TranslationService = {
    languages: {
        'en': 'English',
        'es': 'Spanish',
        'fr': 'French',
        'de': 'German',
        'it': 'Italian',
        'pt': 'Portuguese',
        'ru': 'Russian',
        'zh': 'Chinese',
        'ja': 'Japanese',
        'ko': 'Korean',
        'ar': 'Arabic',
        'hi': 'Hindi',
        'ta': 'Tamil'
    },
    
    // UI text translations
    uiTranslations: {
        'en': {
            'For You': 'For You',
            'Saved': 'Saved',
            'Breaking': 'Breaking',
            'Read More': 'Read More',
            'min read': 'min read',
            'ago': 'ago',
            'Current Weather': 'Current Weather',
            'High': 'High',
            'Low': 'Low',
            'Wind': 'Wind',
            'Humidity': 'Humidity',
            'Feels Like': 'Feels Like',
            '5-Day Forecast': '5-Day Forecast',
            'Search': 'Search',
            'Profile': 'Profile',
            'Settings': 'Settings',
            'Language Settings': 'Language Settings',
            'Feed Preferences': 'Feed Preferences',
            'Activity Insights': 'Activity Insights',
            'Log Out': 'Log Out'
        },
        'es': {
            'For You': 'Para Ti',
            'Saved': 'Guardado',
            'Breaking': 'Última Hora',
            'Read More': 'Leer Más',
            'min read': 'min de lectura',
            'ago': 'hace',
            'Current Weather': 'Clima Actual',
            'High': 'Máxima',
            'Low': 'Mínima',
            'Wind': 'Viento',
            'Humidity': 'Humedad',
            'Feels Like': 'Sensación',
            '5-Day Forecast': 'Pronóstico 5 Días',
            'Search': 'Buscar',
            'Profile': 'Perfil',
            'Settings': 'Ajustes',
            'Language Settings': 'Configuración de Idioma',
            'Feed Preferences': 'Preferencias de Feed',
            'Activity Insights': 'Estadísticas',
            'Log Out': 'Cerrar Sesión'
        },
        'ta': {
            'For You': 'உங்களுக்காக',
            'Saved': 'சேமிக்கப்பட்டது',
            'Breaking': 'முக்கிய செய்தி',
            'Read More': 'மேலும் படிக்க',
            'min read': 'நிமிட வாசிப்பு',
            'ago': 'முன்பு',
            'Current Weather': 'தற்போதைய வானிலை',
            'High': 'அதிகபட்சம்',
            'Low': 'குறைந்தபட்சம்',
            'Wind': 'காற்று',
            'Humidity': 'ஈரப்பதம்',
            'Feels Like': 'உணர்வு',
            '5-Day Forecast': '5 நாள் முன்னறிவிப்பு',
            'Search': 'தேடு',
            'Profile': 'சுயவிவரம்',
            'Settings': 'அமைப்புகள்',
            'Language Settings': 'மொழி அமைப்புகள்',
            'Feed Preferences': 'ஊட்ட விருப்பத்தேர்வுகள்',
            'Activity Insights': 'செயல்பாடு நுண்ணறிவு',
            'Log Out': 'வெளியேறு'
        }
    },
    
    translateUI: (text, targetLang) => {
        if (targetLang === 'en' || !text) return text;
        const translations = TranslationService.uiTranslations[targetLang];
        return translations && translations[text] ? translations[text] : text;
    },
    
    translateText: async (text, targetLang) => {
        if (targetLang === 'en' || !text) return text;
        
        const cacheKey = `${text.substring(0, 50)}-${targetLang}`;
        if (AppState.translationCache.has(cacheKey)) {
            return AppState.translationCache.get(cacheKey);
        }
        
        try {
            // Using a simple translation API simulation
            // In production, you would use Google Translate API, DeepL, or similar
            await new Promise(resolve => setTimeout(resolve, 300));
            
            // For demo purposes, we'll add language prefix
            const languageName = TranslationService.languages[targetLang];
            const translated = `[${languageName}] ${text}`;
            
            AppState.translationCache.set(cacheKey, translated);
            return translated;
        } catch (error) {
            console.error('Translation error:', error);
            return text;
        }
    },
    
    translateArticle: async (article, targetLang) => {
        if (targetLang === 'en') return article;
        
        const cacheKey = `article-${article.id}-${targetLang}`;
        if (AppState.translationCache.has(cacheKey)) {
            return AppState.translationCache.get(cacheKey);
        }
        
        try {
            const translatedArticle = {
                ...article,
                title: await TranslationService.translateText(article.title, targetLang),
                shortDescription: await TranslationService.translateText(article.shortDescription, targetLang),
                summary: await TranslationService.translateText(article.summary, targetLang)
            };
            
            AppState.translationCache.set(cacheKey, translatedArticle);
            return translatedArticle;
        } catch (error) {
            console.error('Article translation error:', error);
            return article;
        }
    },
    
    translateFeed: async (articles, targetLang) => {
        if (targetLang === 'en') return articles;
        
        AppState.isTranslating = true;
        const translated = [];
        
        for (const article of articles) {
            translated.push(await TranslationService.translateArticle(article, targetLang));
        }
        
        AppState.isTranslating = false;
        return translated;
    }
};

// Activity Tracking Functions
function trackArticleView(article) {
    if (!article) return;
    
    // Track article view
    AppState.userActivity.articlesViewed.add(article.id);
    
    // Track category views
    const category = article.category;
    if (!AppState.userActivity.categoryViews[category]) {
        AppState.userActivity.categoryViews[category] = 0;
    }
    AppState.userActivity.categoryViews[category]++;
    
    // Track article details
    AppState.userActivity.viewedArticleDetails.push({
        id: article.id,
        category: article.category,
        timestamp: Date.now(),
        readTime: parseInt(article.readTime) || 3
    });
    
    // Estimate reading time (assume 3 min per article)
    const estimatedReadTime = parseInt(article.readTime) || 3;
    AppState.userActivity.totalReadingTime += estimatedReadTime;
    
    // Save to localStorage
    saveUserActivity();
}

function trackDailyScreenTime() {
    const today = new Date().toDateString();
    const currentTime = Date.now();
    const lastActiveTime = AppState.userActivity.lastActiveTime;
    
    // Calculate time spent (in minutes)
    const timeSpent = Math.floor((currentTime - lastActiveTime) / 60000);
    
    if (!AppState.userActivity.dailyScreenTime[today]) {
        AppState.userActivity.dailyScreenTime[today] = 0;
    }
    
    AppState.userActivity.dailyScreenTime[today] += timeSpent;
    AppState.userActivity.lastActiveTime = currentTime;
    
    saveUserActivity();
}

function saveUserActivity() {
    if (!AppState.currentUser) return;
    
    const activityData = {
        totalReadingTime: AppState.userActivity.totalReadingTime,
        articlesViewed: Array.from(AppState.userActivity.articlesViewed),
        categoryViews: AppState.userActivity.categoryViews,
        dailyScreenTime: AppState.userActivity.dailyScreenTime,
        viewedArticleDetails: AppState.userActivity.viewedArticleDetails.slice(-100) // Keep last 100
    };
    
    localStorage.setItem(`nexus_activity_${AppState.currentUser.id}`, JSON.stringify(activityData));
}

function loadUserActivity() {
    if (!AppState.currentUser) return;
    
    const saved = localStorage.getItem(`nexus_activity_${AppState.currentUser.id}`);
    if (saved) {
        const data = JSON.parse(saved);
        AppState.userActivity.totalReadingTime = data.totalReadingTime || 0;
        AppState.userActivity.articlesViewed = new Set(data.articlesViewed || []);
        AppState.userActivity.categoryViews = data.categoryViews || {};
        AppState.userActivity.dailyScreenTime = data.dailyScreenTime || {};
        AppState.userActivity.viewedArticleDetails = data.viewedArticleDetails || [];
    }
}

function getTodayScreenTime() {
    const today = new Date().toDateString();
    return AppState.userActivity.dailyScreenTime[today] || 0;
}

function getTopCategories(limit = 3) {
    const categories = Object.entries(AppState.userActivity.categoryViews)
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit)
        .map(([category, count]) => ({ category, count }));
    return categories;
}

function getSuggestedCategories() {
    // Get categories user hasn't selected but might be interested in
    const topViewed = getTopCategories(10).map(c => c.category);
    const currentInterests = AppState.interests;
    
    // Find categories user views but hasn't added to interests
    const suggestions = topViewed.filter(cat => !currentInterests.includes(cat));
    
    // If user has few interests, suggest popular categories
    if (suggestions.length < 3) {
        const popular = ['Tech', 'Business', 'Science', 'Global', 'Health'];
        popular.forEach(cat => {
            if (!currentInterests.includes(cat) && !suggestions.includes(cat)) {
                suggestions.push(cat);
            }
        });
    }
    
    return suggestions.slice(0, 5);
}

function personalizeFeeds(articles) {
    if (!articles || articles.length === 0) return articles;
    
    // Get user's top categories from viewing history
    const topCategories = getTopCategories(5).map(c => c.category);
    const likedArticles = Array.from(AppState.likedArticles);
    const savedArticles = Array.from(AppState.savedArticles);
    const dislikedArticles = Array.from(AppState.dislikedArticles);
    
    // Score each article based on user activity and preferences
    const scoredArticles = articles.map(article => {
        let score = 0;
        
        // HIGHEST PRIORITY: User's selected interests (from onboarding/profile)
        if (AppState.interests.includes(article.category)) {
            score += 50; // Major boost for selected interests
        }
        
        // HIGH PRIORITY: Top viewed categories (learned behavior)
        const categoryIndex = topCategories.indexOf(article.category);
        if (categoryIndex !== -1) {
            score += (5 - categoryIndex) * 15; // Higher score for frequently viewed categories
        }
        
        // HIGH PRIORITY: Followed sources
        if (AppState.followedSources.has(article.source)) {
            score += 30; // Strong boost for followed sources
        }
        
        // MEDIUM PRIORITY: Breaking news (but not overwhelming)
        if (article.breaking) {
            score += 25;
        }
        
        // MEDIUM PRIORITY: Liked articles from same source or category
        if (likedArticles.length > 0) {
            const likedFromSameSource = AppState.feed.filter(a => 
                likedArticles.includes(a.id) && a.source === article.source
            ).length;
            const likedFromSameCategory = AppState.feed.filter(a => 
                likedArticles.includes(a.id) && a.category === article.category
            ).length;
            
            score += likedFromSameSource * 10;
            score += likedFromSameCategory * 8;
        }
        
        // MEDIUM PRIORITY: Saved articles indicate strong interest
        if (savedArticles.length > 0) {
            const savedFromSameCategory = AppState.feed.filter(a => 
                savedArticles.includes(a.id) && a.category === article.category
            ).length;
            score += savedFromSameCategory * 12;
        }
        
        // LOW PRIORITY: Recency (fresh content matters but not as much as relevance)
        const timeAgo = parseTimeAgo(article.timestamp);
        if (timeAgo < 60) score += 15; // Less than 1 hour
        else if (timeAgo < 180) score += 10; // Less than 3 hours
        else if (timeAgo < 360) score += 5; // Less than 6 hours
        
        // PENALTIES: Reduce score for unwanted content
        
        // Strong penalty for already viewed articles
        if (AppState.userActivity.articlesViewed.has(article.id)) {
            score -= 100;
        }
        
        // Penalty for disliked articles or similar content
        if (dislikedArticles.includes(article.id)) {
            score -= 200; // Very strong penalty
        }
        
        // Penalty for categories user never engages with
        const categoryViews = AppState.userActivity.categoryViews[article.category] || 0;
        if (categoryViews === 0 && AppState.userActivity.articlesViewed.size > 20) {
            score -= 20; // User has viewed many articles but never this category
        }
        
        // Diversity bonus: Slightly boost articles from categories not recently shown
        const recentCategories = Array.from(AppState.userActivity.viewedArticleDetails)
            .slice(-10)
            .map(a => a.category);
        if (!recentCategories.includes(article.category) && score > 0) {
            score += 5; // Small diversity boost
        }
        
        return { article, score };
    });
    
    // Sort by score (highest first)
    const sortedArticles = scoredArticles
        .sort((a, b) => b.score - a.score)
        .map(item => item.article);
    
    // Ensure some diversity: Don't show more than 3 articles from same category in a row
    const diversified = [];
    const categoryCount = {};
    
    for (const article of sortedArticles) {
        const recentSameCategory = diversified
            .slice(-3)
            .filter(a => a.category === article.category).length;
        
        if (recentSameCategory < 2) {
            diversified.push(article);
        } else {
            // Push to later in feed
            diversified.splice(diversified.length - 5, 0, article);
        }
    }
    
    return diversified;
}

// Utility Functions
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <i data-lucide="check" style="width: 16px; height: 16px; color: var(--nexus-green);"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(toast);
    lucide.createIcons();
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function showShareModal(article) {
    // Remove existing modal if any
    const existingModal = document.getElementById('share-modal');
    if (existingModal) existingModal.remove();
    
    const shareUrl = article.link || window.location.href;
    const shareText = `${article.title}\n\n${article.shortDescription}\n\nRead more: ${shareUrl}`;
    
    const modal = document.createElement('div');
    modal.id = 'share-modal';
    modal.innerHTML = `
        <div style="position: fixed; inset: 0; background: rgba(0,0,0,0.7); backdrop-filter: blur(8px); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 1rem; animation: fadeIn 0.2s;" onclick="this.remove()">
            <div style="background: ${AppState.darkMode ? 'var(--nexus-surface)' : 'white'}; border-radius: 1.5rem; padding: 1.5rem; max-width: 28rem; width: 100%; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5);" onclick="event.stopPropagation()">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem;">
                    <h3 style="font-size: 1.25rem; font-weight: 700; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">Share Article</h3>
                    <button onclick="document.getElementById('share-modal').remove()" style="padding: 0.5rem; background: none; border: none; cursor: pointer; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; border-radius: 50%;">
                        <i data-lucide="x" style="width: 20px; height: 20px;"></i>
                    </button>
                </div>
                
                <div style="margin-bottom: 1.5rem; padding: 1rem; background: ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; border-radius: 0.75rem;">
                    <p style="font-size: 0.875rem; font-weight: 600; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; margin-bottom: 0.5rem;">${article.title}</p>
                    <p style="font-size: 0.75rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">${article.source} • ${article.timestamp}</p>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.75rem; margin-bottom: 1rem;">
                    <button class="share-option" data-method="copy" style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem; background: ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}; border-radius: 0.75rem; cursor: pointer; transition: all 0.3s;">
                        <div style="width: 40px; height: 40px; background: var(--nexus-blue); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                            <i data-lucide="copy" style="width: 20px; height: 20px; color: white;"></i>
                        </div>
                        <span style="font-size: 0.75rem; font-weight: 600; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">Copy Link</span>
                    </button>
                    
                    <button class="share-option" data-method="twitter" style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem; background: ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}; border-radius: 0.75rem; cursor: pointer; transition: all 0.3s;">
                        <div style="width: 40px; height: 40px; background: #1DA1F2; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                            <i data-lucide="twitter" style="width: 20px; height: 20px; color: white;"></i>
                        </div>
                        <span style="font-size: 0.75rem; font-weight: 600; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">Twitter</span>
                    </button>
                    
                    <button class="share-option" data-method="facebook" style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem; background: ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}; border-radius: 0.75rem; cursor: pointer; transition: all 0.3s;">
                        <div style="width: 40px; height: 40px; background: #1877F2; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                            <i data-lucide="facebook" style="width: 20px; height: 20px; color: white;"></i>
                        </div>
                        <span style="font-size: 0.75rem; font-weight: 600; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">Facebook</span>
                    </button>
                    
                    <button class="share-option" data-method="whatsapp" style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem; background: ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}; border-radius: 0.75rem; cursor: pointer; transition: all 0.3s;">
                        <div style="width: 40px; height: 40px; background: #25D366; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                            <i data-lucide="message-circle" style="width: 20px; height: 20px; color: white;"></i>
                        </div>
                        <span style="font-size: 0.75rem; font-weight: 600; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">WhatsApp</span>
                    </button>
                    
                    <button class="share-option" data-method="linkedin" style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem; background: ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}; border-radius: 0.75rem; cursor: pointer; transition: all 0.3s;">
                        <div style="width: 40px; height: 40px; background: #0A66C2; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                            <i data-lucide="linkedin" style="width: 20px; height: 20px; color: white;"></i>
                        </div>
                        <span style="font-size: 0.75rem; font-weight: 600; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">LinkedIn</span>
                    </button>
                    
                    <button class="share-option" data-method="email" style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem; background: ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}; border-radius: 0.75rem; cursor: pointer; transition: all 0.3s;">
                        <div style="width: 40px; height: 40px; background: var(--nexus-orange); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                            <i data-lucide="mail" style="width: 20px; height: 20px; color: white;"></i>
                        </div>
                        <span style="font-size: 0.75rem; font-weight: 600; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">Email</span>
                    </button>
                </div>
                
                ${navigator.share ? `
                    <button class="share-option" data-method="native" style="width: 100%; display: flex; align-items: center; justify-content: center; gap: 0.5rem; padding: 1rem; background: linear-gradient(135deg, var(--nexus-green), var(--nexus-blue)); border: none; border-radius: 0.75rem; cursor: pointer; color: white; font-weight: 700;">
                        <i data-lucide="share-2" style="width: 20px; height: 20px;"></i>
                        <span>More Options</span>
                    </button>
                ` : ''}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    lucide.createIcons();
    
    // Add share option handlers
    modal.querySelectorAll('.share-option').forEach(btn => {
        btn.addEventListener('click', async () => {
            const method = btn.dataset.method;
            
            switch(method) {
                case 'copy':
                    try {
                        await navigator.clipboard.writeText(shareUrl);
                        showToast('✓ Link copied to clipboard!');
                        modal.remove();
                    } catch (err) {
                        showToast('❌ Failed to copy link');
                    }
                    break;
                    
                case 'twitter':
                    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(shareUrl)}`, '_blank');
                    modal.remove();
                    break;
                    
                case 'facebook':
                    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank');
                    modal.remove();
                    break;
                    
                case 'whatsapp':
                    window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank');
                    modal.remove();
                    break;
                    
                case 'linkedin':
                    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank');
                    modal.remove();
                    break;
                    
                case 'email':
                    window.location.href = `mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(shareText)}`;
                    modal.remove();
                    break;
                    
                case 'native':
                    try {
                        await navigator.share({
                            title: article.title,
                            text: article.shortDescription,
                            url: shareUrl
                        });
                        modal.remove();
                    } catch (err) {
                        if (err.name !== 'AbortError') {
                            showToast('❌ Share failed');
                        }
                    }
                    break;
            }
        });
        
        // Hover effect
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'translateY(-2px)';
            btn.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translateY(0)';
            btn.style.boxShadow = 'none';
        });
    });
}

function toggleDarkMode() {
    AppState.darkMode = !AppState.darkMode;
    document.body.classList.toggle('dark', AppState.darkMode);
    localStorage.setItem('darkMode', AppState.darkMode);
}

function formatTimestamp(timestamp) {
    return timestamp;
}

// View Renderers
function renderLoginView() {
    return `
        <div class="min-h-screen flex items-center justify-center p-6" style="background: linear-gradient(135deg, rgba(29, 185, 84, 0.1) 0%, rgba(19, 137, 253, 0.1) 100%);">
            <div style="max-width: 28rem; width: 100%; background: ${AppState.darkMode ? 'var(--nexus-surface)' : 'white'}; padding: 2rem; border-radius: 1.5rem; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'};">
                <div class="text-center mb-6">
                    <h1 class="text-3xl font-bold font-display mb-2" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">
                        Welcome Back
                    </h1>
                    <p style="color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">
                        Sign in to access your intelligence feed.
                    </p>
                </div>
                
                <div id="login-error" class="hidden mb-4" style="background: rgba(255, 92, 57, 0.1); border: 1px solid rgba(255, 92, 57, 0.2); color: var(--nexus-orange); padding: 0.75rem; border-radius: 0.75rem; font-size: 0.875rem;"></div>
                
                <form id="login-form" class="flex flex-col gap-4">
                    <div>
                        <label class="text-sm font-bold mb-2" style="display: block; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">Email Address</label>
                        <input type="email" id="login-email" required placeholder="name@example.com" 
                            style="width: 100%; background: ${AppState.darkMode ? 'rgba(10, 15, 31, 0.5)' : 'var(--nexus-light-bg)'}; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}; border-radius: 0.75rem; padding: 0.75rem 1rem; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; font-size: 0.875rem;">
                    </div>
                    <div>
                        <label class="text-sm font-bold mb-2" style="display: block; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">Password</label>
                        <input type="password" id="login-password" required placeholder="••••••••" 
                            style="width: 100%; background: ${AppState.darkMode ? 'rgba(10, 15, 31, 0.5)' : 'var(--nexus-light-bg)'}; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}; border-radius: 0.75rem; padding: 0.75rem 1rem; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; font-size: 0.875rem;">
                    </div>
                    <button type="submit" class="btn-primary" style="width: 100%; padding: 1rem; border-radius: 0.75rem; font-weight: 700; margin-top: 1rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                        <span id="login-btn-text">Sign In</span>
                        <div id="login-loader" class="hidden" style="width: 20px; height: 20px; border: 2px solid rgba(255,255,255,0.3); border-top-color: white; border-radius: 50%; animation: spin 1s linear infinite;"></div>
                    </button>
                </form>
                
                <div class="text-center mt-6">
                    <p style="color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; font-size: 0.875rem;">
                        Don't have an account? 
                        <button id="nav-signup" style="color: var(--nexus-blue); font-weight: 700; background: none; border: none; cursor: pointer; text-decoration: underline;">
                            Sign up
                        </button>
                    </p>
                </div>
            </div>
        </div>
    `;
}

function renderSignupView() {
    return `
        <div class="min-h-screen flex items-center justify-center p-6" style="background: linear-gradient(135deg, rgba(29, 185, 84, 0.1) 0%, rgba(19, 137, 253, 0.1) 100%);">
            <div style="max-width: 28rem; width: 100%; background: ${AppState.darkMode ? 'var(--nexus-surface)' : 'white'}; padding: 2rem; border-radius: 1.5rem; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'};">
                <div class="text-center mb-6">
                    <h1 class="text-3xl font-bold font-display mb-2" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">
                        Join NEWS NEXUS
                    </h1>
                    <p style="color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">
                        Create your personalized news experience.
                    </p>
                </div>
                
                <div id="signup-error" class="hidden mb-4" style="background: rgba(255, 92, 57, 0.1); border: 1px solid rgba(255, 92, 57, 0.2); color: var(--nexus-orange); padding: 0.75rem; border-radius: 0.75rem; font-size: 0.875rem;"></div>
                
                <form id="signup-form" class="flex flex-col gap-4">
                    <div>
                        <label class="text-sm font-bold mb-2" style="display: block; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">Full Name</label>
                        <input type="text" id="signup-name" required placeholder="John Doe" 
                            style="width: 100%; background: ${AppState.darkMode ? 'rgba(10, 15, 31, 0.5)' : 'var(--nexus-light-bg)'}; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}; border-radius: 0.75rem; padding: 0.75rem 1rem; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; font-size: 0.875rem;">
                    </div>
                    <div>
                        <label class="text-sm font-bold mb-2" style="display: block; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">Email Address</label>
                        <input type="email" id="signup-email" required placeholder="name@example.com" 
                            style="width: 100%; background: ${AppState.darkMode ? 'rgba(10, 15, 31, 0.5)' : 'var(--nexus-light-bg)'}; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}; border-radius: 0.75rem; padding: 0.75rem 1rem; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; font-size: 0.875rem;">
                    </div>
                    <div>
                        <label class="text-sm font-bold mb-2" style="display: block; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">Password</label>
                        <input type="password" id="signup-password" required placeholder="••••••••" 
                            style="width: 100%; background: ${AppState.darkMode ? 'rgba(10, 15, 31, 0.5)' : 'var(--nexus-light-bg)'}; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}; border-radius: 0.75rem; padding: 0.75rem 1rem; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; font-size: 0.875rem;">
                    </div>
                    <button type="submit" class="btn-primary" style="width: 100%; padding: 1rem; border-radius: 0.75rem; font-weight: 700; margin-top: 1rem;">
                        Create Account
                    </button>
                </form>
                
                <div class="text-center mt-6">
                    <p style="color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; font-size: 0.875rem;">
                        Already have an account? 
                        <button id="nav-login" style="color: var(--nexus-blue); font-weight: 700; background: none; border: none; cursor: pointer; text-decoration: underline;">
                            Sign in
                        </button>
                    </p>
                </div>
            </div>
        </div>
    `;
}

function renderOnboardingView() {
    return `
        <div class="min-h-screen flex items-center justify-center p-6" style="background: ${AppState.darkMode ? 'var(--nexus-navy)' : 'var(--nexus-light-bg)'}; position: relative; overflow: hidden;">
            <div style="position: absolute; top: 0; left: 0; width: 24rem; height: 24rem; background: rgba(29, 185, 84, 0.1); border-radius: 50%; filter: blur(80px); transform: translate(-50%, -50%);"></div>
            <div style="position: absolute; bottom: 0; right: 0; width: 24rem; height: 24rem; background: rgba(19, 137, 253, 0.1); border-radius: 50%; filter: blur(80px); transform: translate(50%, 50%);"></div>
            
            <div style="position: relative; z-index: 10; width: 100%; max-width: 28rem;">
                <div class="text-center mb-10">
                    <h1 class="text-4xl font-bold font-display mb-2" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">
                        NEWS <span style="color: var(--nexus-green);">NEXUS</span>
                    </h1>
                    <p class="text-lg" style="color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">
                        Curate your intelligence feed.
                    </p>
                </div>
                
                <div id="interests-grid" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 2.5rem;">
                    ${CATEGORIES.map(cat => `
                        <button class="interest-btn" data-category="${cat}" style="padding: 1rem; border-radius: 1rem; border: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; background: ${AppState.darkMode ? 'var(--nexus-surface)' : 'white'}; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; font-weight: 700; cursor: pointer; transition: all 0.3s; display: flex; align-items: center; justify-content: space-between;">
                            <span>${cat}</span>
                            <div class="check-icon hidden" style="width: 24px; height: 24px; background: var(--nexus-green); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                                <i data-lucide="check" style="width: 14px; height: 14px; color: var(--nexus-navy);"></i>
                            </div>
                        </button>
                    `).join('')}
                </div>
                
                <button id="complete-onboarding" disabled style="width: 100%; padding: 1rem; border-radius: 0.75rem; font-weight: 700; font-size: 1.125rem; background: ${AppState.darkMode ? 'white' : 'var(--nexus-navy)'}; color: ${AppState.darkMode ? 'var(--nexus-navy)' : 'white'}; border: none; cursor: pointer; transition: all 0.3s; opacity: 0.5;">
                    Initialize Nexus Engine
                </button>
            </div>
        </div>
    `;
}

function renderFeedView() {
    const filteredFeed = getFilteredFeed();
    
    return `
        <div class="main-container">
            ${renderDesktopSidebar()}
            <div class="desktop-content">
            <!-- Header -->
            <div class="header">
                <div class="px-5 py-4 flex items-center justify-between">
                    <div>
                        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.25rem;">
                            <button id="weather-btn" class="text-xs font-medium" style="color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; background: none; border: none; cursor: pointer; display: flex; align-items: center; gap: 0.25rem;">
                                <i data-lucide="cloud-sun" style="width: 12px; height: 12px;"></i>
                                ${new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).toUpperCase()} • <span style="color: var(--nexus-blue);">22°C</span>
                            </button>
                            <div style="display: flex; align-items: center; gap: 0.25rem; padding: 0.125rem 0.5rem; border-radius: 9999px; background: ${AppState.apiConnected ? 'rgba(29, 185, 84, 0.1)' : 'rgba(255, 92, 57, 0.1)'}; border: 1px solid ${AppState.apiConnected ? 'rgba(29, 185, 84, 0.3)' : 'rgba(255, 92, 57, 0.3)'};">
                                <div style="width: 6px; height: 6px; border-radius: 50%; background: ${AppState.apiConnected ? 'var(--nexus-green)' : 'var(--nexus-orange)'}; animation: ${AppState.apiConnected ? 'pulse 2s infinite' : 'none'};"></div>
                                <span style="font-size: 10px; font-weight: 700; color: ${AppState.apiConnected ? 'var(--nexus-green)' : 'var(--nexus-orange)'}; text-transform: uppercase; letter-spacing: 0.05em;">
                                    ${AppState.apiConnected ? 'Live' : 'Offline'}
                                </span>
                            </div>
                        </div>
                        <h1 class="text-2xl font-display font-bold" style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">
                            NEWS <span style="color: var(--nexus-green);">NEXUS</span>
                        </h1>
                    </div>
                    <div class="flex items-center gap-3">
                        <button id="refresh-feed" class="p-2 rounded-full" style="background: ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; border: none; cursor: pointer; transition: transform 0.3s;" title="Refresh news">
                            <i data-lucide="refresh-cw" style="width: 18px; height: 18px;"></i>
                        </button>
                        <button id="theme-toggle" class="p-2 rounded-full" style="background: ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; border: none; cursor: pointer;">
                            <i data-lucide="${AppState.darkMode ? 'sun' : 'moon'}" style="width: 18px; height: 18px;"></i>
                        </button>
                        <button id="profile-btn" style="width: 40px; height: 40px; border-radius: 50%; background: ${AppState.darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center;">
                            ${AppState.currentUser?.avatar ? 
                                `<img src="${AppState.currentUser.avatar}" alt="Profile" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">` :
                                `<i data-lucide="user" style="width: 20px; height: 20px; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}"></i>`
                            }
                        </button>
                    </div>
                </div>
                
                <!-- Breaking News Ticker -->
                <div class="breaking-ticker">
                    <div style="background: var(--nexus-orange); color: white; padding: 0 0.75rem; height: 100%; display: flex; align-items: center; font-weight: 700; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; box-shadow: 0 4px 6px rgba(255, 92, 57, 0.2);">
                        <i data-lucide="alert-circle" style="width: 14px; height: 14px; margin-right: 0.25rem;"></i>
                        Breaking
                    </div>
                    <div style="flex: 1; overflow: hidden; position: relative; height: 100%; display: flex; align-items: center;">
                        <div class="animate-scroll" style="white-space: nowrap; position: absolute; left: 0; font-size: 0.875rem; color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'}; font-weight: 500; display: flex; align-items: center;">
                            <span style="margin: 0 1rem;">•</span> SpaceX Starship Successfully Reaches Orbit
                            <span style="margin: 0 1rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">•</span> Fed Signals Pause on Rate Hikes
                            <span style="margin: 0 1rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">•</span> Apple Vision Pro 2 Leaked
                            <span style="margin: 0 1rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">•</span> New Climate Accord Signed
                            <span style="margin: 0 1rem;">•</span> SpaceX Starship Successfully Reaches Orbit
                        </div>
                    </div>
                </div>
                
                <!-- Active Filter -->
                <div class="px-5 py-2" style="border-bottom: 1px solid ${AppState.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}; display: flex; align-items: center; justify-content: space-between; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">
                    <span style="display: flex; align-items: center; gap: 0.5rem;">
                        <i data-lucide="layers" style="width: 14px; height: 14px; color: var(--nexus-green);"></i>
                        Viewing: <span style="color: ${AppState.darkMode ? 'white' : 'var(--nexus-light-text)'};">${AppState.activeTab}</span>
                    </span>
                    <button id="open-sidebar" style="background: none; border: none; cursor: pointer; color: inherit;">Change Filter</button>
                </div>
            </div>
            
            <!-- Main Content -->
            <div class="main-content no-scrollbar" id="feed-scroll">
                ${AppState.loadingRealtime ? `
                    <div class="flex items-center justify-center p-6 mb-4" style="background: linear-gradient(135deg, rgba(29, 185, 84, 0.1), rgba(19, 137, 253, 0.1)); border-radius: 1rem; border: 1px solid rgba(29, 185, 84, 0.2); backdrop-filter: blur(10px);">
                        <div style="display: flex; flex-direction: column; align-items: center; gap: 1rem;">
                            <div class="loader" style="width: 32px; height: 32px; border-width: 3px; border-color: rgba(29, 185, 84, 0.2); border-top-color: var(--nexus-green);"></div>
                            <div style="text-align: center;">
                                <div style="color: var(--nexus-green); font-size: 0.875rem; font-weight: 700; margin-bottom: 0.25rem;">Fetching Live News</div>
                                <div style="color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'}; font-size: 0.75rem;">From CNN, BBC, Reuters, and more...</div>
                            </div>
                        </div>
                    </div>
                ` : ''}
                
                <div class="article-grid">
                    ${filteredFeed.map((article, index) => renderArticleCard(article, index)).join('')}
                </div>
                
                <div class="loading-more-indicator" style="display: ${AppState.loadingMore ? 'flex' : 'none'}; align-items: center; justify-content: center; padding: 1.5rem; gap: 0.5rem; color: ${AppState.darkMode ? 'var(--nexus-muted)' : 'var(--nexus-light-muted)'};">
                    <div class="loader" style="width: 24px; height: 24px;"></div>
                    <span class="text-sm font-bold">Discovering more content...</span>
                </div>
            </div>
            
            ${renderBottomNav()}
            ${renderSidebar()}
            </div>
        </div>
    `;
}

// Data Loading Functions
async function loadInitialFeed() {
    AppState.loadingRealtime = true;
    AppState.page = 1;
    render();
    
    try {
        console.log('Loading initial feed from RSS sources...');
        
        // Fetch real news from RSS feeds
        const news = await NewsAPI.fetchNews(1, AppState.activeTab);
        
        if (news && news.length > 0) {
            // Remove duplicates based on article ID
            const uniqueNews = news.filter(article => {
                if (AppState.seenArticleIds.has(article.id)) {
                    return false;
                }
                AppState.seenArticleIds.add(article.id);
                return true;
            });
            
            // Personalize feed based on user activity
            const personalizedNews = personalizeFeeds(uniqueNews);
            
            // Translate if language is not English
            if (AppState.language !== 'en') {
                AppState.feed = await TranslationService.translateFeed(personalizedNews, AppState.language);
            } else {
                AppState.feed = personalizedNews;
            }
            console.log(`Loaded ${uniqueNews.length} unique articles (personalized)`);
        } else {
            // Fallback to mock articles
            const uniqueMock = MOCK_ARTICLES.filter(article => {
                if (AppState.seenArticleIds.has(article.id)) {
                    return false;
                }
                AppState.seenArticleIds.add(article.id);
                return true;
            });
            
            if (AppState.language !== 'en') {
                AppState.feed = await TranslationService.translateFeed(uniqueMock, AppState.language);
            } else {
                AppState.feed = uniqueMock;
            }
            console.log('Using fallback articles');
        }
    } catch (error) {
        console.error('Failed to load feed:', error);
        AppState.feed = MOCK_ARTICLES;
    } finally {
        AppState.loadingRealtime = false;
        render();
    }
}

// Helper function to parse time ago into minutes
function parseTimeAgo(timestamp) {
    if (!timestamp) return 999999;
    
    const match = timestamp.match(/(\d+)([mhd])/);
    if (!match) return 999999;
    
    const value = parseInt(match[1]);
    const unit = match[2];
    
    switch(unit) {
        case 'm': return value;
        case 'h': return value * 60;
        case 'd': return value * 1440;
        default: return 999999;
    }
}

async function loadMoreArticles() {
    if (AppState.loadingMore) return;
    
    AppState.loadingMore = true;
    AppState.page++;
    
    // Save current scroll position
    const feedScroll = document.getElementById('feed-scroll');
    const currentScrollTop = feedScroll ? feedScroll.scrollTop : 0;
    
    // Show loading indicator without full re-render
    const loadingIndicator = document.querySelector('.loading-more-indicator');
    if (loadingIndicator) {
        loadingIndicator.style.display = 'flex';
    }
    
    try {
        console.log(`Loading page ${AppState.page}...`);
        
        const moreNews = await NewsAPI.fetchNews(AppState.page, AppState.activeTab);
        
        if (moreNews && moreNews.length > 0) {
            // Filter out duplicates using both feed and seen IDs
            const existingIds = new Set(AppState.feed.map(a => a.id));
            let newArticles = moreNews.filter(a => {
                if (existingIds.has(a.id) || AppState.seenArticleIds.has(a.id)) {
                    return false;
                }
                AppState.seenArticleIds.add(a.id);
                return true;
            });
            
            // Translate if language is not English
            if (AppState.language !== 'en') {
                newArticles = await TranslationService.translateFeed(newArticles, AppState.language);
            }
            
            AppState.feed = [...AppState.feed, ...newArticles];
            console.log(`Added ${newArticles.length} unique new articles`);
            
            // Append new articles to DOM without full re-render
            const articleGrid = document.querySelector('.article-grid');
            if (articleGrid && newArticles.length > 0) {
                const startIndex = AppState.feed.length - newArticles.length;
                newArticles.forEach((article, index) => {
                    const articleHTML = renderArticleCard(article, startIndex + index);
                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = articleHTML;
                    articleGrid.appendChild(tempDiv.firstElementChild);
                });
                
                // Re-initialize icons and handlers
                if (typeof lucide !== 'undefined') lucide.createIcons();
                attachArticleHandlers();
                
                // Restore scroll position
                if (feedScroll) {
                    feedScroll.scrollTop = currentScrollTop;
                }
            }
        }
    } catch (error) {
        console.error('Failed to load more:', error);
        AppState.page--; // Revert page increment on error
    } finally {
        AppState.loadingMore = false;
        if (loadingIndicator) {
            loadingIndicator.style.display = 'none';
        }
    }
}

// Refresh feed when changing tabs
async function refreshFeed() {
    AppState.page = 1;
    AppState.feed = [];
    await loadInitialFeed();
}

// Main Render Function
function render() {
    const app = document.getElementById('app');
    
    // Save scroll position before render
    const feedScroll = document.getElementById('feed-scroll');
    const savedScrollTop = feedScroll ? feedScroll.scrollTop : 0;
    
    let html = '';
    switch (AppState.currentView) {
        case 'LOGIN':
            html = renderLoginView();
            break;
        case 'SIGNUP':
            html = renderSignupView();
            break;
        case 'ONBOARDING':
            html = renderOnboardingView();
            break;
        case 'FEED':
            html = renderFeedView();
            break;
        case 'PROFILE':
            html = renderProfileView();
            break;
        case 'SEARCH':
            html = renderSearchView();
            break;
        case 'READER':
            html = renderReaderView();
            break;
        case 'WEATHER':
            html = renderWeatherView();
            break;
        default:
            html = renderLoginView();
    }
    
    app.innerHTML = html;
    
    // Restore scroll position after render
    requestAnimationFrame(() => {
        const feedScrollNew = document.getElementById('feed-scroll');
        if (feedScrollNew && savedScrollTop > 0) {
            feedScrollNew.scrollTop = savedScrollTop;
        }
    });
    
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // Attach event handlers based on current view
    switch (AppState.currentView) {
        case 'LOGIN':
            attachLoginHandlers();
            break;
        case 'SIGNUP':
            attachSignupHandlers();
            break;
        case 'ONBOARDING':
            attachOnboardingHandlers();
            break;
        case 'FEED':
            attachFeedHandlers();
            break;
        case 'PROFILE':
            attachProfileHandlers();
            break;
        case 'SEARCH':
            attachSearchHandlers();
            break;
        case 'READER':
            attachReaderHandlers();
            break;
        case 'WEATHER':
            attachWeatherHandlers();
            break;
    }
}

// Initialize App
async function init() {
    // Check for saved dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode !== null) {
        AppState.darkMode = savedDarkMode === 'true';
    }
    document.body.classList.toggle('dark', AppState.darkMode);
    
    // Check API connection
    console.log('Checking API connection...');
    await NewsAPI.checkConnection();
    
    if (AppState.apiConnected) {
        console.log('✓ Connected to News API');
    } else {
        console.warn('⚠ API server not available - using offline mode');
    }
    
    // Load saved language preference
    const savedLanguage = localStorage.getItem('nexus_language');
    if (savedLanguage && TranslationService.languages[savedLanguage]) {
        AppState.language = savedLanguage;
    }
    
    // Check for existing session
    const user = AuthService.getCurrentUser();
    if (user) {
        AppState.currentUser = user;
        
        // Load user activity
        loadUserActivity();
        
        AppState.currentView = 'FEED';
        await loadInitialFeed();
        
        // Translate feed if language is not English
        if (AppState.language !== 'en' && AppState.feed.length > 0) {
            AppState.feed = await TranslationService.translateFeed(AppState.feed, AppState.language);
        }
        
        // Track screen time periodically
        setInterval(() => {
            trackDailyScreenTime();
        }, 60000); // Every minute
    } else {
        AppState.currentView = 'LOGIN';
    }
    
    render();
}

// Start the app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
