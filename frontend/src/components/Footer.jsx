import { Link } from 'react-router-dom';
import { HiHeart } from 'react-icons/hi';

const Footer = () => {
  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Ahmedabad'];

  return (
    <footer className="relative bg-[#0a0118] text-gray-400 overflow-hidden">
      {/* Gradient blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-brand-600/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-600/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2.5 mb-5 group">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:shadow-brand-500/40 transition-shadow">
                <span className="text-white font-bold text-xl">G</span>
              </div>
              <span className="text-2xl font-bold text-white">Glitzly</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-5">
              India's #1 beauty and salon booking platform. Discover and book the best salons near you in seconds.
            </p>
            <div className="flex gap-3">
              {['Instagram', 'Twitter', 'Facebook'].map((s) => (
                <a key={s} href="#" className="w-9 h-9 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300">
                  <span className="text-xs font-medium">{s[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'Find Salons', to: '/search' },
                { label: 'List Your Salon', to: '/register?role=owner' },
                { label: 'Login', to: '/login' },
                { label: 'Sign Up', to: '/register' },
              ].map(link => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-gray-500 hover:text-brand-400 transition-colors duration-300 flex items-center gap-1.5 group">
                    <span className="w-0 group-hover:w-2 h-0.5 bg-brand-400 transition-all duration-300 rounded-full" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Top Cities */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm tracking-wider uppercase">Top Cities</h4>
            <ul className="space-y-3">
              {cities.map(city => (
                <li key={city}>
                  <Link to={`/search?city=${city.toLowerCase()}`}
                    className="text-sm text-gray-500 hover:text-brand-400 transition-colors duration-300 flex items-center gap-1.5 group">
                    <span className="w-0 group-hover:w-2 h-0.5 bg-brand-400 transition-all duration-300 rounded-full" />
                    Salons in {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm tracking-wider uppercase">Popular Services</h4>
            <ul className="space-y-3">
              {['Haircut', 'Hair Spa', 'Facial', 'Massage', 'Bridal Makeup', 'Manicure', 'Beard Trim', 'Keratin'].map(s => (
                <li key={s}>
                  <Link to="/search" className="text-sm text-gray-500 hover:text-brand-400 transition-colors duration-300 flex items-center gap-1.5 group">
                    <span className="w-0 group-hover:w-2 h-0.5 bg-brand-400 transition-all duration-300 rounded-full" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} Glitzly. All rights reserved. Made for India 🇮🇳
          </p>
          <p className="text-sm text-gray-600 flex items-center">
            Made with <HiHeart className="w-4 h-4 text-red-500 mx-1.5 animate-pulse" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
