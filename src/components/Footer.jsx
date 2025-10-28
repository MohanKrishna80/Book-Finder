import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-gray-900 via-indigo-950 to-gray-900 text-gray-300 py-8 mt-o.5 border-t border-gray-800 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
            📚 Book Finder
          </h3>
          <p className="text-sm text-gray-400 mt-1">
            Discover books that <span className="text-indigo-400">inspire</span> and{" "}
            <span className="text-purple-400">educate</span>.
          </p>
        </div>

     
        <div className="flex space-x-6 text-sm">
          <Link
            to="/"
            className="hover:text-indigo-400 transition duration-300"
          >
            Home
          </Link>
          <Link
            to="/favorites"
            className="hover:text-indigo-400 transition duration-300"
          >
            Favorites
          </Link>
          <Link
            to="/about"
            className="hover:text-indigo-400 transition duration-300"
          >
            About
          </Link>
        </div>

       
        <div className="text-xs text-gray-400 text-center md:text-right">
          © {year}{" "}
          <span className="font-semibold text-indigo-400">Book Finder</span>. Built by{" "}
          <span className="font-semibold text-purple-400">Mohan Krishna</span>.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
