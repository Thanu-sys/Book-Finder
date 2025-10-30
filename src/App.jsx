import React, { useState } from "react";
import { motion } from "framer-motion";
import SearchBar from "./components/SearchBar";
import BookCard from "./components/BookCard";

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);

  const handleSearch = async () => {
    if (!query.trim()) return;
    const res = await fetch(`https://openlibrary.org/search.json?title=${query}`);
    const data = await res.json();
    setBooks(data.docs.slice(0, 12));
  };

  return (
    <div className="min-h-screen bg-white p-6 text-gray-900">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-extrabold text-center text-gray-800 mb-8"
      >
        📚 Book Finder
      </motion.h1>

      <SearchBar query={query} setQuery={setQuery} onSearch={handleSearch} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
      >
        {books.map((book, i) => (
          <motion.div
            key={book.key || i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <BookCard
              title={book.title}
              author={book.author_name?.[0] || "Unknown Author"}
              year={book.first_publish_year}
              coverId={book.cover_i}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
