

import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { Article, Category, WeatherData, FactCheckResult } from "../types";
import { cache, performanceMonitor, debounce, createLazyLoader } from "./performanceService";

// Initialize Gemini 2.0 Flash with proper API key handling
const getApiKey = () => {
  // Try different ways to get the API key
  if (typeof window !== 'undefined') {
    // Browser environment - check for Vite env vars
    return (import.meta as any).env?.VITE_GEMINI_API_KEY || 'AIzaSyDSmbajXBKE6hfm1y3x3A3e5v5ZV2Xn2Xc';
  }
  // Node environment
  return process.env?.GEMINI_API_KEY || process.env?.VITE_GEMINI_API_KEY || 'AIzaSyDSmbajXBKE6hfm1y3x3A3e5v5ZV2Xn2Xc';
};

const apiKey = getApiKey();
const ai = new GoogleGenAI({ apiKey });

// Helper to reliably parse JSON from LLM output
const parseGeminiJSON = <T>(text: string, fallback: T): T => {
  try {
    // 1. Remove markdown code blocks (case insensitive)
    let clean = text.replace(/```json/gi, '').replace(/```/g, '').trim();
    
    // 2. Find the outer-most JSON object bounds
    const firstOpen = clean.indexOf('{');
    const lastClose = clean.lastIndexOf('}');
    
    if (firstOpen !== -1 && lastClose !== -1 && lastClose > firstOpen) {
      clean = clean.substring(firstOpen, lastClose + 1);
    }

    // 3. Attempt parse
    return JSON.parse(clean);
  } catch (error) {
    console.error("JSON Parsing failed:", error);
    // Return fallback if parsing completely fails
    return fallback;
  }
};

// Helper for image conversion for editing
const urlToBase64 = async (url: string): Promise<{data: string, mimeType: string}> => {
  try {
      const response = await fetch(url, { mode: 'cors' });
      if (!response.ok) throw new Error('Failed to fetch image');
      const blob = await response.blob();
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64String = reader.result as string;
          // Format is "data:image/jpeg;base64,..."
          const mimeType = base64String.split(';')[0].split(':')[1];
          const data = base64String.split(',')[1];
          resolve({ data, mimeType });
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
  } catch (e) {
      console.error("CORS or network error fetching image for edit:", e);
      throw e;
  }
};

// Helper for exponential backoff retry
async function withRetry<T>(fn: () => Promise<T>, retries = 2, delay = 1000): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    if (retries === 0) throw error;
    console.warn(`API call failed, retrying... (${retries} attempts left). Error:`, error);
    await new Promise(resolve => setTimeout(resolve, delay));
    return withRetry(fn, retries - 1, delay * 1.5);
  }
}

export const summarizeArticleContent = async (text: string): Promise<string> => {
  const timer = performanceMonitor.startTimer('summarize_article');
  
  // Check cache first
  const cacheKey = `summary_${text.substring(0, 100)}`;
  const cached = cache.get(cacheKey);
  if (cached) {
    timer();
    return cached;
  }

  if (!apiKey) {
    console.warn("No API Key found. Returning mock summary.");
    const mockResult = "• AI Summary Unavailable (Missing API Key).\n• Please configure your environment variables.\n• This is a simulated breakdown of the content provided.";
    cache.set(cacheKey, mockResult, 60); // Cache for 1 hour
    timer();
    return mockResult;
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `Summarize the following news article into 3-4 concise, high-impact bullet points. Use an objective, journalistic tone. \n\nArticle: ${text}`;
    
    const response = await withRetry<GenerateContentResponse>(() => ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        temperature: 0.3,
        maxOutputTokens: 200,
      }
    }));
    
    const result = response.text || "Could not generate summary.";
    cache.set(cacheKey, result, 30); // Cache for 30 minutes
    timer();
    return result;
  } catch (error) {
    console.error("Gemini Summarization Error:", error);
    timer();
    return "Error connecting to AI Intelligence Network.";
  }
};

export const expandArticleContent = async (headline: string, initialSummary: string): Promise<string> => {
  if (!apiKey) {
    // Mock expansion for demo purposes if no API key
    return new Promise(resolve => setTimeout(() => resolve(`${initialSummary}\n\n(Mock Expansion due to missing API Key)\n\nIn a significant development regarding "${headline}", sources indicate that the impact will be far-reaching. Experts have weighed in, suggesting that this event marks a turning point in the industry. The initial reports have been corroborated by multiple agencies, although specific details are still emerging.\n\nAnalysts predict that the long-term consequences could reshape the landscape for years to come. Stakeholders are advised to monitor the situation closely as new information becomes available. The community response has been mixed, with some advocating for immediate action while others urge caution.\n\nFurthermore, historical context suggests that similar events have led to regulatory changes. It remains to be seen how policymakers will respond to these latest findings. Stay tuned for further updates as our team continues to investigate the matter in depth.`), 1500));
  }

  try {
    const model = 'gemini-2.5-flash';
    // Use googleSearch tool to get fresh details for the full article
    const prompt = `
      Write a full, detailed news article based on this headline and summary.
      Headline: "${headline}"
      Context: "${initialSummary}"
      
      Requirements:
      1. Length: Approximately 300-500 words.
      2. Structure: Journalistic style with a strong lead, body paragraphs with specific details/background, and a concluding outlook.
      3. Tone: Objective, professional, and engaging.
      4. Format: Return plain text with paragraph breaks. Do NOT use markdown bolding.
    `;
    
    const response = await withRetry<GenerateContentResponse>(() => ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    }));
    
    return response.text || initialSummary;
  } catch (error) {
    console.error("Error expanding article:", error);
    return initialSummary;
  }
};

export const explainLikeIm12 = async (text: string): Promise<string> => {
  if (!apiKey) {
    return new Promise(resolve => setTimeout(() => resolve("Imagine you have a really big toy rocket. This article talks about how it flew really high into the sky! It's like a practice run to go to Mars one day."), 1000));
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `Explain the following news article to a 12-year-old. Keep it simple, engaging, and use an analogy if possible. Maximum 3 sentences. \n\nArticle: ${text}`;
    
    const response = await withRetry<GenerateContentResponse>(() => ai.models.generateContent({
      model,
      contents: prompt,
    }));
    
    return response.text || "Could not simplify text.";
  } catch (error) {
    console.error("Gemini ELI12 Error:", error);
    return "AI Simplification currently offline.";
  }
};

// Enhanced chat creation with proper error handling and caching
const chatCache = new Map<string, any>();

export const createArticleChat = (articleContext: string) => {
  const cacheKey = `article_${articleContext.substring(0, 100)}`;
  
  // Return cached chat if available
  if (chatCache.has(cacheKey)) {
    return chatCache.get(cacheKey);
  }

  const systemInstruction = `You are a smart but friendly AI companion for News Nexus.
Your goal is to help users understand news articles.

Rules:
1. Explain things simply (like the user is 12 years old) unless asked for more detail
2. Be objective but engaging
3. Use analogies where helpful
4. Answer based on the provided article context
5. Keep responses concise (under 100 words)

Article Context:
${articleContext}`;

  const chat = {
    sendMessage: async ({ message }: { message: string }) => {
      try {
        const prompt = `${systemInstruction}\n\nUser Question: ${message}`;
        
        const response = await withRetry(() => ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
          config: {
            temperature: 0.7,
            maxOutputTokens: 200,
          }
        }));

        return {
          text: response.text || "I'm not sure about that. Could you ask something else about the article?"
        };
      } catch (error) {
        console.error('Chat message error:', error);
        return {
          text: "Sorry, I'm having trouble right now. Please try again in a moment."
        };
      }
    }
  };

  // Cache the chat for reuse
  chatCache.set(cacheKey, chat);
  
  // Clear cache after 10 minutes to prevent memory leaks
  setTimeout(() => chatCache.delete(cacheKey), 10 * 60 * 1000);
  
  return chat;
};

export const createSupportChat = () => {
  const systemInstruction = `You are the Customer Support AI for NEWS NEXUS.

App Features:
1. Feed: For You, Saved, Deep Dive feeds with category filters
2. Reader View: Read articles, AI chat, read aloud, image editing
3. AI Features: Summarize, fact check, bias analysis
4. Weather: Real-time weather intelligence
5. Search: Local feed + global web search
6. Profile: Avatar, interests, dark mode

Be helpful, concise (under 100 words), and guide users to appropriate features.`;

  return {
    sendMessage: async ({ message }: { message: string }) => {
      try {
        const prompt = `${systemInstruction}\n\nUser Question: ${message}`;
        
        const response = await withRetry(() => ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
          config: {
            temperature: 0.3,
            maxOutputTokens: 150,
          }
        }));

        return {
          text: response.text || "I'm here to help! What would you like to know about News Nexus?"
        };
      } catch (error) {
        console.error('Support chat error:', error);
        return {
          text: "I'm having trouble connecting right now. Please try refreshing the page or check your internet connection."
        };
      }
    }
  };
};

export const fetchWeather = async (lat: number, lng: number): Promise<WeatherData | null> => {
  if (!apiKey) return null;

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Find comprehensive current weather data for latitude ${lat}, longitude ${lng}.
      Return valid JSON matching this structure exactly (use double quotes for all keys and string values):
      {
        "temp": number (celsius),
        "condition": string (e.g. "Cloudy"),
        "location": string (City, Country),
        "high": number,
        "low": number,
        "humidity": number,
        "wind": number (km/h),
        "pressure": number (hPa),
        "visibility": number (km),
        "uvIndex": number (0-11),
        "dewPoint": number (celsius),
        "feelsLike": number (celsius),
        "windDirection": string (e.g. "NW"),
        "sunrise": string (e.g. "06:30"),
        "sunset": string (e.g. "18:45"),
        "moonPhase": string (e.g. "Waxing Crescent"),
        "airQuality": number (1-5, 1=good),
        "precipitation": number (mm),
        "cloudCover": number (0-100%),
        "forecast": [{"time": "Now", "temp": 20, "icon": "sun", "precipitation": 0}] (next 24 hours, icon must be strictly one of: 'sun', 'cloud', 'cloud-sun', 'rain', 'snow')
      }
      Do not add markdown formatting. Return raw JSON only.
    `;

    const response = await withRetry<GenerateContentResponse>(() => ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    }));

    const text = response.text || "{}";
    return parseGeminiJSON(text, null);
  } catch (error) {
    console.error("Weather fetch error:", error);
    return null;
  }
};

export const fetchWeatherForecast = async (lat: number, lng: number): Promise<any[]> => {
  if (!apiKey) return [];

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Get 7-day weather forecast for latitude ${lat}, longitude ${lng}.
      Return valid JSON array with this structure:
      [
        {
          "date": "Mon, Dec 11",
          "high": 25,
          "low": 18,
          "condition": "Partly Cloudy",
          "icon": "cloud-sun",
          "precipitation": 10,
          "humidity": 65,
          "wind": 15
        }
      ]
      Icon must be one of: 'sun', 'cloud', 'cloud-sun', 'rain', 'snow'
    `;

    const response = await withRetry<GenerateContentResponse>(() => ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    }));

    const text = response.text || "[]";
    return parseGeminiJSON(text, []);
  } catch (error) {
    console.error("Weather forecast error:", error);
    return [];
  }
};

export const fetchWeatherStats = async (lat: number, lng: number): Promise<any> => {
  if (!apiKey) return { monthly: [], yearly: [] };

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Get historical weather statistics for latitude ${lat}, longitude ${lng}.
      Return JSON with monthly (last 12 months) and yearly (last 5 years) data:
      {
        "monthly": [
          {
            "month": "Dec 2024",
            "avgTemp": 22,
            "rainfall": 45,
            "sunnyDays": 18
          }
        ],
        "yearly": [
          {
            "year": 2024,
            "avgTemp": 24,
            "totalRainfall": 580,
            "extremeHigh": 42,
            "extremeLow": 8
          }
        ]
      }
    `;

    const response = await withRetry<GenerateContentResponse>(() => ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    }));

    const text = response.text || "{}";
    return parseGeminiJSON(text, { monthly: [], yearly: [] });
  } catch (error) {
    console.error("Weather stats error:", error);
    return { monthly: [], yearly: [] };
  }
};

export const factCheckArticle = async (headline: string, summary: string): Promise<FactCheckResult> => {
    if (!apiKey) {
        // Mock fallback
        return new Promise(resolve => setTimeout(() => resolve({
            verified: true,
            label: 'Credible',
            biasPercent: 15,
            biasLean: 'Center',
            explanation: 'Sources indicate widespread reporting on this topic from major outlets. Details align with official statements.'
        }), 1500));
    }

    try {
        const model = 'gemini-2.5-flash';
        const prompt = `
            Fact check this news story using Google Search.
            Headline: "${headline}"
            Summary: "${summary}"

            Determine:
            1. Is it factually accurate and reported by credible sources?
            2. What is the political bias?

            Return strictly JSON (use double quotes for keys/strings):
            {
              "verified": boolean (true if accurate),
              "label": "Credible" | "Misleading" | "Satire" | "Unverified" | "Opinion",
              "biasPercent": number (0-100, where 0 is neutral, 100 is extreme),
              "biasLean": "Left" | "Right" | "Center",
              "explanation": "One sentence explanation."
            }
        `;

        const response = await withRetry<GenerateContentResponse>(() => ai.models.generateContent({
            model,
            contents: prompt,
            config: { tools: [{ googleSearch: {} }] }
        }));

        const text = response.text || "{}";
        return parseGeminiJSON<FactCheckResult>(text, {
            verified: false,
            label: 'Unverified',
            biasPercent: 0,
            biasLean: 'Center',
            explanation: 'Unable to verify at this time.'
        });

    } catch (error) {
        console.error("Fact Check Error:", error);
        return {
            verified: false,
            label: 'Unverified',
            biasPercent: 0,
            biasLean: 'Center',
            explanation: 'AI Service error.'
        };
    }
}

export const generateEditedImage = async (imageUrl: string, prompt: string): Promise<string | null> => {
  if (!apiKey) {
      // Mock response for no API key to prevent crashes in demo
      console.warn("No API Key. Returning original image as fallback.");
      return new Promise(resolve => setTimeout(() => resolve(null), 1500));
  }

  try {
    const { data, mimeType } = await urlToBase64(imageUrl);
    const model = 'gemini-2.5-flash';
    
    // Gemini 2.5 Flash Image - Edit functionality by passing image + prompt
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType,
              data
            }
          },
          { text: prompt }
        ]
      }
    });

    // Iterate to find image part
    if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
             if (part.inlineData && part.inlineData.data) {
                 return `data:image/png;base64,${part.inlineData.data}`;
             }
        }
    }
    return null;
  } catch (error) {
    console.error("Gemini Image Edit Error:", error);
    return null;
  }
};

// --- Real-Time Aggregator Implementation ---

interface AggregatorNewsItem {
  headline: string;
  source: string;
  published_time: string;
  url: string;
  summary: string;
  category: string;
  bias_score?: number;
  breaking?: boolean;
  author?: string;
}

interface AggregatorResponse {
  news: AggregatorNewsItem[];
}

const mapAggregatorToArticle = (item: AggregatorNewsItem, scope: string): Article => {
    // Map string category to Enum
    let cat = Category.GLOBAL;
    const upperCat = item.category?.toUpperCase() || '';
    
    if (upperCat.includes('TECH') || upperCat.includes('DIGITAL')) cat = Category.TECH;
    else if (upperCat.includes('CRYPTO') || upperCat.includes('BLOCKCHAIN')) cat = Category.CRYPTO;
    else if (upperCat.includes('SCIENCE') || upperCat.includes('SPACE')) cat = Category.SCIENCE;
    else if (upperCat.includes('BUSINESS') || upperCat.includes('FINANCE') || upperCat.includes('ECONOMY') || upperCat.includes('STARTUP')) cat = Category.BUSINESS;
    else if (upperCat.includes('POLITIC') || upperCat.includes('GOV')) cat = Category.POLITICS;
    else if (upperCat.includes('ENTERTAIN') || upperCat.includes('MOVIE') || upperCat.includes('CELEB')) cat = Category.ENTERTAINMENT;
    else if (upperCat.includes('SPORT')) cat = Category.SPORTS;
    else if (upperCat.includes('HEALTH') || upperCat.includes('MEDICINE') || upperCat.includes('WELLNESS')) cat = Category.HEALTH;
    else if (upperCat.includes('LIFE') || upperCat.includes('STYLE') || upperCat.includes('CULTURE')) cat = Category.LIFESTYLE;
    else if (upperCat.includes('GAME') || upperCat.includes('GAMING') || upperCat.includes('ESPORTS')) cat = Category.GAMING;
    else if (upperCat.includes('TRAVEL') || upperCat.includes('TOURISM')) cat = Category.TRAVEL;
    else if (upperCat.includes('AUTO') || upperCat.includes('CAR')) cat = Category.AUTOMOTIVE;
    else if (upperCat.includes('FASHION') || upperCat.includes('APPAREL')) cat = Category.FASHION;
    else if (scope === 'local') cat = Category.LOCAL;
    else if (scope === 'national') cat = Category.NATIONAL;
    
    // Fallback for bias score if the strict JSON prompt doesn't return it
    const bias = item.bias_score !== undefined ? item.bias_score : 0;

    return {
      id: `${scope}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title: item.headline,
      shortDescription: item.summary,
      summary: item.summary, 
      imageUrl: `https://picsum.photos/800/600?random=${Math.floor(Math.random() * 1000)}`,
      category: cat,
      source: item.source,
      timestamp: item.published_time,
      readTime: "3 min read",
      biasScore: bias,
      breaking: item.breaking || false,
      author: item.author || "Staff",
      url: item.url
    };
};

// Reduced the number of requested items (8-12) to avoid large payload timeouts (XHR Error 6)
const AGGREGATOR_SYSTEM_PROMPT = `
You are a Real-Time News Aggregator AI.
Your job is to fetch the latest news from multiple online sources using Google Search.

Rules:
1. Always return your answer ONLY in JSON format.
2. Never add extra text outside JSON.
3. Provide 8–12 recent news items.
4. Use reliable sources such as Google News, Bing News, Reuters, NDTV, BBC, Al Jazeera, ESPN, TechCrunch, Vogue, IGN, etc.
5. Summaries must be detailed and informative (approx 3-4 sentences) to provide good context.
6. Categories MUST be one of: Politics, Tech, Business, World, Sports, Entertainment, Health, Science, Gaming, Lifestyle, Travel, Automotive, Fashion, Crypto.
7. You MUST estimate a 'bias_score' for each article from -10 (Left) to 10 (Right).
8. If no real-time news is available, respond with an empty news array.
9. CRITICAL: Enforce strict JSON syntax. Use DOUBLE QUOTES for all keys and string values. Do not use single quotes.

JSON Structure:
{
  "news": [
    {
      "headline": "Article Title",
      "source": "Publisher Name",
      "published_time": "Time ago (e.g. 2h ago)",
      "url": "Link",
      "summary": "Detailed summary",
      "category": "Category Name",
      "bias_score": number,
      "breaking": boolean,
      "author": "Journalist Name"
    }
  ]
}
`;

export const fetchRealtimeNews = async (
  scope: 'national' | 'international' | 'local',
  location?: { lat: number; lng: number },
  page: number = 1
): Promise<Article[]> => {
  if (!apiKey) {
    console.warn("No API Key. Returning empty list.");
    return [];
  }

  try {
    const model = 'gemini-2.5-flash';
    let userQuery = "";
    
    // Query rotation based on page number to simulate infinite scroll variety
    if (scope === 'local' && location) {
      if (page === 1) {
        userQuery = `Latest local news headlines for location at latitude ${location.lat}, longitude ${location.lng}. Provide diverse topics including local sports, events, and politics.`;
      } else {
        userQuery = `Local community stories, cultural events, and developments for latitude ${location.lat}, longitude ${location.lng}. Distinct from top headlines.`;
      }
    } else if (scope === 'national') {
       // Page-based topic rotation to ensure "All kinds of news" are covered eventually
       const pageType = page % 5;
       if (pageType === 1) {
         userQuery = "Breaking news headlines today. Diverse topics: Politics, Business, Major Events.";
       } else if (pageType === 2) {
         userQuery = "Latest in Technology, Science, Digital Innovation, and Gaming news.";
       } else if (pageType === 3) {
         userQuery = "Sports highlights, Health insights, and Wellness trends.";
       } else if (pageType === 4) {
         userQuery = "Entertainment, Celebrity news, Movies, Music, and Fashion trends.";
       } else {
         userQuery = "Global Lifestyle, Travel destinations, Automotive news, and Cultural stories.";
       }
    } else {
      userQuery = `Major global news headlines. Page ${page} diversity including international relations and global climate.`;
    }

    // Using Retry wrapper
    const response = await withRetry<GenerateContentResponse>(() => ai.models.generateContent({
      model,
      contents: [
        { role: 'user', parts: [{ text: AGGREGATOR_SYSTEM_PROMPT + `\n\nTask: Fetch news for: "${userQuery}" (Page ${page}). Response must be strictly valid JSON.` }] }
      ],
      config: {
        tools: [{ googleSearch: {} }],
      },
    }));

    const text = response.text || "{}";
    const data = parseGeminiJSON<AggregatorResponse>(text, { news: [] });
    
    if (data.news && Array.isArray(data.news)) {
        return data.news.map(item => mapAggregatorToArticle(item, scope));
    }
    return [];

  } catch (error) {
    console.error(`Error fetching ${scope} news:`, error);
    // Return empty array so app can fallback to mocks instead of crashing
    return [];
  }
};

// Debounced search to prevent excessive API calls
const debouncedSearchCache = new Map<string, Promise<Article[]>>();

export const searchNews = async (query: string): Promise<Article[]> => {
  const timer = performanceMonitor.startTimer('search_news');
  
  if (!query.trim()) {
    timer();
    return [];
  }

  // Check cache first
  const cacheKey = `search_${query.toLowerCase().trim()}`;
  const cached = cache.get(cacheKey);
  if (cached) {
    timer();
    return cached;
  }

  // Check if same search is already in progress
  if (debouncedSearchCache.has(cacheKey)) {
    const result = await debouncedSearchCache.get(cacheKey)!;
    timer();
    return result;
  }

  if (!apiKey) {
    console.warn("No API Key. Returning demo search results.");
    const demoResults = createDemoSearchResults(query);
    cache.set(cacheKey, demoResults, 60);
    timer();
    return demoResults;
  }

  // Create search promise
  const searchPromise = performSearch(query);
  debouncedSearchCache.set(cacheKey, searchPromise);

  try {
    const result = await searchPromise;
    cache.set(cacheKey, result, 15); // Cache for 15 minutes
    timer();
    return result;
  } catch (error) {
    console.error(`Error searching news for "${query}":`, error);
    const demoResults = createDemoSearchResults(query);
    cache.set(cacheKey, demoResults, 5); // Cache demo results for 5 minutes
    timer();
    return demoResults;
  } finally {
    debouncedSearchCache.delete(cacheKey);
  }
};

// Separate function for actual search logic
async function performSearch(query: string): Promise<Article[]> {
  const model = 'gemini-2.5-flash';
  
  // Enhanced search prompt with better instructions
  const searchPrompt = `
You are an advanced news search engine powered by Google Search. Your task is to find the most relevant, recent, and credible news articles for the given search query.

SEARCH QUERY: "${query}"

INSTRUCTIONS:
1. Use Google Search to find 8-12 recent news articles related to this query
2. Prioritize articles from the last 7 days when possible
3. Include diverse sources (major news outlets, specialized publications, etc.)
4. Ensure articles are factual and from credible sources
5. Provide detailed, informative summaries (3-4 sentences each)
6. Estimate bias scores accurately (-10 to +10 scale)
7. Categorize articles appropriately

REQUIRED JSON FORMAT (use double quotes for all keys and strings):
{
  "news": [
    {
      "headline": "Complete article title",
      "source": "Publisher name",
      "published_time": "Time ago (e.g., 2h ago, 1 day ago)",
      "url": "Article URL",
      "summary": "Detailed 3-4 sentence summary with key facts and context",
      "category": "One of: Politics, Tech, Business, World, Sports, Entertainment, Health, Science, Gaming, Lifestyle, Travel, Automotive, Fashion, Crypto",
      "bias_score": number (-10 to +10, where -10 is far left, 0 is neutral, +10 is far right),
      "breaking": boolean (true if breaking news),
      "author": "Author name or 'Staff'"
    }
  ]
}

CRITICAL: Return ONLY valid JSON. No markdown formatting, no extra text.
`;

  const response = await withRetry<GenerateContentResponse>(() => ai.models.generateContent({
    model,
    contents: [{ role: 'user', parts: [{ text: searchPrompt }] }],
    config: {
      tools: [{ googleSearch: {} }],
      temperature: 0.1,
    },
  }));

  const text = response.text || "{}";
  const data = parseGeminiJSON<AggregatorResponse>(text, { news: [] });

  if (data.news && Array.isArray(data.news) && data.news.length > 0) {
    const articles = data.news
      .filter(item => item.headline && item.source && item.summary)
      .map(item => mapAggregatorToArticle(item, 'search'))
      .slice(0, 12);

    console.log(`Search for "${query}" returned ${articles.length} results`);
    return articles;
  }

  console.warn(`Search for "${query}" returned no valid results`);
  return [];
    
    // Enhanced search prompt with better instructions
    const searchPrompt = `
You are an advanced news search engine powered by Google Search. Your task is to find the most relevant, recent, and credible news articles for the given search query.

SEARCH QUERY: "${query}"

INSTRUCTIONS:
1. Use Google Search to find 8-12 recent news articles related to this query
2. Prioritize articles from the last 7 days when possible
3. Include diverse sources (major news outlets, specialized publications, etc.)
4. Ensure articles are factual and from credible sources
5. Provide detailed, informative summaries (3-4 sentences each)
6. Estimate bias scores accurately (-10 to +10 scale)
7. Categorize articles appropriately

REQUIRED JSON FORMAT (use double quotes for all keys and strings):
{
  "news": [
    {
      "headline": "Complete article title",
      "source": "Publisher name",
      "published_time": "Time ago (e.g., 2h ago, 1 day ago)",
      "url": "Article URL",
      "summary": "Detailed 3-4 sentence summary with key facts and context",
      "category": "One of: Politics, Tech, Business, World, Sports, Entertainment, Health, Science, Gaming, Lifestyle, Travel, Automotive, Fashion, Crypto",
      "bias_score": number (-10 to +10, where -10 is far left, 0 is neutral, +10 is far right),
      "breaking": boolean (true if breaking news),
      "author": "Author name or 'Staff'"
    }
  ]
}

CRITICAL: Return ONLY valid JSON. No markdown formatting, no extra text.
`;

    const response = await withRetry<GenerateContentResponse>(() => ai.models.generateContent({
      model,
      contents: [
        { role: 'user', parts: [{ text: searchPrompt }] }
      ],
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.1, // Lower temperature for more consistent JSON output
      },
    }));

    const text = response.text || "{}";
    
    // Enhanced JSON parsing with better error handling
    const data = parseGeminiJSON<AggregatorResponse>(text, { news: [] });

    if (data.news && Array.isArray(data.news) && data.news.length > 0) {
      // Map and validate results
      const articles = data.news
        .filter(item => item.headline && item.source && item.summary) // Filter out incomplete items
        .map(item => mapAggregatorToArticle(item, 'search'))
        .slice(0, 12); // Limit to 12 results max

      console.log(`Search for "${query}" returned ${articles.length} results`);
      return articles;
    }

    console.warn(`Search for "${query}" returned no valid results`);
    return [];

  } catch (error) {
    console.error(`Error searching news for "${query}":`, error);
    return createDemoSearchResults(query);
  }
}

// Enhanced search with filters and sorting
export const searchNewsAdvanced = async (
  query: string, 
  category?: Category | 'all', 
  timeRange?: 'day' | 'week' | 'month',
  sortBy?: 'relevance' | 'date' | 'popularity'
): Promise<Article[]> => {
  if (!apiKey || !query.trim()) return [];

  try {
    const model = 'gemini-2.5-flash';
    
    let timeFilter = '';
    if (timeRange === 'day') timeFilter = 'from the last 24 hours';
    else if (timeRange === 'week') timeFilter = 'from the last 7 days';
    else if (timeRange === 'month') timeFilter = 'from the last 30 days';

    let categoryFilter = '';
    if (category && category !== 'all') {
      categoryFilter = `Focus on ${category} news.`;
    }

    const advancedPrompt = `
Search for news articles about: "${query}"
${timeFilter}
${categoryFilter}

Sort results by: ${sortBy || 'relevance'}

Find 8-12 relevant articles and return them in the same JSON format as before.
Ensure all articles are recent, credible, and directly related to the search query.
`;

    const response = await withRetry<GenerateContentResponse>(() => ai.models.generateContent({
      model,
      contents: [{ role: 'user', parts: [{ text: advancedPrompt }] }],
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.1,
      },
    }));

    const text = response.text || "{}";
    const data = parseGeminiJSON<AggregatorResponse>(text, { news: [] });

    if (data.news && Array.isArray(data.news)) {
      return data.news
        .filter(item => item.headline && item.source)
        .map(item => mapAggregatorToArticle(item, 'search'))
        .slice(0, 12);
    }

    return [];
  } catch (error) {
    console.error('Advanced search error:', error);
    return [];
  }
};

// Create demo search results for when API is unavailable
function createDemoSearchResults(query: string): Article[] {
  const demoResults: Article[] = [];
  const categories = [Category.TECH, Category.BUSINESS, Category.SCIENCE, Category.GLOBAL];
  
  for (let i = 0; i < 3; i++) {
    demoResults.push({
      id: `demo-search-${query}-${i}`,
      title: `${query} - Latest Developments ${i + 1}`,
      shortDescription: `Recent news and analysis about ${query}. This is a demonstration result when the search API is unavailable.`,
      summary: `This is a comprehensive analysis of recent developments related to ${query}. The article covers key insights, expert opinions, and potential implications for the future. This content is generated for demonstration purposes when the live search API is not available.`,
      imageUrl: `https://picsum.photos/800/600?random=${Date.now() + i}`,
      category: categories[i % categories.length],
      source: `Demo Source ${i + 1}`,
      timestamp: `${i + 1}h ago`,
      readTime: '3 min read',
      biasScore: 0,
      breaking: i === 0,
      author: 'Demo Author',
      url: '#'
    });
  }
  
  return demoResults;
}
