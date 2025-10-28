const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-black text-gray-100 flex flex-col items-center justify-center px-6 py-16">
      <div className="max-w-3xl text-center">
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500 mb-6 drop-shadow-lg">
           About Book Finder
        </h2>

        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          <span className="font-semibold text-indigo-400">Book Finder</span> is a
          sleek and intuitive web application designed to help curious readers like{" "}
          <span className="text-purple-400 font-medium">Alex</span> — a college student — 
          easily search and discover their next favorite read. Whether you're looking 
          for timeless classics, modern bestsellers, or academic references, Book Finder 
          connects you to a world of knowledge through the{" "}
          <span className="font-semibold text-indigo-400">Open Library API</span>.
        </p>

        <p className="text-gray-400 text-base leading-relaxed mb-6">
          With a clean interface and fast search functionality, you can explore millions 
          of books instantly, view author details, and even build your own personal 
          collection by adding titles to your favorites list. It’s built for readers 
          who love discovering new stories and ideas — anytime, anywhere.
        </p>

        <p className="text-gray-400 text-base leading-relaxed mb-8">
          The app is built using modern technologies like{" "}
          <span className="text-indigo-400 font-semibold">React.js</span> for dynamic 
          UI and <span className="text-indigo-400 font-semibold">Tailwind CSS</span> 
          for beautiful, responsive design — ensuring a seamless experience on any device.
        </p>

        <div className="border-t border-gray-700 pt-6 text-sm text-gray-500">
          <p> Created as a student-friendly project to make book discovery simple and enjoyable.</p>
          <p className="mt-1">Version 1.0.0 • Powered by Open Library API</p>
        </div>
      </div>
    </div>
  );
};

export default About;
