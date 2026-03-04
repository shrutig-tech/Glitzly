import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { salonAPI } from '../services/api';
import SalonCard from '../components/SalonCard';
import { HiSearch, HiLocationMarker, HiSparkles, HiStar, HiEmojiHappy, HiArrowRight } from 'react-icons/hi';

const INDIAN_CITIES = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai',
  'Pune', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Lucknow',
  'Chandigarh', 'Indore', 'Nagpur', 'Kochi', 'Goa',
  'Coimbatore', 'Surat', 'Bhopal', 'Noida', 'Gurgaon',
];

const CATEGORIES = [
  { name: 'Hair Salon', icon: '💇', search: 'hair', img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&q=80', color: 'from-violet-500 to-purple-600' },
  { name: 'Spa & Massage', icon: '🧖', search: 'spa', img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&q=80', color: 'from-teal-400 to-emerald-500' },
  { name: 'Nail Studio', icon: '💅', search: 'nails', img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80', color: 'from-pink-400 to-rose-500' },
  { name: 'Makeup Artist', icon: '💄', search: 'makeup', img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&q=80', color: 'from-amber-400 to-orange-500' },
  { name: "Men's Grooming", icon: '🧔', search: 'men', img: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&q=80', color: 'from-blue-500 to-indigo-600' },
  { name: 'Bridal Studio', icon: '👰', search: 'bridal', img: 'https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=400&q=80', color: 'from-red-400 to-pink-500' },
  { name: 'Skin Care', icon: '✨', search: 'skin', img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&q=80', color: 'from-cyan-400 to-sky-500' },
  { name: 'Waxing', icon: '🌸', search: 'waxing', img: 'https://images.unsplash.com/photo-1519824145371-296894a0daa9?w=400&q=80', color: 'from-fuchsia-400 to-purple-500' },
];

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80',
  'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80',
  'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=600&q=80',
  'https://images.unsplash.com/photo-1633681122611-3e5e3c1b792d?w=600&q=80',
];

const TESTIMONIALS = [
  { name: 'Priya Sharma', city: 'Mumbai', text: 'Glitzly made finding a salon so easy! Got an amazing hair makeover at half the time I usually spend searching.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', rating: 5 },
  { name: 'Ananya Reddy', city: 'Hyderabad', text: 'The bridal package I booked through Glitzly was perfect. The salon was professional and the experience was wonderful.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80', rating: 5 },
  { name: 'Rahul Verma', city: 'Delhi', text: "Finally a platform that understands men's grooming too! Booked a great barber in minutes. Highly recommend.", avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', rating: 4 },
];

const STATS = [
  { label: 'Salons Listed', value: '2,500+' },
  { label: 'Happy Customers', value: '50,000+' },
  { label: 'Cities Covered', value: '20+' },
  { label: 'Bookings Done', value: '1,00,000+' },
];

const useReveal = () => {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible'); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return ref;
};

const RevealSection = ({ children, className = '', delay = 0 }) => {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
};

const Home = () => {
  const [search, setSearch] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [featuredSalons, setFeaturedSalons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeHeroImg, setActiveHeroImg] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFeaturedSalons();
    const interval = setInterval(() => {
      setActiveHeroImg(prev => (prev + 1) % HERO_IMAGES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const fetchFeaturedSalons = async () => {
    try {
      const { data } = await salonAPI.getFeatured();
      setFeaturedSalons(data);
    } catch (error) {
      console.error('Error fetching featured salons:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (selectedCity) params.set('city', selectedCity.toLowerCase());
    navigate(`/search?${params.toString()}`);
  };

  return (
    <div className="min-h-screen overflow-hidden">
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[92vh] flex items-center bg-[#0a0118] overflow-hidden">
        {/* Animated gradient blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[120px] animate-blob" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-pink-600/20 rounded-full blur-[120px] animate-blob" style={{ animationDelay: '2s' }} />
          <div className="absolute top-[40%] left-[50%] w-[300px] h-[300px] bg-indigo-500/20 rounded-full blur-[100px] animate-blob" style={{ animationDelay: '4s' }} />
        </div>

        <div className="noise-overlay absolute inset-0 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Text */}
            <div className="animate-slideInLeft">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-sm text-gray-300">India's #1 Beauty Booking Platform</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-[1.1] tracking-tight">
                Book Your
                <br />
                <span className="gradient-text">Perfect Look</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-lg leading-relaxed">
                Discover top-rated salons, spas & wellness centres across 20+ Indian cities. Book in seconds, look stunning always.
              </p>

              {/* Search Bar */}
              <form onSubmit={handleSearch} className="glass-dark rounded-2xl p-2 flex flex-col md:flex-row gap-2 max-w-xl shadow-2xl shadow-purple-500/10">
                <div className="flex items-center flex-1 px-4 py-3 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                  <HiSearch className="w-5 h-5 text-gray-400 mr-3" />
                  <input type="text" placeholder="Search salons, services..." value={search} onChange={(e) => setSearch(e.target.value)}
                    className="bg-transparent w-full outline-none text-white placeholder-gray-500" />
                </div>
                <div className="flex items-center px-4 py-3 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors min-w-[160px]">
                  <HiLocationMarker className="w-5 h-5 text-gray-400 mr-2" />
                  <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}
                    className="bg-transparent w-full outline-none text-white cursor-pointer [&>option]:text-gray-900">
                    <option value="">All Cities</option>
                    {INDIAN_CITIES.map(city => <option key={city} value={city}>{city}</option>)}
                  </select>
                </div>
                <button type="submit" className="bg-gradient-to-r from-brand-500 to-pink-500 text-white px-8 py-3.5 rounded-xl font-semibold hover:from-brand-600 hover:to-pink-600 transition-all shadow-lg shadow-brand-500/25 active:scale-[0.97] whitespace-nowrap">
                  Search
                </button>
              </form>

              {/* Popular Cities */}
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="text-gray-500 text-sm">Popular:</span>
                {['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Pune'].map(city => (
                  <button key={city} onClick={() => navigate(`/search?city=${city.toLowerCase()}`)}
                    className="text-sm text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 px-3.5 py-1.5 rounded-full transition-all border border-white/5 hover:border-white/15">
                    {city}
                  </button>
                ))}
              </div>
            </div>

            {/* Right - Hero Image Collage with 3D perspective */}
            <div className="hidden lg:block animate-slideInRight">
              <div className="relative" style={{ perspective: '1200px' }}>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-purple-500/20" style={{ transform: 'rotateY(-5deg) rotateX(2deg)' }}>
                  {HERO_IMAGES.map((img, i) => (
                    <img key={i} src={img} alt="Salon"
                      className={`w-full h-[480px] object-cover transition-opacity duration-1000 ${i === activeHeroImg ? 'opacity-100' : 'opacity-0 absolute inset-0'}`} />
                  ))}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {HERO_IMAGES.map((_, i) => (
                      <div key={i} className={`w-2 h-2 rounded-full transition-all duration-500 ${i === activeHeroImg ? 'w-6 bg-white' : 'bg-white/40'}`} />
                    ))}
                  </div>
                </div>

                {/* Floating cards */}
                <div className="absolute -left-8 top-12 glass rounded-2xl p-4 shadow-xl animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center">
                      <HiStar className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-800">4.9 Rating</p>
                      <p className="text-xs text-gray-500">2,500+ salons</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -right-6 bottom-20 glass rounded-2xl p-4 shadow-xl animate-float" style={{ animationDelay: '2s' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                      <HiEmojiHappy className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-800">50K+ Happy</p>
                      <p className="text-xs text-gray-500">Customers</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full border-4 border-purple-500/20 animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 80L48 72C96 64 192 48 288 40C384 32 480 32 576 36C672 40 768 48 864 52C960 56 1056 56 1152 50C1248 44 1344 32 1392 26L1440 20V80H0Z" fill="#fafafa"/>
          </svg>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="relative -mt-1 bg-[#fafafa]">
        <div className="max-w-6xl mx-auto px-4">
          <RevealSection>
            <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 p-6 md:p-0 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-gray-100">
              {STATS.map((stat, i) => (
                <div key={i} className="text-center py-6 md:py-8">
                  <p className="text-2xl md:text-3xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-14">
              <span className="text-sm font-semibold text-brand-600 tracking-wider uppercase">Explore Services</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mt-2">Browse by Category</h2>
              <p className="text-gray-500 mt-3 max-w-md mx-auto">From quick trims to bridal makeovers — find every beauty service you need</p>
            </div>
          </RevealSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {CATEGORIES.map((cat, i) => (
              <RevealSection key={cat.name} delay={i * 80}>
                <button onClick={() => navigate(`/search?search=${cat.search}`)}
                  className="group relative w-full h-52 md:h-60 rounded-2xl overflow-hidden cursor-pointer card-3d">
                  <div className="card-3d-inner w-full h-full">
                    <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} opacity-60 group-hover:opacity-70 transition-opacity duration-500`} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
                      <span className="text-4xl mb-2 drop-shadow-lg transform group-hover:scale-110 transition-transform duration-300">{cat.icon}</span>
                      <span className="font-semibold text-lg drop-shadow-md">{cat.name}</span>
                    </div>
                  </div>
                </button>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED SALONS ===== */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-pink-50 rounded-full blur-3xl opacity-50 translate-y-1/3 -translate-x-1/3" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <RevealSection>
            <div className="flex items-end justify-between mb-12">
              <div>
                <span className="text-sm font-semibold text-brand-600 tracking-wider uppercase">Handpicked For You</span>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mt-2">Top Rated Salons</h2>
                <p className="text-gray-500 mt-3">Loved by thousands of happy customers across India</p>
              </div>
              <button onClick={() => navigate('/search')}
                className="hidden md:flex items-center gap-2 text-brand-600 font-semibold hover:gap-3 transition-all group">
                View All <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </RevealSection>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="rounded-2xl overflow-hidden bg-white border border-gray-100">
                  <div className="h-52 skeleton" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 skeleton rounded-lg w-3/4" />
                    <div className="h-4 skeleton rounded-lg w-full" />
                    <div className="h-4 skeleton rounded-lg w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredSalons.map((salon, i) => (
                <RevealSection key={salon._id} delay={i * 100}>
                  <SalonCard salon={salon} />
                </RevealSection>
              ))}
            </div>
          )}

          <div className="text-center mt-10 md:hidden">
            <button onClick={() => navigate('/search')} className="btn-secondary inline-flex items-center gap-2">
              View All Salons <HiArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-16">
              <span className="text-sm font-semibold text-brand-600 tracking-wider uppercase">Simple Process</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mt-2">How Glitzly Works</h2>
              <p className="text-gray-500 mt-3">Book your appointment in just 3 easy steps</p>
            </div>
          </RevealSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
            <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-brand-200 via-pink-200 to-brand-200" />
            {[
              { step: '01', title: 'Search & Discover', description: 'Browse top-rated salons in your city. Filter by services, ratings, price and availability.', icon: <HiSearch className="w-7 h-7" />, gradient: 'from-brand-500 to-indigo-500', img: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=300&q=80' },
              { step: '02', title: 'Choose & Book', description: 'Select your preferred service, pick a date and time slot. Book instantly in seconds.', icon: <HiSparkles className="w-7 h-7" />, gradient: 'from-pink-500 to-rose-500', img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300&q=80' },
              { step: '03', title: 'Pay & Enjoy', description: 'Pay securely via Razorpay. Walk in at your booked time and enjoy your pamper session!', icon: <HiEmojiHappy className="w-7 h-7" />, gradient: 'from-amber-500 to-orange-500', img: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=300&q=80' },
            ].map((item, idx) => (
              <RevealSection key={item.step} delay={idx * 150}>
                <div className="relative bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-brand-100/30 transition-all duration-500 group hover:-translate-y-2">
                  <div className={`w-14 h-14 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg relative z-10 group-hover:scale-110 transition-transform duration-300`}>
                    {item.icon}
                  </div>
                  <span className="text-xs font-bold text-brand-400 tracking-widest uppercase">Step {item.step}</span>
                  <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{item.description}</p>
                  <div className="mt-5 rounded-xl overflow-hidden h-32 img-shine">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 bg-gradient-to-br from-brand-50 via-white to-pink-50 relative overflow-hidden">
        <div className="absolute top-10 left-10 w-20 h-20 bg-brand-100 rounded-full opacity-50 animate-float" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-pink-100 rounded-full opacity-50 animate-float" style={{ animationDelay: '3s' }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <RevealSection>
            <div className="text-center mb-14">
              <span className="text-sm font-semibold text-brand-600 tracking-wider uppercase">What People Say</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mt-2">Loved by Thousands</h2>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <RevealSection key={idx} delay={idx * 120}>
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white shadow-lg shadow-gray-100/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <HiStar key={i} className={`w-5 h-5 ${i < t.rating ? 'text-yellow-400' : 'text-gray-200'}`} />
                    ))}
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-6 italic">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <img src={t.avatar} alt={t.name} className="w-11 h-11 rounded-full object-cover ring-2 ring-brand-100" />
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{t.name}</p>
                      <p className="text-xs text-gray-400">{t.city}</p>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-24 relative overflow-hidden bg-[#0a0118]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-pink-500/20 rounded-full blur-[100px]" />
        </div>
        <div className="noise-overlay absolute inset-0 pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <RevealSection>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/10 px-4 py-2 rounded-full mb-6">
              <span className="text-sm text-gray-300">💈 For Salon Owners</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
              Own a Salon?<br />
              <span className="gradient-text">Grow it with Glitzly</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Join 2,500+ salon owners across India. Get more bookings, manage appointments seamlessly, and grow your business — completely free.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => navigate('/register?role=owner')}
                className="bg-gradient-to-r from-brand-500 to-pink-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-brand-600 hover:to-pink-600 transition-all shadow-xl shadow-brand-500/25 active:scale-[0.97]">
                Register Your Salon — Free
              </button>
              <button onClick={() => navigate('/search')}
                className="border border-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition-all">
                Explore Platform
              </button>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
};

export default Home;
