
import { Article, Category, WeatherData } from './types';

export const APP_NAME = "NEWS NEXUS";

export const MOCK_WEATHER: WeatherData = {
  temp: 24,
  condition: 'Partly Cloudy',
  location: 'San Francisco, CA',
  high: 26,
  low: 18,
  humidity: 65,
  wind: 12,
  pressure: 1013,
  visibility: 10,
  uvIndex: 7,
  dewPoint: 18,
  feelsLike: 26,
  windDirection: 'NW',
  sunrise: '06:30',
  sunset: '18:45',
  moonPhase: 'Waxing Crescent',
  airQuality: 2,
  precipitation: 10,
  cloudCover: 40,
  forecast: [
    { time: 'Now', temp: 24, icon: 'cloud', precipitation: 10 },
    { time: '1PM', temp: 25, icon: 'sun', precipitation: 0 },
    { time: '2PM', temp: 26, icon: 'sun', precipitation: 0 },
    { time: '3PM', temp: 25, icon: 'cloud-sun', precipitation: 5 },
    { time: '4PM', temp: 23, icon: 'cloud', precipitation: 15 },
    { time: '5PM', temp: 22, icon: 'rain', precipitation: 60 },
    { time: '6PM', temp: 21, icon: 'rain', precipitation: 80 },
    { time: '7PM', temp: 20, icon: 'cloud', precipitation: 20 },
    { time: '8PM', temp: 19, icon: 'cloud', precipitation: 10 },
    { time: '9PM', temp: 18, icon: 'cloud', precipitation: 5 },
    { time: '10PM', temp: 18, icon: 'cloud', precipitation: 0 },
    { time: '11PM', temp: 17, icon: 'cloud', precipitation: 0 },
  ]
};

export const MOCK_WEATHER_FORECAST = [
  { date: 'Today', high: 26, low: 18, condition: 'Partly Cloudy', icon: 'cloud-sun', precipitation: 20, humidity: 65, wind: 12 },
  { date: 'Tomorrow', high: 28, low: 20, condition: 'Sunny', icon: 'sun', precipitation: 0, humidity: 55, wind: 8 },
  { date: 'Thu, Dec 12', high: 25, low: 17, condition: 'Light Rain', icon: 'rain', precipitation: 70, humidity: 80, wind: 15 },
  { date: 'Fri, Dec 13', high: 23, low: 16, condition: 'Cloudy', icon: 'cloud', precipitation: 30, humidity: 70, wind: 10 },
  { date: 'Sat, Dec 14', high: 27, low: 19, condition: 'Partly Cloudy', icon: 'cloud-sun', precipitation: 10, humidity: 60, wind: 12 },
  { date: 'Sun, Dec 15', high: 29, low: 21, condition: 'Sunny', icon: 'sun', precipitation: 0, humidity: 50, wind: 6 },
  { date: 'Mon, Dec 16', high: 26, low: 18, condition: 'Partly Cloudy', icon: 'cloud-sun', precipitation: 15, humidity: 65, wind: 11 }
];

export const MOCK_WEATHER_STATS = {
  monthly: [
    { month: 'Dec 2024', avgTemp: 22, rainfall: 45, sunnyDays: 18 },
    { month: 'Nov 2024', avgTemp: 25, rainfall: 32, sunnyDays: 22 },
    { month: 'Oct 2024', avgTemp: 28, rainfall: 28, sunnyDays: 25 },
    { month: 'Sep 2024', avgTemp: 30, rainfall: 15, sunnyDays: 27 },
    { month: 'Aug 2024', avgTemp: 32, rainfall: 8, sunnyDays: 29 },
    { month: 'Jul 2024', avgTemp: 31, rainfall: 12, sunnyDays: 28 }
  ],
  yearly: [
    { year: 2024, avgTemp: 24, totalRainfall: 580, extremeHigh: 42, extremeLow: 8 },
    { year: 2023, avgTemp: 23, totalRainfall: 620, extremeHigh: 40, extremeLow: 6 },
    { year: 2022, avgTemp: 25, totalRainfall: 540, extremeHigh: 44, extremeLow: 10 }
  ]
};

export const MOCK_ARTICLES: Article[] = [
  {
    id: '1',
    title: "SpaceX Starship Successfully Reaches Orbit in Historic Test",
    shortDescription: "The massive rocket achieved orbital velocity for the first time, marking a major milestone for Mars colonization plans.",
    summary: "SpaceX's Starship, the most powerful rocket ever built, has successfully reached orbit in its latest test flight. This achievement brings humanity one step closer to multi-planetary life. The launch took place at the Starbase facility in Texas, where the Super Heavy booster propelled the Starship upper stage into space. Unlike previous attempts, both stages separated cleanly, and the ship executed its coastal phase perfectly. Elon Musk hailed the team's effort, stating that the data gathered will be crucial for the upcoming Artemis missions with NASA. The flight plan aimed for a splashdown in the Indian Ocean, demonstrating precision control during reentry.",
    imageUrl: "https://picsum.photos/800/600?random=1",
    category: Category.SCIENCE,
    source: "Orbital News",
    timestamp: "12m ago",
    readTime: "4 min read",
    biasScore: 2,
    breaking: true,
    author: "Dr. Sarah Jensen"
  },
  {
    id: '2',
    title: "Apple Vision Pro 2 Leaked: Lighter, Faster, and Cheaper",
    shortDescription: "Supply chain insiders reveal that the next-gen spatial computer will address weight concerns and feature an M5 chip.",
    summary: "Rumors surrounding Apple's next generation of spatial computing hardware suggest a significant overhaul. The Vision Pro 2 is expected to feature a lighter carbon-fiber composite frame, reducing neck strain—a common complaint with the first generation. Internally, sources claim it will be powered by the unannounced M5 chip, offering 30% better energy efficiency. Most importantly for consumers, analysts predict a price cut, potentially bringing the device under the $2,500 mark to compete more aggressively in the mainstream market.",
    imageUrl: "https://picsum.photos/800/600?random=2",
    category: Category.TECH,
    source: "TechCrunch",
    timestamp: "1h ago",
    readTime: "3 min read",
    biasScore: 0,
    breaking: false,
    author: "Mark G."
  },
  {
    id: '3',
    title: "Fed Signals Pause on Rate Hikes as Inflation Cools",
    shortDescription: "Chairman Powell indicates that economic indicators are finally aligning with the central bank's targets.",
    summary: "The Federal Reserve held interest rates steady on Wednesday, signaling that its aggressive campaign to tame inflation may be coming to an end. With the Consumer Price Index (CPI) showing a steady decline to 3.1%, policymakers are shifting their focus to preventing a recession. Markets rallied on the news, with the S&P 500 hitting a new yearly high. However, economists warn that 'higher for longer' might still be the strategy if labor markets remain too tight.",
    imageUrl: "https://picsum.photos/800/600?random=3",
    category: Category.BUSINESS,
    source: "Bloomberg",
    timestamp: "2h ago",
    readTime: "5 min read",
    biasScore: -1,
    breaking: true,
    author: "Amanda Lee"
  },
  {
    id: '4',
    title: "Bitcoin Halving Event Approaches: What Investors Need to Know",
    shortDescription: "As the block reward is set to decrease, analysts predict major volatility in the crypto markets.",
    summary: "The upcoming Bitcoin halving, an event that occurs roughly every four years, cuts the reward for mining bitcoin transactions in half. Historically, this has reduced the supply of new bitcoins entering the market, leading to bullish price action. However, experts caution that macroeconomic factors are different this cycle. Institutional adoption via ETFs has changed the liquidity landscape, potentially dampening the extreme volatility seen in previous cycles.",
    imageUrl: "https://picsum.photos/800/600?random=4",
    category: Category.CRYPTO,
    source: "CoinDesk",
    timestamp: "45m ago",
    readTime: "6 min read",
    biasScore: 5,
    breaking: false,
    author: "Satoshi Nakamoto II"
  },
  {
    id: '5',
    title: "New Climate Accord Signed by G20 Nations",
    shortDescription: "Leaders agree to accelerate the phase-out of coal and invest heavily in renewable energy grids.",
    summary: "In a landmark decision, G20 leaders have signed the 'Rio Protocol', committing to tripling renewable energy capacity by 2030. The agreement also sets strict timelines for decommissioning coal power plants in developed nations. While environmental groups praised the move, critics argue that the funding mechanisms for developing nations remain vague. The accord aims to keep the 1.5C global warming target alive.",
    imageUrl: "https://picsum.photos/800/600?random=5",
    category: Category.GLOBAL,
    source: "Reuters",
    timestamp: "3h ago",
    readTime: "8 min read",
    biasScore: -4,
    breaking: false,
    author: "Elena Rodriguez"
  }
];

export const CATEGORIES_LIST = [
  Category.TECH,
  Category.SPORTS,
  Category.BUSINESS,
  Category.POLITICS,
  Category.ENTERTAINMENT,
  Category.HEALTH,
  Category.SCIENCE,
  Category.CRYPTO,
  Category.GAMING,
  Category.GLOBAL,
  Category.LIFESTYLE,
  Category.TRAVEL,
  Category.AUTOMOTIVE,
  Category.FASHION,
  Category.NATIONAL,
  Category.LOCAL
];