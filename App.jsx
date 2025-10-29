import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import BookCard from "./components/BookCard";

const App = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchBooks = async (title) => {
    setLoading(true);
    setError("");
    setBooks([]);

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(title)}`
      );
      if (!response.ok) throw new Error("Network response error");
      const data = await response.json();

      if (data.docs && data.docs.length > 0) {
        setBooks(data.docs.slice(0, 20)); // limit results
      } else {
        setError("No books found. Try another title.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <header className="bg-blue-700 text-white text-center py-6 shadow-lg">
        <h1 className="text-3xl font-bold">📚 Book Finder</h1>
        <p className="text-sm mt-2">
          Search for your favorite books by title using Open Library API
        </p>
      </header>

      <SearchBar onSearch={fetchBooks} />

      {loading && (
        <p className="text-center text-gray-700 mt-6 text-lg">Loading...</p>
      )}
      {error && <p className="text-center text-red-500 mt-6">{error}</p>}

      <div className="flex flex-wrap justify-center mt-8">
        {books.map((book) => (
          <BookCard key={`${book.key}-${book.cover_i}`} book={book} />
        ))}
      </div>

      <footer className="text-center text-gray-600 py-6 mt-10 text-sm">
        Built by Alex with ❤️ | Powered by Open Library API
      </footer>
    </div>
  );
};

export default App;
