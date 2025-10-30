import React from "react";

export default function BookCard({ title, author, year, coverId }) {
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : "https://via.placeholder.com/150x220?text=No+Cover";

  return (
    <div className="bg-gray-50 rounded-2xl shadow-md p-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <img
        src={coverUrl}
        alt={title}
        className="w-full h-60 object-cover rounded-lg mb-4"
      />
      <h2 className="font-semibold text-lg text-gray-800">{title}</h2>
      <p className="text-gray-600 text-sm">{author}</p>
      <p className="text-gray-500 text-xs mt-1">📅 {year || "N/A"}</p>
    </div>
  );
}
