import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingAPI } from '../services/api';
import toast from 'react-hot-toast';
import { HiCalendar, HiClock, HiLocationMarker, HiCurrencyRupee, HiX } from 'react-icons/hi';
import { format } from 'date-fns';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await bookingAPI.getMyBookings();
      setBookings(data);
    } catch (error) {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await bookingAPI.cancel(bookingId);
      toast.success('Booking cancelled');
      fetchBookings();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel booking');
    }
  };

  const filteredBookings = filter === 'all'
    ? bookings
    : bookings.filter(b => b.status === filter);

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-green-100 text-green-700',
    completed: 'bg-blue-100 text-blue-700',
    cancelled: 'bg-red-100 text-red-700',
  };

  const paymentColors = {
    pending: 'bg-yellow-100 text-yellow-700',
    paid: 'bg-green-100 text-green-700',
    refunded: 'bg-gray-100 text-gray-700',
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 pt-24">
        <div className="max-w-4xl mx-auto px-4">
          <div className="h-8 skeleton rounded w-48 mb-6"></div>
          {[...Array(3)].map((_, i) => (
            <div key={i} className="card p-6 mb-4">
              <div className="h-5 skeleton rounded w-1/3 mb-3"></div>
              <div className="h-4 skeleton rounded w-2/3 mb-2"></div>
              <div className="h-4 skeleton rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 pt-24">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">My Bookings</h1>
          <button onClick={() => navigate('/search')} className="btn-primary text-sm">
            Book New
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
          {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium capitalize whitespace-nowrap transition-all ${
                filter === f
                  ? 'bg-brand-600 text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-brand-300'
              }`}
            >
              {f === 'all' ? 'All' : f}
            </button>
          ))}
        </div>

        {filteredBookings.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {filter === 'all' ? 'No bookings yet' : `No ${filter} bookings`}
            </h3>
            <p className="text-gray-500 mb-6">
              {filter === 'all' ? 'Book your first appointment with Glitzly' : 'Try a different filter'}
            </p>
            <button onClick={() => navigate('/search')} className="btn-primary">
              Explore Salons
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map(booking => (
              <div key={booking._id} className="card p-5 hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-semibold text-gray-900">{booking.salon?.name}</h3>
                      <span className={`badge text-xs ${statusColors[booking.status]}`}>
                        {booking.status}
                      </span>
                      <span className={`badge text-xs ${paymentColors[booking.paymentStatus]}`}>
                        ₹ {booking.paymentStatus}
                      </span>
                    </div>
                    <p className="text-brand-600 font-medium">{booking.service?.name}</p>
                    <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-gray-500">
                      <span className="flex items-center">
                        <HiCalendar className="w-4 h-4 mr-1" />
                        {format(new Date(booking.date), 'd MMM yyyy')}
                      </span>
                      <span className="flex items-center">
                        <HiClock className="w-4 h-4 mr-1" />
                        {booking.timeSlot}
                      </span>
                      <span className="flex items-center">
                        <HiLocationMarker className="w-4 h-4 mr-1" />
                        {booking.salon?.city}
                      </span>
                      <span className="flex items-center font-medium text-gray-700">
                        <HiCurrencyRupee className="w-4 h-4 mr-1" />
                        ₹{booking.amount}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 md:mt-0 md:ml-4 flex items-center space-x-2">
                    {(booking.status === 'pending' || booking.status === 'confirmed') && (
                      <button
                        onClick={() => handleCancel(booking._id)}
                        className="flex items-center text-red-500 hover:text-red-600 text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        <HiX className="w-4 h-4 mr-1" /> Cancel
                      </button>
                    )}
                    <button
                      onClick={() => navigate(`/salon/${booking.salon?._id}`)}
                      className="text-brand-600 hover:text-brand-700 text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-brand-50 transition-colors"
                    >
                      View Salon
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
