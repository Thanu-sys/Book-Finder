import React from "react";
import { motion } from "framer-motion";

export default function BookCard({ title, author, year, coverId }) {
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : "https://via.placeholder.com/150x220?text=No+Cover";

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white rounded-2xl shadow-sm hover:shadow-lg p-4 cursor-pointer transition-all duration-300 border border-gray-100"
    >
      <img
        src={coverUrl}
        alt={title}
        className="w-full h-60 object-cover rounded-lg mb-3"
      />
      <h2 className="font-semibold text-lg text-gray-800 line-clamp-2">{title}</h2>
      <p className="text-gray-600 text-sm mt-1">{author}</p>
      <p className="text-gray-400 text-xs mt-2">📅 {year || "N/A"}</p>
    </motion.div>
  );
}
