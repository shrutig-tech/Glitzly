import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { salonAPI } from '../services/api';
import SalonCard from '../components/SalonCard';
import { HiSearch, HiLocationMarker, HiFilter, HiX } from 'react-icons/hi';

const INDIAN_CITIES = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai',
  'Pune', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Lucknow',
  'Chandigarh', 'Indore', 'Nagpur', 'Kochi', 'Goa',
  'Coimbatore', 'Surat', 'Bhopal', 'Noida', 'Gurgaon',
];

const SearchResults = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [salons, setSalons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [city, setCity] = useState(searchParams.get('city') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSalons();
  }, [searchParams, page]);

  const fetchSalons = async () => {
    setLoading(true);
    try {
      const params = {
        search: searchParams.get('search') || '',
        city: searchParams.get('city') || '',
        category: searchParams.get('category') || '',
        page,
        limit: 12,
      };
      const { data } = await salonAPI.getAll(params);
      setSalons(data.salons);
      setTotal(data.total);
      setPages(data.pages);
    } catch (error) {
      console.error('Error fetching salons:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (city) params.set('city', city.toLowerCase());
    if (category) params.set('category', category);
    setSearchParams(params);
    setPage(1);
  };

  const clearFilters = () => {
    setSearch('');
    setCity('');
    setCategory('');
    setSearchParams({});
    setPage(1);
  };

  const hasFilters = searchParams.get('search') || searchParams.get('city') || searchParams.get('category');

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Search Header */}
      <div className="bg-white/80 backdrop-blur-xl border-b border-gray-100/80 py-6 sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-3">
            <div className="flex items-center flex-1 px-4 py-3.5 bg-gray-50/80 rounded-xl border border-gray-200 focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100/50 transition-all duration-300">
              <HiSearch className="w-5 h-5 text-gray-400 mr-2" />
              <input
                type="text"
                placeholder="Search salons, services..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent w-full outline-none text-gray-700"
              />
            </div>
            <div className="flex items-center px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus-within:border-brand-400 min-w-[180px]">
              <HiLocationMarker className="w-5 h-5 text-gray-400 mr-2" />
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="bg-transparent w-full outline-none text-gray-700 cursor-pointer"
              >
                <option value="">All Cities</option>
                {INDIAN_CITIES.map(c => (
                  <option key={c} value={c.toLowerCase()}>{c}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 min-w-[160px]">
              <HiFilter className="w-5 h-5 text-gray-400 mr-2" />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="bg-transparent w-full outline-none text-gray-700 cursor-pointer"
              >
                <option value="">All Types</option>
                <option value="unisex">✨ Unisex</option>
                <option value="men">👨 Men</option>
                <option value="women">👩 Women</option>
              </select>
            </div>
            <button type="submit" className="btn-primary !rounded-xl">
              Search
            </button>
          </form>

          {hasFilters && (
            <div className="flex items-center mt-4 space-x-2">
              <span className="text-sm text-gray-500">Filters:</span>
              {searchParams.get('search') && (
                <span className="badge bg-brand-100 text-brand-700">
                  "{searchParams.get('search')}"
                </span>
              )}
              {searchParams.get('city') && (
                <span className="badge bg-brand-100 text-brand-700 capitalize">
                  📍 {searchParams.get('city')}
                </span>
              )}
              {searchParams.get('category') && (
                <span className="badge bg-brand-100 text-brand-700 capitalize">
                  {searchParams.get('category')}
                </span>
              )}
              <button onClick={clearFilters} className="text-sm text-red-500 hover:text-red-600 flex items-center">
                <HiX className="w-4 h-4 mr-1" /> Clear all
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            {loading ? 'Searching...' : `${total} salon${total !== 1 ? 's' : ''} found`}
          </h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="card overflow-hidden">
                <div className="h-48 skeleton"></div>
                <div className="p-4 space-y-3">
                  <div className="h-5 skeleton rounded w-3/4"></div>
                  <div className="h-4 skeleton rounded w-full"></div>
                  <div className="h-4 skeleton rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : salons.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {salons.map(salon => (
                <SalonCard key={salon._id} salon={salon} />
              ))}
            </div>

            {/* Pagination */}
            {pages > 1 && (
              <div className="flex justify-center mt-10 space-x-2">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                >
                  Previous
                </button>
                {[...Array(pages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                      page === i + 1
                        ? 'bg-gradient-to-r from-brand-500 to-pink-500 text-white shadow-lg shadow-brand-200/50'
                        : 'border border-gray-200 text-gray-600 hover:bg-gray-50 hover:shadow-sm'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setPage(p => Math.min(pages, p + 1))}
                  disabled={page === pages}
                  className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-24">
            <div className="text-7xl mb-5">💈</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">No salons found</h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              Try adjusting your search filters or explore a different city
            </p>
            <button onClick={clearFilters} className="btn-primary">
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
