# NEWS NEXUS 📰

A professional, modern news aggregator that fetches real-time news from multiple RSS sources with AI-powered features.

## Features ✨

- **Real-Time News**: Fetches live news from CNN, BBC, Reuters, India Today, Times of India, and The Hindu
- **Infinite Scroll**: Seamlessly loads more articles as you scroll
- **Smart Categorization**: Automatically categorizes articles into Tech, Business, Politics, Crypto, Science, Health, Sports, Entertainment, Gaming, and Global
- **AI Summarization**: Get quick summaries of articles
- **Bias Detection**: Analyze news bias and credibility
- **Dark/Light Mode**: Beautiful themes for any preference
- **Personalized Feed**: Customize your interests
- **Save & Share**: Bookmark articles and share with others
- **Responsive Design**: Works perfectly on all devices

## Tech Stack 🛠️

- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Backend**: Node.js, Express
- **RSS Parsing**: rss-parser
- **Icons**: Lucide Icons
- **Images**: Unsplash API
- **Build Tool**: Vite

## Setup Instructions 🚀

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd news-nexus
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the backend server** (in one terminal)
   ```bash
   npm run server
   ```
   The API server will start on `http://localhost:3001`

4. **Start the frontend** (in another terminal)
   ```bash
   npm run dev
   ```
   The app will open on `http://localhost:5173`

### Environment Variables (Optional)

Create a `.env.local` file for API keys:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

## Usage 📖

1. **Sign Up/Login**: Create an account or log in
2. **Select Interests**: Choose your preferred news categories
3. **Browse Feed**: Scroll through personalized news
4. **Interact**: Like, save, share articles
5. **AI Features**: Use AI summarization and fact-checking
6. **Search**: Find specific news topics
7. **Customize**: Switch themes and manage preferences

## API Endpoints 🔌

### GET `/api/news`
Fetch news articles with pagination and filtering

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Articles per page (default: 20)
- `category` (string): Filter by category (optional)

**Response:**
```json
{
  "articles": [...],
  "total": 100,
  "page": 1,
  "hasMore": true
}
```

### GET `/api/health`
Check API server status

## RSS Sources 📡

- **CNN**: Top Stories
- **BBC News**: World News
- **Reuters**: Top News
- **India Today**: Latest News
- **Times of India**: Top Stories
- **The Hindu**: National News

## Features in Detail 🎯

### Infinite Scroll
Articles load automatically as you scroll down, providing a seamless reading experience.

### Smart Categorization
AI-powered categorization analyzes article content and assigns appropriate categories.

### Bias Detection
Analyzes news sources and content to provide bias ratings (Left, Center, Right).

### Personalization
Your interests shape your "For You" feed, prioritizing relevant content.

### Dark Mode
Eye-friendly dark theme with smooth transitions.

## Project Structure 📁

```
news-nexus/
├── index.html          # Main HTML file
├── app.js             # Core application logic
├── components.js      # UI components
├── views.js           # View renderers
├── handlers.js        # Event handlers
├── styles.css         # Styling
├── server.js          # Backend API server
├── package.json       # Dependencies
└── README.md          # Documentation
```

## Development 💻

### Adding New RSS Sources

Edit `server.js` and add to the `RSS_FEEDS` array:

```javascript
{
  url: 'https://example.com/rss',
  source: 'Example News',
  category: 'Global'
}
```

### Customizing Categories

Edit the `CATEGORIES` array in `app.js`:

```javascript
const CATEGORIES = [
  'Tech', 'Business', 'Politics', // ... add more
];
```

## Troubleshooting 🔧

### Images not loading
- Check if Unsplash API is accessible
- Verify RSS feeds include image URLs
- Check browser console for CORS errors

### RSS feeds not fetching
- Ensure backend server is running on port 3001
- Check RSS feed URLs are accessible
- Verify CORS is enabled

### API connection issues
- Confirm backend URL in `app.js` matches your server
- Check firewall settings
- Verify port 3001 is not in use

## Performance Optimization ⚡

- Lazy loading images
- Debounced scroll events
- Efficient re-rendering
- Cached API responses
- Optimized bundle size

## Browser Support 🌐

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing 🤝

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License 📄

MIT License - feel free to use this project for personal or commercial purposes.

## Credits 👏

- News sources: CNN, BBC, Reuters, India Today, Times of India, The Hindu
- Icons: Lucide Icons
- Images: Unsplash
- Fonts: Google Fonts (Inter, Space Grotesk)

## Support 💬

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ by the News Nexus Team
