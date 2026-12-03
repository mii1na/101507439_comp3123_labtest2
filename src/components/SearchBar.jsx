import { useState } from 'react';

function SearchBar({ onSearch }) {
  const [city, setCity] = useState('');

  function handleSearch(event) {
    event.preventDefault();

    if (city.trim()) {
      onSearch(city.trim());
    }
  }

  return (
    <form onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={event => setCity(event.target.value)}
      />

      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;