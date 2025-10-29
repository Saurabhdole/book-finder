import React from "react";

const BookCard = ({ book }) => {
  const coverId = book.cover_i;
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : "https://via.placeholder.com/150x200?text=No+Cover";

  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden w-48 sm:w-56 m-2 hover:shadow-lg transition">
      <img src={coverUrl} alt={book.title} className="h-60 w-full object-cover" />
      <div className="p-3">
        <h3 className="font-semibold text-gray-800 text-sm">{book.title}</h3>
        <p className="text-gray-600 text-xs">
          {book.author_name ? book.author_name[0] : "Unknown Author"}
        </p>
        {book.first_publish_year && (
          <p className="text-gray-500 text-xs">
            Published: {book.first_publish_year}
          </p>
        )}
      </div>
    </div>
  );
};

export default BookCard;
