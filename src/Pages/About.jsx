export const About = () => {
  return (
    <section className="min-h-screen bg-gray-900 text-white flex items-center justify-center px-6 py-16">
      <div className="max-w-4xl text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-red-500 mb-6">
          About MoviePrapti
        </h1>
        <p className="text-gray-300 text-lg leading-relaxed mb-8">
          Welcome to <span className="text-red-500 font-semibold">MoviePrapti</span> — 
          your ultimate destination for movies, shows, and entertainment.
          We bring you the latest releases, top-rated classics, and hidden gems,
          all in one place. Whether you’re a fan of action, drama, comedy, or thrillers, 
          MoviePrapti has something for everyone.
        </p>
        <p className="text-gray-400 leading-relaxed">
          Our mission is simple: to make movie discovery easy and enjoyable for all.
          Explore trending titles, read reviews, and dive deep into the world of cinema — 
          right from your device. Join our growing community of film lovers today!
        </p>

        <div className="mt-10">
          <a
            href="/movie"
            className="bg-red-600 hover:bg-red-700 transition px-6 py-3 rounded-full text-lg font-semibold shadow-md"
          >
            Explore Movies 🎥
          </a>
        </div>
      </div>
    </section>
  );
};
