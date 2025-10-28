import { useState } from "react";
import { Link } from "react-router-dom";

const Favorites = () => {
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  const handleRemove = (key) => {
    const updated = favorites.filter((book) => book.key !== key);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-gray-200 p-6">
      <h1 className="text-3xl font-bold mb-6 text-indigo-400">Your Favorite Books</h1>

      {favorites.length === 0 ? (
        <p className="text-gray-400">No favorites added yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favorites.map((book) => (
            <div
              key={book.key}
              className="bg-gray-900 p-4 rounded-lg shadow-lg hover:shadow-indigo-700/20 hover:scale-[1.02] transition"
            >
              <Link to={`/book/${book.key.replace("/works/", "")}`}>
                <img
                  src={
                    book.cover_i
                      ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                      : book.covers
                      ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-M.jpg`
                      : "https://via.placeholder.com/150x200?text=No+Cover"
                  }
                  alt={book.title}
                  className="w-full h-64 object-cover rounded-md mb-2"
                />
                <h2 className="text-lg font-semibold hover:text-indigo-400 transition">
                  {book.title}
                </h2>
              </Link>

              <p className="text-sm text-gray-400 mb-3">
                {book.author_name?.[0] || "Unknown Author"}
              </p>

             
              <button
                onClick={() => handleRemove(book.key)}
                className="bg-red-600 hover:bg-red-700 px-4 py-1 rounded-md text-white text-sm"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
