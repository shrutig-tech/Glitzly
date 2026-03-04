import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { bookingAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { HiCalendar, HiClock, HiUser, HiPhone, HiCheck, HiX, HiBan } from 'react-icons/hi';
import { format } from 'date-fns';

const ManageBookings = () => {
  const { salon } = useOutletContext();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');

  useEffect(() => {
    if (salon) fetchBookings();
  }, [salon, dateFilter]);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const params = {};
      if (dateFilter) params.date = dateFilter;
      const { data } = await bookingAPI.getSalonBookings(salon._id, params);
      setBookings(data);
    } catch (error) {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (bookingId, newStatus) => {
    try {
      await bookingAPI.updateStatus(bookingId, newStatus);
      toast.success(`Booking ${newStatus}`);
      fetchBookings();
    } catch (error) {
      toast.error('Failed to update booking');
    }
  };

  const filteredBookings = filter === 'all'
    ? bookings
    : bookings.filter(b => b.status === filter);

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    confirmed: 'bg-green-100 text-green-700 border-green-200',
    completed: 'bg-blue-100 text-blue-700 border-blue-200',
    cancelled: 'bg-red-100 text-red-700 border-red-200',
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="card p-5">
            <div className="h-5 skeleton rounded w-1/3 mb-3"></div>
            <div className="h-4 skeleton rounded w-2/3 mb-2"></div>
            <div className="h-4 skeleton rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <h2 className="text-xl font-bold text-gray-900">Manage Bookings</h2>
        <div className="flex items-center space-x-3">
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="input-field !py-2 text-sm"
          />
          {dateFilter && (
            <button onClick={() => setDateFilter('')} className="text-sm text-red-500 hover:text-red-600">
              Clear
            </button>
          )}
        </div>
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
            {f} {f !== 'all' && `(${bookings.filter(b => b.status === f).length})`}
          </button>
        ))}
      </div>

      {filteredBookings.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="text-6xl mb-4">📋</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">No bookings found</h3>
          <p className="text-gray-500">
            {dateFilter ? 'No bookings for this date' : 'Bookings will appear here when customers book your services'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredBookings.map(booking => (
            <div key={booking._id} className={`card p-5 border-l-4 ${statusColors[booking.status]}`}>
              <div className="flex flex-col md:flex-row md:items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`badge text-xs ${statusColors[booking.status]}`}>
                      {booking.status.toUpperCase()}
                    </span>
                    <span className={`badge text-xs ${
                      booking.paymentStatus === 'paid'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      ₹{booking.amount} · {booking.paymentStatus}
                    </span>
                  </div>

                  <h4 className="font-semibold text-gray-900">{booking.service?.name}</h4>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3 text-sm text-gray-600">
                    <div className="flex items-center space-x-1.5">
                      <HiUser className="w-4 h-4 text-gray-400" />
                      <span>{booking.customer?.name || booking.customerName}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <HiPhone className="w-4 h-4 text-gray-400" />
                      <span>{booking.customer?.phone || booking.customerPhone}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <HiCalendar className="w-4 h-4 text-gray-400" />
                      <span>{format(new Date(booking.date), 'd MMM yyyy')}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <HiClock className="w-4 h-4 text-gray-400" />
                      <span>{booking.timeSlot}</span>
                    </div>
                  </div>

                  {booking.notes && (
                    <p className="text-sm text-gray-500 mt-2 italic">Note: {booking.notes}</p>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-4 md:mt-0 md:ml-4 flex flex-wrap gap-2">
                  {booking.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleStatusUpdate(booking._id, 'confirmed')}
                        className="flex items-center px-3 py-1.5 bg-green-50 text-green-600 rounded-lg text-sm font-medium hover:bg-green-100 transition-colors"
                      >
                        <HiCheck className="w-4 h-4 mr-1" /> Confirm
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(booking._id, 'cancelled')}
                        className="flex items-center px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors"
                      >
                        <HiX className="w-4 h-4 mr-1" /> Cancel
                      </button>
                    </>
                  )}
                  {booking.status === 'confirmed' && (
                    <>
                      <button
                        onClick={() => handleStatusUpdate(booking._id, 'completed')}
                        className="flex items-center px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                      >
                        <HiCheck className="w-4 h-4 mr-1" /> Complete
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(booking._id, 'cancelled')}
                        className="flex items-center px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors"
                      >
                        <HiBan className="w-4 h-4 mr-1" /> Cancel
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageBookings;
