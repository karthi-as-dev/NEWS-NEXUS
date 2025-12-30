# Build News Nexus: Premium Apple-Inspired News Aggregator

## Project Overview
Create "News Nexus" - a sophisticated, modern news aggregation application with Apple's premium design language. The app should feel intuitive, visually stunning, and provide comprehensive news consumption with AI-powered features.

## 🎨 Apple-Inspired Design System

### Visual Identity
- **Color Palette**: 
  - Primary: Deep blues (#0A0F1F, #1E293B)
  - Accent: Nexus blue (#3B82F6) to purple (#8B5CF6) gradients
  - Surfaces: Clean whites/grays with subtle shadows
  - Text: High contrast with perfect readability
- **Typography**: Inter/SF Pro Display with precise spacing
- **Iconography**: Lucide icons with consistent 16-24px sizing
- **Shadows**: Subtle, layered shadows for depth
- **Animations**: Smooth 0.2-0.3s transitions with easing curves

### Layout Principles
- **Minimalist**: Clean, uncluttered interfaces
- **Spacious**: Generous padding and margins
- **Grid-based**: Consistent alignment and spacing
- **Card-based**: Elevated surfaces with rounded corners
- **Responsive**: Mobile-first with desktop enhancements

## 🏗️ Core Application Architecture

### Frontend Stack
- **Framework**: Vanilla JavaScript (ES6+) with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Modern CSS with CSS Grid, Flexbox, and CSS Variables
- **Icons**: Lucide React icons
- **Images**: Unsplash API integration

### Backend Stack
- **Server**: Node.js with Express
- **RSS Parsing**: rss-parser for real-time news feeds
- **AI Integration**: Google Gemini 2.0 Flash API
- **Weather**: OpenWeatherMap API integration
- **CORS**: Enabled for cross-origin requests

## 📰 News Aggregation System

### RSS News Sources
- **CNN**: Top Stories and Breaking News
- **BBC News**: World News and International Coverage
- **Reuters**: Business and Global News
- **India Today**: Indian National News
- **Times of India**: Regional and National Coverage
- **The Hindu**: In-depth Analysis and Opinion

### Smart Categorization
AI-powered automatic categorization into:
- **Tech**: AI, software, cybersecurity, innovation
- **Business**: Markets, economy, finance, startups
- **Politics**: Government, elections, policy, inte
rnational relations
- **Sports**: Football, cricket, Olympics, tournaments
- **Entertainment**: Movies, music, celebrities, culture
- **Health**: Medical breakthroughs, wellness, fitness
- **Science**: Research, discoveries, space, environment
- **World**: International news, conflicts, diplomacy

## 🤖 AI-Powered Features

### Google Gemini 2.0 Flash Integration
- **Smart Summaries**: AI-generated article summaries
- **Sentiment Analysis**: Emotional tone detection
- **Related Articles**: Intelligent content recommendations
- **Fact Checking**: Cross-reference verification
- **Trending Analysis**: Real-time topic trend detection
- **Personalization**: User preference learning

### Content Enhancement
- **Auto-tagging**: Intelligent keyword extraction
- **Reading Time**: Accurate time estimates
- **Difficulty Level**: Content complexity scoring
- **Key Points**: Bullet-point article highlights
- **Question Generation**: Discussion starters

## 🌤️ Weather Integration

### OpenWeatherMap Features
- **Current Weather**: Real-time conditions
- **5-Day Forecast**: Extended weather predictions
- **Location-based**: Automatic city detection
- **Weather Cards**: Beautiful visual weather displays
- **News Correlation**: Weather-related news highlighting

## 📱 Core User Interface Components

### Navigation System
- **Header**: Fixed navigation with search and weather
- **Sidebar**: Collapsible category navigation
- **Breadcrumbs**: Clear navigation hierarchy
- **Tab System**: Smooth category switching
- **Mobile Menu**: Responsive hamburger navigation

### Article Display
- **Card Layout**: Clean, scannable article cards
- **Image Optimization**: Lazy loading with placeholders
- **Typography**: Perfect readability with proper spacing
- **Metadata**: Source, date, reading time, category
- **Actions**: Save, share, like, comment buttons

### Interactive Elements
- **Search Bar**: Real-time search with suggestions
- **Filters**: Category, date, source filtering
- **Sorting**: Relevance, date, popularity options
- **Pagination**: Smooth infinite scroll or pagination
- **Loading States**: Skeleton screens and spinners

## 🎯 Key User Features

### Personalization
- **Reading History**: Track viewed articles
- **Bookmarks**: Save articles for later
- **Preferences**: Customize categories and sources
- **Dark/Light Mode**: Theme switching
- **Font Size**: Accessibility options

### Social Features
- **Sharing**: Social media integration
- **Comments**: Article discussion threads
- **Ratings**: Article quality scoring
- **Following**: Favorite journalists and sources
- **Notifications**: Breaking news alerts

### Advanced Features
- **Offline Reading**: Cache articles for offline access
- **Audio Articles**: Text-to-speech functionality
- **Translation**: Multi-language support
- **Export**: PDF/EPUB article export
- **Analytics**: Personal reading statistics

## 🔧 Technical Implementation

### Performance Optimization
- **Lazy Loading**: Images and content on demand
- **Caching**: Intelligent content caching strategies
- **Compression**: Gzip/Brotli compression
- **CDN**: Content delivery optimization
- **Bundle Splitting**: Code splitting for faster loads

### Responsive Design
- **Mobile-First**: Optimized for mobile devices
- **Tablet Support**: Enhanced tablet experience
- **Desktop**: Full-featured desktop interface
- **Touch Gestures**: Swipe navigation and actions
- **Keyboard Navigation**: Full keyboard accessibility

### Security & Privacy
- **Data Protection**: User privacy compliance
- **Secure APIs**: Encrypted API communications
- **Content Filtering**: Inappropriate content blocking
- **Rate Limiting**: API abuse prevention
- **Error Handling**: Graceful error management

## 🚀 Development Roadmap

### Phase 1: Foundation (Weeks 1-2)
- [ ] Project setup with Vite and TypeScript
- [ ] Basic UI components and design system
- [ ] RSS feed integration and parsing
- [ ] Core navigation and routing
- [ ] Responsive layout implementation

### Phase 2: Core Features (Weeks 3-4)
- [ ] Article display and reading experience
- [ ] Search functionality with filters
- [ ] Category-based navigation
- [ ] Weather widget integration
- [ ] Basic AI summarization

### Phase 3: Enhanced Features (Weeks 5-6)
- [ ] User preferences and personalization
- [ ] Bookmark and reading history
- [ ] Advanced AI features (sentiment, recommendations)
- [ ] Social sharing capabilities
- [ ] Performance optimizations

### Phase 4: Advanced Features (Weeks 7-8)
- [ ] Offline reading capabilities
- [ ] Push notifications system
- [ ] Advanced analytics and insights
- [ ] Multi-language support
- [ ] Accessibility enhancements

### Phase 5: Polish & Launch (Weeks 9-10)
- [ ] Comprehensive testing and bug fixes
- [ ] Performance monitoring and optimization
- [ ] Documentation and deployment
- [ ] User feedback integration
- [ ] Marketing and launch preparation

## 📊 Success Metrics

### User Engagement
- **Daily Active Users**: Target 10K+ within 3 months
- **Session Duration**: Average 15+ minutes per session
- **Articles per Session**: 5+ articles read per visit
- **Return Rate**: 70%+ weekly return rate
- **Bookmark Usage**: 30%+ users saving articles

### Technical Performance
- **Load Time**: < 2 seconds initial load
- **Core Web Vitals**: All metrics in green
- **Mobile Performance**: 90+ Lighthouse score
- **Uptime**: 99.9% availability
- **Error Rate**: < 0.1% error rate

### Content Quality
- **Source Diversity**: 20+ reliable news sources
- **Update Frequency**: Real-time news updates
- **AI Accuracy**: 95%+ summarization accuracy
- **User Satisfaction**: 4.5+ star rating
- **Content Freshness**: 90%+ articles < 24 hours old

## 🎨 Design Specifications

### Color System
```css
:root {
  /* Primary Colors */
  --primary-900: #0A0F1F;
  --primary-800: #1E293B;
  --primary-700: #334155;
  --primary-600: #475569;
  
  /* Accent Colors */
  --accent-blue: #3B82F6;
  --accent-purple: #8B5CF6;
  --accent-gradient: linear-gradient(135deg, #3B82F6, #8B5CF6);
  
  /* Neutral Colors */
  --neutral-50: #F8FAFC;
  --neutral-100: #F1F5F9;
  --neutral-200: #E2E8F0;
  --neutral-300: #CBD5E1;
  --neutral-400: #94A3B8;
  --neutral-500: #64748B;
  --neutral-600: #475569;
  --neutral-700: #334155;
  --neutral-800: #1E293B;
  --neutral-900: #0F172A;
  
  /* Semantic Colors */
  --success: #10B981;
  --warning: #F59E0B;
  --error: #EF4444;
  --info: #3B82F6;
}
```

### Typography Scale
```css
:root {
  /* Font Families */
  --font-primary: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-display: 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif;
  
  /* Font Sizes */
  --text-xs: 0.75rem;    /* 12px */
  --text-sm: 0.875rem;   /* 14px */
  --text-base: 1rem;     /* 16px */
  --text-lg: 1.125rem;   /* 18px */
  --text-xl: 1.25rem;    /* 20px */
  --text-2xl: 1.5rem;    /* 24px */
  --text-3xl: 1.875rem;  /* 30px */
  --text-4xl: 2.25rem;   /* 36px */
  --text-5xl: 3rem;      /* 48px */
  
  /* Line Heights */
  --leading-tight: 1.25;
  --leading-normal: 1.5;
  --leading-relaxed: 1.75;
}
```

### Spacing System
```css
:root {
  /* Spacing Scale */
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
  --space-24: 6rem;     /* 96px */
}
```

## 🛠️ Development Setup

### Prerequisites
- Node.js 18+ and npm/yarn
- Modern browser with ES6+ support
- Code editor with TypeScript support
- Git for version control

### Installation Steps
```bash
# Clone the repository
git clone https://github.com/your-username/news-nexus.git
cd news-nexus

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add your API keys for Gemini, OpenWeatherMap, etc.

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment Variables
```env
# Google Gemini API
VITE_GEMINI_API_KEY=your_gemini_api_key

# OpenWeatherMap API
VITE_WEATHER_API_KEY=your_weather_api_key

# Unsplash API (for images)
VITE_UNSPLASH_ACCESS_KEY=your_unsplash_key

# App Configuration
VITE_APP_NAME=News Nexus
VITE_APP_VERSION=1.0.0
```

## 📚 API Documentation

### News API Endpoints
```javascript
// Get all articles
GET /api/articles
Query params: category, limit, offset, search

// Get article by ID
GET /api/articles/:id

// Get categories
GET /api/categories

// Search articles
GET /api/search?q=query&category=tech&limit=20
```

### AI Integration Endpoints
```javascript
// Generate article summary
POST /api/ai/summarize
Body: { articleContent: string }

// Get sentiment analysis
POST /api/ai/sentiment
Body: { text: string }

// Get related articles
POST /api/ai/related
Body: { articleId: string, limit: number }
```

### Weather API Endpoints
```javascript
// Get current weather
GET /api/weather/current?city=london

// Get weather forecast
GET /api/weather/forecast?city=london&days=5
```

This comprehensive prompt provides everything needed to build a world-class, Apple-inspired news aggregation application with modern features, AI integration, and premium user experience.