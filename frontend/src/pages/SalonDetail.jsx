import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { salonAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ServiceCard from '../components/ServiceCard';
import ReviewSection from '../components/ReviewSection';
import { HiStar, HiLocationMarker, HiClock, HiPhone, HiMail, HiCalendar, HiCheckCircle } from 'react-icons/hi';

const SalonDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [salon, setSalon] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    fetchSalonDetails();
  }, [id]);

  const fetchSalonDetails = async () => {
    try {
      const { data } = await salonAPI.getById(id);
      setSalon(data.salon);
      setServices(data.services);
    } catch (error) {
      console.error('Error fetching salon details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (selectedService) {
      navigate(`/book/${id}/${selectedService._id}`);
    }
  };

  const categories = ['All', ...new Set(services.map(s => s.category))];

  const filteredServices = activeCategory === 'All'
    ? services
    : services.filter(s => s.category === activeCategory);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="h-72 skeleton"></div>
        <div className="max-w-7xl mx-auto px-4 py-8 space-y-4">
          <div className="h-8 skeleton rounded w-1/3"></div>
          <div className="h-4 skeleton rounded w-2/3"></div>
          <div className="h-4 skeleton rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (!salon) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">Salon not found</h2>
          <button onClick={() => navigate('/search')} className="btn-primary mt-4">
            Browse Salons
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Cover Image with parallax */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img
          src={salon.coverImage || 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200&q=80'}
          alt={salon.name}
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 max-w-7xl mx-auto">
          <div className="flex items-center space-x-2 mb-3">
            <span className={`badge backdrop-blur-md shadow-lg ${
              salon.category === 'men' ? 'bg-blue-500/90 text-white' :
              salon.category === 'women' ? 'bg-pink-500/90 text-white' :
              'bg-brand-500/90 text-white'
            }`}>
              {salon.category === 'men' ? '👨 Men' : salon.category === 'women' ? '👩 Women' : '✨ Unisex'}
            </span>
            {salon.rating > 0 && (
              <span className="badge bg-white/20 backdrop-blur-md text-white">
                <HiStar className="w-3.5 h-3.5 mr-1 text-yellow-400" /> {salon.rating.toFixed(1)} ({salon.totalReviews})
              </span>
            )}
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-white drop-shadow-lg">{salon.name}</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100/80 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-3">About</h2>
              <p className="text-gray-600 leading-relaxed">{salon.description}</p>
            </div>

            {/* Services */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Services</h2>

              {/* Category Tabs */}
              <div className="flex overflow-x-auto space-x-2 mb-4 pb-2 scrollbar-hide">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                      activeCategory === cat
                        ? 'bg-gradient-to-r from-brand-500 to-pink-500 text-white shadow-md shadow-brand-200/50'
                        : 'bg-white text-gray-600 border border-gray-200 hover:border-brand-300 hover:shadow-sm'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {filteredServices.map(service => (
                  <ServiceCard
                    key={service._id}
                    service={service}
                    selected={selectedService?._id === service._id}
                    onSelect={setSelectedService}
                  />
                ))}
              </div>

              {filteredServices.length === 0 && (
                <p className="text-gray-500 text-center py-8">No services in this category</p>
              )}
            </div>

            {/* Reviews Section */}
            <ReviewSection salonId={id} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Booking Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100/80 shadow-lg shadow-brand-100/20 sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Book Appointment</h3>

              {selectedService ? (
                <div className="mb-4 p-3 bg-brand-50 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-brand-800">{selectedService.name}</p>
                      <p className="text-sm text-brand-600">{selectedService.duration} min</p>
                    </div>
                    <p className="font-bold text-brand-700 text-lg">₹{selectedService.price}</p>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500 text-sm mb-4">
                  Select a service above to proceed with booking
                </p>
              )}

              <button
                onClick={handleBookNow}
                disabled={!selectedService}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {!user ? 'Login to Book' : selectedService ? 'Continue to Book' : 'Select a Service'}
              </button>
            </div>

            {/* Salon Info Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100/80 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Salon Info</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <HiLocationMarker className="w-5 h-5 text-brand-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-600">{salon.address}</p>
                    <p className="text-sm text-gray-600 capitalize">{salon.city}, {salon.state} - {salon.pincode}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <HiClock className="w-5 h-5 text-brand-500 flex-shrink-0" />
                  <p className="text-sm text-gray-600">{salon.openTime} - {salon.closeTime}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <HiPhone className="w-5 h-5 text-brand-500 flex-shrink-0" />
                  <a href={`tel:${salon.phone}`} className="text-sm text-brand-600 hover:underline">{salon.phone}</a>
                </div>
                {salon.email && (
                  <div className="flex items-center space-x-3">
                    <HiMail className="w-5 h-5 text-brand-500 flex-shrink-0" />
                    <a href={`mailto:${salon.email}`} className="text-sm text-brand-600 hover:underline">{salon.email}</a>
                  </div>
                )}
                <div className="flex items-start space-x-3">
                  <HiCalendar className="w-5 h-5 text-brand-500 mt-0.5 flex-shrink-0" />
                  <div className="flex flex-wrap gap-1">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                      const fullDay = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][i];
                      const isOpen = salon.daysOpen?.includes(fullDay);
                      return (
                        <span key={day} className={`text-xs px-2 py-1 rounded ${isOpen ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
                          {day}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              {salon.facilities?.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-sm font-medium text-gray-700 mb-2">Facilities</p>
                  <div className="flex flex-wrap gap-2">
                    {salon.facilities.map((f, i) => (
                      <span key={i} className="badge bg-gray-100 text-gray-600">
                        <HiCheckCircle className="w-3 h-3 mr-1 text-green-500" /> {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalonDetail;
