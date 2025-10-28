import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

const BookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchBookDetails = async () => {
      try {
        const res = await fetch(`https://openlibrary.org/works/${id}.json`);
        const data = await res.json();
        setBook(data);
      } catch (err) {
        console.error("Error fetching book details:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookDetails();
  }, [id]);

  useEffect(() => {
    if (book) {
      const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
      const exists = favorites.some((b) => b.key === book.key);
      setIsFavorite(exists);
    }
  }, [book]);

  const handleAddToFavorites = () => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    if (!favorites.some((b) => b.key === book.key)) {
      favorites.push({
        key: book.key,
        title: book.title,
        covers: book.covers,
        first_publish_date: book.first_publish_date,
      });
      localStorage.setItem("favorites", JSON.stringify(favorites));
      setIsFavorite(true);
    }
  };

  if (loading)
    return <p className="text-center text-gray-400 mt-10">Loading details...</p>;

  if (!book)
    return <p className="text-center text-red-500 mt-10">Book details not found.</p>;

  return (
    <div className="max-w-4xl mx-auto mt-10 px-4 text-gray-200">
      <Link
        to="/"
        className="inline-block mb-6 text-indigo-400 hover:text-indigo-300 transition"
      >
        ← Back to Home
      </Link>

      <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-6 flex flex-col sm:flex-row gap-6">
        <img
          src={
            book.covers
              ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`
              : "https://via.placeholder.com/200x300?text=No+Cover"
          }
          alt={book.title}
          className="w-full sm:w-1/3 h-auto rounded-lg object-cover shadow-md"
        />

        <div className="flex-1">
          <h2 className="text-3xl font-bold text-indigo-400 mb-2">
            {book.title}
          </h2>

          <p className="text-sm text-gray-400 mb-4 italic">
            {book.description
              ? typeof book.description === "string"
                ? book.description
                : book.description.value
              : "No description available."}
          </p>

          {book.subjects && (
            <div className="mt-4">
              <h3 className="font-semibold text-gray-300 mb-2">Subjects:</h3>
              <div className="flex flex-wrap gap-2">
                {book.subjects.slice(0, 10).map((subj, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-indigo-800/40 text-indigo-300 text-sm rounded-full border border-indigo-700"
                  >
                    {subj}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 text-sm text-gray-400">
            <p>📅 First Published: {book.first_publish_date || "N/A"}</p>
            <p>👤 Authors: {book.authors ? book.authors.length : "N/A"}</p>
          </div>

          
          <button
            onClick={handleAddToFavorites}
            disabled={isFavorite}
            className={`mt-6 px-5 py-2 rounded-lg font-medium transition ${
              isFavorite
                ? "bg-green-700 cursor-not-allowed text-white"
                : "bg-indigo-600 hover:bg-indigo-700 text-white"
            }`}
          >
            {isFavorite ? "Added to Favorites" : "Add to Favorites"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
