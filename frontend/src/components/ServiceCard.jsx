import { HiClock } from 'react-icons/hi';

const ServiceCard = ({ service, onSelect, selected = false, showBookBtn = true }) => {
  const categoryIcons = {
    'Hair': '💇',
    'Skin': '✨',
    'Nails': '💅',
    'Spa': '🧖',
    'Makeup': '💄',
    'Beard': '🧔',
    'Massage': '💆',
    'Waxing': '🌸',
    'Facial': '🧴',
    'Other': '⭐',
  };

  return (
    <div className={`p-5 rounded-2xl border-2 transition-all duration-300 group cursor-pointer ${
      selected 
        ? 'border-brand-400 bg-gradient-to-r from-brand-50 to-pink-50 shadow-md shadow-brand-100/30' 
        : 'border-gray-100 hover:border-brand-200 bg-white hover:shadow-md hover:shadow-brand-50/50 hover:-translate-y-0.5'
    }`}
    onClick={() => onSelect && onSelect(service)}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2.5">
            <span className="text-xl w-9 h-9 bg-gray-50 group-hover:bg-brand-50 rounded-xl flex items-center justify-center transition-colors">
              {categoryIcons[service.category] || '⭐'}
            </span>
            <h4 className="font-bold text-gray-900">{service.name}</h4>
          </div>
          {service.description && (
            <p className="text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed">{service.description}</p>
          )}
          <div className="flex items-center space-x-3 mt-3">
            <span className="text-brand-600 font-bold text-lg">₹{service.price}</span>
            <span className="flex items-center text-gray-400 text-sm">
              <HiClock className="w-3.5 h-3.5 mr-1" />
              {service.duration} min
            </span>
            <span className={`badge text-xs ${
              service.gender === 'men' ? 'bg-blue-50 text-blue-600 border border-blue-100' :
              service.gender === 'women' ? 'bg-pink-50 text-pink-600 border border-pink-100' :
              'bg-gray-50 text-gray-600 border border-gray-100'
            }`}>
              {service.gender}
            </span>
          </div>
        </div>
        {showBookBtn && onSelect && (
          <button
            onClick={(e) => { e.stopPropagation(); onSelect(service); }}
            className={`ml-4 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
              selected
                ? 'bg-gradient-to-r from-brand-500 to-pink-500 text-white shadow-lg shadow-brand-200/50'
                : 'bg-brand-50 text-brand-600 hover:bg-brand-100 hover:shadow-md'
            }`}
          >
            {selected ? '✓ Selected' : 'Select'}
          </button>
        )}
      </div>
    </div>
  );
};

export default ServiceCard;
