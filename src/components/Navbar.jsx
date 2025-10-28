import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-indigo-950 to-gray-900 text-gray-100 shadow-lg sticky top-0 z-50 backdrop-blur-md bg-opacity-90">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link
          to="/"
          className="text-2xl font-bold flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500 hover:from-purple-400 hover:to-indigo-400 transition-all duration-300"
          onClick={() => setIsOpen(false)}
        >
          📚 <span>Book Finder</span>
        </Link>
    
        <div className="hidden md:flex space-x-8 text-gray-300">
          <Link
            to="/"
            className="hover:text-indigo-400 transition-all duration-200 font-medium"
          >
            Home
          </Link>
          <Link
            to="/favorites"
            className="hover:text-indigo-400 transition-all duration-200 font-medium"
          >
            Favorites
          </Link>
          <Link
            to="/about"
            className="hover:text-indigo-400 transition-all duration-200 font-medium"
          >
            About
          </Link>
        </div>

        <button
          className="md:hidden text-2xl text-indigo-300 hover:text-indigo-400 transition"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✖️" : "☰"}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-gray-900/90 backdrop-blur-md border-t border-gray-800 px-4 pb-4 space-y-3 text-center">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block text-gray-300 hover:text-indigo-400 transition"
          >
            Home
          </Link>
          <Link
            to="/favorites"
            onClick={() => setIsOpen(false)}
            className="block text-gray-300 hover:text-indigo-400 transition"
          >
            Favorites
          </Link>
          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            className="block text-gray-300 hover:text-indigo-400 transition"
          >
            About
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
