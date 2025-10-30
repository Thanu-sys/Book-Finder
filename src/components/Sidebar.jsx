export default function Sidebar({ authors, selectedAuthors, setSelectedAuthors }) {
  const handleAuthorToggle = (author) => {
    if (author === "All Authors") {
      setSelectedAuthors([]);
      return;
    }

    if (selectedAuthors.includes(author)) {
      setSelectedAuthors(selectedAuthors.filter((a) => a !== author));
    } else {
      setSelectedAuthors([...selectedAuthors, author]);
    }
  };

  return (
    <div className="w-64 bg-gray-50 p-4 border-r border-gray-200 min-h-screen">
      <h2 className="text-lg font-semibold mb-3">Select Authors</h2>
      <div className="space-y-2">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={selectedAuthors.length === 0}
            onChange={() => handleAuthorToggle("All Authors")}
            className="mr-2"
          />
          All Authors
        </label>
        {authors.map((author, index) => (
          <label key={index} className="flex items-center">
            <input
              type="checkbox"
              checked={selectedAuthors.includes(author)}
              onChange={() => handleAuthorToggle(author)}
              className="mr-2"
            />
            {author}
          </label>
        ))}
      </div>
    </div>
  );
}
