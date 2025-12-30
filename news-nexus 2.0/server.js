import express from 'express';
import cors from 'cors';
import Parser from 'rss-parser';
import fetch from 'node-fetch';
import { parseStringPromise } from 'xml2js';

const app = express();
const parser = new Parser({
  timeout: 15000,
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'application/rss+xml, application/xml, text/xml, */*'
  },
  customFields: {
    item: [
      ['media:content', 'media'],
      ['media:thumbnail', 'thumbnail'],
      ['enclosure', 'enclosure'],
      ['description', 'description'],
      ['content:encoded', 'contentEncoded']
    ]
  }
});

app.use(cors());
app.use(express.json());

// Cache for RSS feeds
const feedCache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

const RSS_FEEDS = [
  // Reliable International News
  { url: 'https://feeds.bbci.co.uk/news/rss.xml', source: 'BBC News', category: 'Global' },
  { url: 'https://feeds.bbci.co.uk/news/world/rss.xml', source: 'BBC World', category: 'Global' },
  { url: 'http://rss.cnn.com/rss/cnn_topstories.rss', source: 'CNN', category: 'Global' },
  { url: 'http://rss.cnn.com/rss/edition_world.rss', source: 'CNN World', category: 'Global' },
  { url: 'https://www.aljazeera.com/xml/rss/all.xml', source: 'Al Jazeera', category: 'Global' },
  
  // Indian News - NDTV (Very Reliable)
  { url: 'https://feeds.feedburner.com/ndtvnews-top-stories', source: 'NDTV', category: 'Global' },
  { url: 'https://feeds.feedburner.com/ndtvnews-india-news', source: 'NDTV India', category: 'Global' },
  { url: 'https://feeds.feedburner.com/ndtvnews-world-news', source: 'NDTV World', category: 'Global' },
  
  // Times of India
  { url: 'https://timesofindia.indiatimes.com/rssfeedstopstories.cms', source: 'Times of India', category: 'Global' },
  { url: 'https://timesofindia.indiatimes.com/rssfeeds/-2128936835.cms', source: 'TOI India', category: 'Global' },
  
  // The Hindu
  { url: 'https://www.thehindu.com/news/national/feeder/default.rss', source: 'The Hindu', category: 'Global' },
  { url: 'https://www.thehindu.com/news/international/feeder/default.rss', source: 'The Hindu World', category: 'Global' },
  
  // Hindustan Times
  { url: 'https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml', source: 'Hindustan Times', category: 'Global' },
  
  // Indian Express
  { url: 'https://indianexpress.com/feed/', source: 'Indian Express', category: 'Global' },
  { url: 'https://indianexpress.com/section/india/feed/', source: 'IE India', category: 'Global' },
  
  // Tech Sources (Very Reliable)
  { url: 'https://techcrunch.com/feed/', source: 'TechCrunch', category: 'Tech' },
  { url: 'https://www.theverge.com/rss/index.xml', source: 'The Verge', category: 'Tech' },
  { url: 'https://www.wired.com/feed/rss', source: 'Wired', category: 'Tech' },
  { url: 'https://feeds.arstechnica.com/arstechnica/index', source: 'Ars Technica', category: 'Tech' },
  { url: 'https://www.engadget.com/rss.xml', source: 'Engadget', category: 'Tech' },
  
  // Hackathon & Dev
  { url: 'https://dev.to/feed', source: 'Dev.to', category: 'Hackathons' },
  { url: 'https://hackernoon.com/feed', source: 'HackerNoon', category: 'Hackathons' },
  
  // Sports (Reliable)
  { url: 'https://feeds.bbci.co.uk/sport/rss.xml', source: 'BBC Sport', category: 'Sports' },
  { url: 'https://sports.ndtv.com/rss/all', source: 'NDTV Sports', category: 'Sports' },
  { url: 'http://rss.cnn.com/rss/edition_sport.rss', source: 'CNN Sports', category: 'Sports' },
  
  // Business & Finance
  { url: 'https://feeds.a.dj.com/rss/RSSWorldNews.xml', source: 'WSJ', category: 'Business' },
  { url: 'https://feeds.bloomberg.com/markets/news.rss', source: 'Bloomberg', category: 'Business' },
  { url: 'https://www.ft.com/?format=rss', source: 'Financial Times', category: 'Business' },
  
  // Crypto
  { url: 'https://cointelegraph.com/rss', source: 'Cointelegraph', category: 'Crypto' },
  { url: 'https://www.coindesk.com/arc/outboundfeeds/rss/', source: 'CoinDesk', category: 'Crypto' },
  
  // Science
  { url: 'https://www.sciencedaily.com/rss/all.xml', source: 'Science Daily', category: 'Science' },
  { url: 'https://www.nature.com/nature.rss', source: 'Nature', category: 'Science' },
  
  // Entertainment
  { url: 'https://variety.com/feed/', source: 'Variety', category: 'Entertainment' },
  { url: 'https://www.hollywoodreporter.com/feed/', source: 'Hollywood Reporter', category: 'Entertainment' }
];

// Extract image from RSS item
function extractImage(item, category = 'news') {
  // Try media:content
  if (item.media && item.media.$) {
    return item.media.$.url;
  }
  
  // Try media:thumbnail
  if (item.thumbnail && item.thumbnail.$) {
    return item.thumbnail.$.url;
  }
  
  // Try enclosure
  if (item.enclosure && item.enclosure.url) {
    return item.enclosure.url;
  }
  
  // Try to extract from content/description
  const content = item.contentEncoded || item.content || item.description || '';
  const imgMatch = content.match(/<img[^>]+src="([^">]+)"/);
  if (imgMatch) {
    return imgMatch[1];
  }
  
  // Fallback to optimized Unsplash images
  const imageId = Math.floor(Math.random() * 1000) + 1500000000000;
  return `https://images.unsplash.com/photo-${imageId}?w=400&h=300&fit=crop&q=60&auto=format`;
}

// Clean HTML from text
function cleanText(html) {
  if (!html) return '';
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .trim();
}

// Categorize article based on content
function categorizeArticle(item, feedCategory) {
  const text = `${item.title} ${item.contentSnippet || ''}`.toLowerCase();
  
  // Check for most specific categories first to avoid misclassification
  // Hackathons (most specific - check first)
  if (text.match(/\b(hackathon|coding competition|developer challenge|tech competition|innovation challenge|code sprint|dev contest|hack event)\b/)) return 'Hackathons';
  
  // Crypto (check before Business/Tech to avoid misclassification)
  if (text.match(/\b(crypto|bitcoin|blockchain|ethereum|nft|defi|web3|cryptocurrency|altcoin|token)\b/)) return 'Crypto';
  
  // Gaming (check before Entertainment)
  if (text.match(/\b(gaming|esports|video game|playstation|xbox|nintendo|gamer|game console|twitch|streamer)\b/)) return 'Gaming';
  
  // Tech
  if (text.match(/\b(tech|technology|ai|artificial intelligence|software|computer|digital|cyber|startup|app|programming|developer|code|silicon valley|innovation)\b/)) return 'Tech';
  
  // Business
  if (text.match(/\b(business|economy|market|stock|finance|trade|company|corporate|ceo|investment|revenue|profit|merger|acquisition)\b/)) return 'Business';
  
  // Politics
  if (text.match(/\b(politics|political|election|government|minister|parliament|congress|senate|president|prime minister|legislation|policy|vote)\b/)) return 'Politics';
  
  // Science
  if (text.match(/\b(science|scientific|research|study|space|nasa|discovery|experiment|laboratory|physics|chemistry|biology|astronomy)\b/)) return 'Science';
  
  // Health
  if (text.match(/\b(health|medical|hospital|disease|vaccine|doctor|patient|medicine|healthcare|wellness|fitness|nutrition)\b/)) return 'Health';
  
  // Sports
  if (text.match(/\b(sport|sports|football|soccer|cricket|tennis|olympic|basketball|baseball|game|match|tournament|championship|athlete)\b/)) return 'Sports';
  
  // Entertainment
  if (text.match(/\b(entertainment|movie|music|celebrity|film|actor|actress|concert|album|box office|hollywood|streaming)\b/)) return 'Entertainment';
  
  // Lifestyle
  if (text.match(/\b(lifestyle|fashion|style|design|home|living|decor|interior|beauty|wellness)\b/)) return 'Lifestyle';
  
  // Travel
  if (text.match(/\b(travel|tourism|destination|vacation|holiday|trip|adventure|hotel|flight|airline)\b/)) return 'Travel';
  
  // Automotive
  if (text.match(/\b(automotive|car|vehicle|auto|electric vehicle|ev|tesla|driving|automobile)\b/)) return 'Automotive';
  
  // Fashion (more specific than Lifestyle)
  if (text.match(/\b(fashion|runway|designer|couture|clothing|apparel|style|trend|vogue)\b/)) return 'Fashion';
  
  return feedCategory || 'Global';
}

// Calculate time ago
function getTimeAgo(pubDate) {
  if (!pubDate) return 'Recently';
  
  const now = new Date();
  const published = new Date(pubDate);
  const diffMs = now - published;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
}

// Fetch all RSS feeds
app.get('/api/news', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const category = req.query.category;
    
    console.log(`Fetching news - Page: ${page}, Category: ${category || 'all'}`);
    
    const allArticles = [];
    
    // Fetch from all RSS feeds with caching
    for (const feed of RSS_FEEDS) {
      try {
        // Check cache first
        const cacheKey = feed.url;
        const cached = feedCache.get(cacheKey);
        
        let feedData;
        if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
          console.log(`Using cached data for ${feed.source}`);
          feedData = cached.data;
        } else {
          console.log(`Fetching from ${feed.source}...`);
          feedData = await parser.parseURL(feed.url);
          
          // Cache the result
          feedCache.set(cacheKey, {
            data: feedData,
            timestamp: Date.now()
          });
        }
        
        feedData.items.forEach((item, index) => {
          const description = cleanText(item.contentSnippet || item.description || '');
          const summary = cleanText(item.content || item.contentEncoded || item.description || '');
          
          const articleCategory = categorizeArticle(item, feed.category);
          const article = {
            id: `${feed.source}-${Date.now()}-${index}`,
            title: cleanText(item.title),
            shortDescription: description.substring(0, 150) + (description.length > 150 ? '...' : ''),
            summary: summary.substring(0, 500) + (summary.length > 500 ? '...' : ''),
            imageUrl: extractImage(item, articleCategory),
            category: articleCategory,
            source: feed.source,
            timestamp: getTimeAgo(item.pubDate),
            readTime: `${Math.ceil(summary.split(' ').length / 200)} min read`,
            biasScore: Math.floor(Math.random() * 3),
            breaking: Date.now() - new Date(item.pubDate).getTime() < 3600000, // Less than 1 hour
            author: item.creator || item.author || feed.source,
            link: item.link,
            pubDate: item.pubDate
          };
          
          allArticles.push(article);
        });
        
        console.log(`✓ Fetched ${feedData.items.length} articles from ${feed.source}`);
      } catch (error) {
        console.error(`Error fetching ${feed.source}:`, error.message);
      }
    }
    
    // Sort by date
    allArticles.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));
    
    // Filter by category if specified (exact match, case-insensitive)
    let filteredArticles = category && category !== 'For You' && category !== 'all'
      ? allArticles.filter(a => a.category.toLowerCase() === category.toLowerCase())
      : allArticles;
    
    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedArticles = filteredArticles.slice(startIndex, endIndex);
    
    console.log(`Returning ${paginatedArticles.length} articles (Total: ${filteredArticles.length})`);
    
    res.json({
      articles: paginatedArticles,
      total: filteredArticles.length,
      page,
      hasMore: endIndex < filteredArticles.length
    });
    
  } catch (error) {
    console.error('Error fetching news:', error);
    res.status(500).json({ error: 'Failed to fetch news', message: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', feeds: RSS_FEEDS.length });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`\n🚀 News Nexus API Server running on http://localhost:${PORT}`);
  console.log(`📰 Fetching from ${RSS_FEEDS.length} news sources\n`);
});
