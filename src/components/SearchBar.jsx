import React from "react";

export default function SearchBar({ query, setQuery, onSearch }) {
  const handleKeyPress = (e) => {
    if (e.key === "Enter") onSearch();
  };

  return (
    <div className="flex justify-center">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Search for a book..."
        className="border border-gray-300 rounded-l-lg p-3 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        onClick={onSearch}
        className="bg-blue-600 text-white px-4 rounded-r-lg hover:bg-blue-700"
      >
        Search
      </button>
    </div>
  );
}
