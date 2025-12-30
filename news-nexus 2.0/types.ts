

export enum Category {
  TECH = 'Tech',
  CRYPTO = 'Crypto',
  GLOBAL = 'Global',
  SCIENCE = 'Science',
  BUSINESS = 'Business',
  POLITICS = 'Politics',
  ENTERTAINMENT = 'Entertainment',
  LOCAL = 'Local',
  NATIONAL = 'National',
  SPORTS = 'Sports',
  HEALTH = 'Health',
  LIFESTYLE = 'Lifestyle',
  GAMING = 'Gaming',
  TRAVEL = 'Travel',
  AUTOMOTIVE = 'Automotive',
  FASHION = 'Fashion'
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  isPremium: boolean;
  plan: 'free' | 'premium';
}

export interface Article {
  id: string;
  title: string;
  summary: string; // The full content for the reader view
  shortDescription: string;
  imageUrl: string;
  category: Category;
  source: string;
  timestamp: string;
  readTime: string;
  biasScore: number; // -10 (Left) to 10 (Right), 0 is Center
  breaking: boolean;
  author: string;
  url?: string;
}

export interface UserPreferences {
  interests: Category[];
  likedArticles: string[];
  dislikedArticles: string[];
  hasOnboarded: boolean;
  darkMode: boolean;
}

export type ViewState = 'LOGIN' | 'SIGNUP' | 'ONBOARDING' | 'FEED' | 'READER' | 'WEATHER' | 'SEARCH' | 'PROFILE' | 'SUPPORT' | 'SUBSCRIPTION';

export interface SummarizeResult {
  summary: string;
  simplified?: string;
}

export interface WeatherData {
  temp: number;
  condition: string;
  location: string;
  high: number;
  low: number;
  humidity: number;
  wind: number;
  forecast: Array<{ time: string; temp: number; icon: any; precipitation?: number }>;
  // Extended data for professional weather app
  pressure?: number;
  visibility?: number;
  uvIndex?: number;
  dewPoint?: number;
  feelsLike?: number;
  windDirection?: string;
  sunrise?: string;
  sunset?: string;
  moonPhase?: string;
  airQuality?: number;
  precipitation?: number;
  cloudCover?: number;
}

export interface WeatherForecast {
  date: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
  precipitation: number;
  humidity: number;
  wind: number;
}

export interface WeatherStats {
  monthly: {
    month: string;
    avgTemp: number;
    rainfall: number;
    sunnyDays: number;
  }[];
  yearly: {
    year: number;
    avgTemp: number;
    totalRainfall: number;
    extremeHigh: number;
    extremeLow: number;
  }[];
}

export interface FactCheckResult {
  verified: boolean;
  label: 'Credible' | 'Misleading' | 'Satire' | 'Unverified' | 'Opinion';
  biasPercent: number; // 0 to 100
  biasLean: 'Left' | 'Right' | 'Center';
  explanation: string;
}
// Global News Assistant Chat Types
export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  groundingChunks?: GroundingChunk[];
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
  maps?: {
    uri: string;
    title: string;
  };
  placeAnswerSources?: {
    reviewSnippets?: {
      uri: string;
      title: string;
    }[];
  };
}