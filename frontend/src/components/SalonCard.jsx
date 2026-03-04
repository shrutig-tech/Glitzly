import { Link } from 'react-router-dom';
import { HiStar, HiLocationMarker, HiClock } from 'react-icons/hi';

const SalonCard = ({ salon }) => {
  return (
    <Link to={`/salon/${salon._id}`} className="group block card-3d">
      <div className="card-3d-inner bg-white rounded-2xl overflow-hidden border border-gray-100/80 shadow-sm">
        {/* Image Section */}
        <div className="relative h-52 overflow-hidden img-shine">
          <img
            src={salon.coverImage || 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&q=80'}
            alt={salon.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <span className={`badge backdrop-blur-md shadow-sm ${
              salon.category === 'men' ? 'bg-blue-500/90 text-white' :
              salon.category === 'women' ? 'bg-pink-500/90 text-white' :
              'bg-purple-500/90 text-white'
            }`}>
              {salon.category === 'men' ? '👨 Men' : salon.category === 'women' ? '👩 Women' : '✨ Unisex'}
            </span>
          </div>

          {/* Rating */}
          {salon.rating > 0 && (
            <div className="absolute top-3 right-3 glass rounded-xl px-2.5 py-1.5 flex items-center space-x-1 shadow-lg">
              <HiStar className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-bold text-gray-800">{salon.rating.toFixed(1)}</span>
            </div>
          )}

          {/* Bottom fade text visible on hover */}
          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
            <span className="text-white text-sm font-medium drop-shadow-lg">View Details →</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 pb-5">
          <h3 className="font-bold text-gray-900 text-lg group-hover:text-brand-600 transition-colors duration-300 line-clamp-1">
            {salon.name}
          </h3>
          <div className="flex items-center text-gray-500 text-sm mt-2 space-x-1.5">
            <HiLocationMarker className="w-4 h-4 flex-shrink-0 text-brand-400" />
            <span className="line-clamp-1">{salon.address}, {salon.city.charAt(0).toUpperCase() + salon.city.slice(1)}</span>
          </div>
          <div className="flex items-center text-gray-500 text-sm mt-1.5 space-x-1.5">
            <HiClock className="w-4 h-4 flex-shrink-0 text-brand-400" />
            <span>{salon.openTime} - {salon.closeTime}</span>
          </div>
          {salon.totalReviews > 0 && (
            <div className="mt-3 pt-3 border-t border-gray-50">
              <div className="flex items-center justify-between">
                <p className="text-xs text-gray-400">{salon.totalReviews} reviews</p>
                <div className="flex -space-x-1">
                  {[...Array(Math.min(3, salon.totalReviews))].map((_, i) => (
                    <div key={i} className="w-5 h-5 rounded-full bg-gradient-to-br from-brand-200 to-pink-200 border-2 border-white" />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default SalonCard;
