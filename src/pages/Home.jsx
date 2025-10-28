import { useState } from "react";
import { Link } from "react-router-dom";

const Home = ({ addToFavorites }) => {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false); // new state to track if a search was made

  const fetchBooks = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch(`https://openlibrary.org/search.json?title=${query}`);
      const data = await res.json();
      setBooks(data.docs.slice(0, 20));
    } catch (err) {
      console.error("Error fetching books:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto mt-8 px-4 text-gray-200">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-3 text-indigo-400">Discover Your Next Read</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Search millions of books using the Open Library API. Explore by title, author, or keywords,
          and save your favorites for later.
        </p>
      </div>

      <div className="flex gap-2 mb-6 justify-center">
        <input
          type="text"
          placeholder="Search books by title..."
          className="flex-1 sm:w-2/3 p-3 rounded-lg border border-gray-700 bg-gray-900 text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          onClick={fetchBooks}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Search
        </button>
      </div>

      {loading && <p className="text-center text-gray-400">Loading books...</p>}

      {!loading && searched && books.length === 0 && (
        <p className="text-center text-gray-400">No books found. Try a different title.</p>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book) => (
          <Link
            to={`/book/${book.key.replace("/works/", "")}`}
            key={book.key}
            className="bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition transform hover:scale-105"
          >
            <img
              src={
                book.cover_i
                  ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                  : "https://via.placeholder.com/150x200?text=No+Cover"
              }
              alt={book.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg text-indigo-300">{book.title}</h3>
              <p className="text-sm text-gray-400">
                {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                First Published: {book.first_publish_year || "N/A"}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;
