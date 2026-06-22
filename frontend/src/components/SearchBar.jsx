// components/SearchBar.jsx
// Controlled input + button. Handles Enter key so the UX feels natural.
// We lift the search action up to App via the onSearch prop.

import { useState } from 'react';

function SearchBar({ onSearch, loading }) {
  const [city, setCity] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="search-input"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        disabled={loading}
        aria-label="City name"
      />
      <button
        type="submit"
        className="search-btn"
        disabled={loading || !city.trim()}
      >
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
}

export default SearchBar;
