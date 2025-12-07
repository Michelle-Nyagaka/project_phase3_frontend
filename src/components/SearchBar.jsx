import React from "react";

export default function SearchBar({ query, setQuery }) {
  return (
    <input
      className="search-bar"
      type="text"
      placeholder="Search meals..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}
