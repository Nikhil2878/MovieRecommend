export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-red-500 mb-3">🎬 MoviePrapti</h2>
          <p className="text-sm text-gray-400">
            Stream your favorite movies and shows anywhere, anytime.  
            Enjoy endless entertainment with MoviePrapti.
          </p>
        </div>
    
    
        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-red-500 transition">Home</a></li>
            <li><a href="/about" className="hover:text-red-500 transition">About</a></li>
            <li><a href="/movie" className="hover:text-red-500 transition">Movies</a></li>
            <li><a href="/contact" className="hover:text-red-500 transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          <ul className="space-y-2 text-gray-400">
            <li>📍 Gwalior, Madhya Pradesh, India</li>
            <li>📧 support@MoviePrapti.com</li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-10"></div>

      {/* Bottom Section */}
      <div className="text-center text-gray-500 text-sm mt-6">
        © {new Date().getFullYear()} <span className="text-red-500 font-semibold">MoviePrapti(Developed By Nikhil Rawat)</span>.  
        All Rights Reserved.
      </div>
    </footer>
  );
};
