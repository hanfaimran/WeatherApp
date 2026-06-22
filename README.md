# WeatherNow — Full-Stack Weather Application

A college engineering project demonstrating a React + Express full-stack app
with a real external API (OpenWeatherMap), in-memory caching, and clean separation
between frontend and backend.

---

## Project Structure

```
weather-app/
├── backend/
│   ├── middleware/
│   │   └── errorHandler.js     # Global Express error handler
│   ├── routes/
│   │   ├── weather.js          # GET /api/weather?city=
│   │   └── forecast.js         # GET /api/forecast?city=
│   ├── utils/
│   │   └── cache.js            # In-memory TTL cache (Map-based)
│   ├── .env.example            # Template — copy to .env and fill in values
│   ├── .gitignore
│   ├── package.json
│   └── server.js               # Express entry point
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── SearchBar.jsx
    │   │   ├── WeatherCard.jsx
    │   │   ├── ForecastCard.jsx
    │   │   ├── ForecastSection.jsx
    │   │   ├── ErrorMessage.jsx
    │   │   └── LoadingSpinner.jsx
    │   ├── hooks/
    │   │   └── useWeather.js   # Custom hook — data fetching logic
    │   ├── utils/
    │   │   ├── api.js          # Fetch wrappers for backend endpoints
    │   │   └── formatDate.js   # Date/string formatting helpers
    │   ├── App.jsx             # Root component
    │   ├── index.css           # All styles (CSS variables + component styles)
    │   └── main.jsx            # ReactDOM.createRoot entry
    ├── .env.example
    ├── .gitignore
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## Setup

### 1. Get an OpenWeatherMap API key

Sign up at https://openweathermap.org/api — the free tier is plenty for this project.

### 2. Backend

```bash
cd backend
cp .env.example .env
# Open .env and paste your API key

npm install
npm run dev   # starts on http://localhost:5000
```

### 3. Frontend

```bash
cd frontend
cp .env.example .env   # VITE_API_URL=http://localhost:5000

npm install
npm run dev   # starts on http://localhost:5173
```

Open http://localhost:5173 in your browser.

---

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/weather?city=London` | Current weather for a city |
| GET | `/api/forecast?city=London` | 5-day forecast for a city |
| GET | `/health` | Server health check |

### Example responses

**Success — weather**
```json
{
  "success": true,
  "cached": false,
  "data": {
    "city": "London",
    "country": "GB",
    "temperature": 14,
    "feelsLike": 12,
    "humidity": 78,
    "windSpeed": 5.1,
    "description": "overcast clouds",
    "icon": "04d",
    "datetime": "2024-01-15T12:00:00.000Z"
  }
}
```

**Error — city not found**
```json
{
  "success": false,
  "message": "City not found. Check the spelling and try again."
}
```

---

## Key Design Decisions

**Why a backend proxy?**
The OpenWeatherMap API key must never appear in browser JavaScript — anyone could open DevTools and steal it. The Express server keeps it in an environment variable and forwards requests server-side.

**Why Promise.all for the two fetches?**
`fetchWeather` and `fetchForecast` are independent. Running them in parallel cuts the total wait time roughly in half compared to doing them sequentially.

**Why a custom hook (useWeather)?**
Separating data-fetching from rendering keeps components small and focused. The hook can be tested independently, and swapping the API layer (e.g. adding React Query later) only requires changing the hook.

**Why a Map for caching?**
A JavaScript Map is the simplest structure for key→value with O(1) lookup. For a project this size there's no need for Redis or a database — the in-memory approach is easy to understand and explain.
