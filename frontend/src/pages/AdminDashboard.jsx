import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { adminAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import {
  HiUsers, HiOfficeBuilding, HiCalendar, HiStar, HiCurrencyRupee,
  HiChat, HiTrash, HiEye, HiLogout, HiHome, HiChevronRight,
  HiX, HiCheckCircle, HiClock, HiLocationMarker, HiSearch,
  HiFilter, HiRefresh, HiViewGrid,
} from 'react-icons/hi';

const TABS = [
  { id: 'overview', label: 'Overview', icon: HiViewGrid },
  { id: 'users', label: 'Users', icon: HiUsers },
  { id: 'salons', label: 'Salons', icon: HiOfficeBuilding },
  { id: 'bookings', label: 'Bookings', icon: HiCalendar },
  { id: 'reviews', label: 'Reviews', icon: HiChat },
];

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [salons, setSalons] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQ, setSearchQ] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      toast.error('Admin access only!');
      navigate('/');
      return;
    }
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [statsRes, usersRes, salonsRes, bookingsRes, reviewsRes] = await Promise.all([
        adminAPI.getStats(),
        adminAPI.getAllUsers(),
        adminAPI.getAllSalons(),
        adminAPI.getAllBookings(),
        adminAPI.getAllReviews(),
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setSalons(salonsRes.data);
      setBookings(bookingsRes.data);
      setReviews(reviewsRes.data);
    } catch (error) {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Delete this review?')) return;
    try {
      await adminAPI.deleteReview(reviewId);
      setReviews(prev => prev.filter(r => r._id !== reviewId));
      toast.success('Review deleted');
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const handleDeleteBooking = async (bookingId) => {
    if (!window.confirm('Delete this booking?')) return;
    try {
      await adminAPI.deleteBooking(bookingId);
      setBookings(prev => prev.filter(b => b._id !== bookingId));
      toast.success('Booking deleted');
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-green-100 text-green-700',
    completed: 'bg-blue-100 text-blue-700',
    cancelled: 'bg-red-100 text-red-700',
  };

  const payColors = {
    pending: 'bg-yellow-100 text-yellow-700',
    paid: 'bg-green-100 text-green-700',
    refunded: 'bg-gray-100 text-gray-600',
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  // ==============================
  // RENDER: Overview Tab
  // ==============================
  const renderOverview = () => (
    <div className="space-y-8">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        {[
          { label: 'Total Users', value: stats?.totalUsers || 0, icon: HiUsers, gradient: 'from-blue-500 to-indigo-600', bg: 'bg-blue-50' },
          { label: 'Total Salons', value: stats?.totalSalons || 0, icon: HiOfficeBuilding, gradient: 'from-purple-500 to-brand-600', bg: 'bg-purple-50' },
          { label: 'Total Bookings', value: stats?.totalBookings || 0, icon: HiCalendar, gradient: 'from-pink-500 to-rose-600', bg: 'bg-pink-50' },
          { label: 'Total Reviews', value: stats?.totalReviews || 0, icon: HiChat, gradient: 'from-amber-500 to-orange-600', bg: 'bg-amber-50' },
          { label: 'Revenue', value: `₹${(stats?.totalRevenue || 0).toLocaleString('en-IN')}`, icon: HiCurrencyRupee, gradient: 'from-green-500 to-emerald-600', bg: 'bg-green-50' },
        ].map((card, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-11 h-11 ${card.bg} rounded-xl flex items-center justify-center`}>
                <card.icon className={`w-6 h-6 bg-gradient-to-br ${card.gradient} bg-clip-text`} style={{ color: 'transparent', backgroundClip: 'text', WebkitBackgroundClip: 'text', backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900">{card.value}</p>
            <p className="text-sm text-gray-500 mt-0.5">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Bookings + Reviews side by side */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent Bookings */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-gray-900 flex items-center">
              <HiCalendar className="w-5 h-5 mr-2 text-brand-500" /> Recent Bookings
            </h3>
            <button onClick={() => setActiveTab('bookings')} className="text-sm text-brand-600 hover:text-brand-700 font-medium">
              View All →
            </button>
          </div>
          <div className="divide-y divide-gray-50">
            {(stats?.recentBookings || []).slice(0, 5).map(booking => (
              <div key={booking._id} className="px-6 py-3.5 hover:bg-gray-50/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-800 text-sm">{booking.customerName || 'Customer'}</p>
                    <p className="text-xs text-gray-400">{booking.salon?.name} • {booking.service?.name}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[booking.status] || 'bg-gray-100 text-gray-600'}`}>
                      {booking.status}
                    </span>
                    <p className="text-xs text-gray-400 mt-1">{formatDate(booking.createdAt)}</p>
                  </div>
                </div>
              </div>
            ))}
            {(stats?.recentBookings || []).length === 0 && (
              <div className="px-6 py-8 text-center text-gray-400 text-sm">No bookings yet</div>
            )}
          </div>
        </div>

        {/* Recent Reviews */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-gray-900 flex items-center">
              <HiChat className="w-5 h-5 mr-2 text-brand-500" /> Recent Reviews
            </h3>
            <button onClick={() => setActiveTab('reviews')} className="text-sm text-brand-600 hover:text-brand-700 font-medium">
              View All →
            </button>
          </div>
          <div className="divide-y divide-gray-50">
            {(stats?.recentReviews || []).slice(0, 5).map(review => (
              <div key={review._id} className="px-6 py-3.5 hover:bg-gray-50/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-gray-800 text-sm">{review.userName}</p>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map(s => (
                          <HiStar key={s} className={`w-3 h-3 ${s <= review.rating ? 'text-yellow-400' : 'text-gray-200'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-gray-400 truncate mt-0.5">{review.comment}</p>
                  </div>
                  <span className="text-xs text-gray-400 ml-3 whitespace-nowrap">{formatDate(review.createdAt)}</span>
                </div>
              </div>
            ))}
            {(stats?.recentReviews || []).length === 0 && (
              <div className="px-6 py-8 text-center text-gray-400 text-sm">No reviews yet</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  // ==============================
  // RENDER: Users Tab
  // ==============================
  const filteredUsers = users.filter(u =>
    u.name?.toLowerCase().includes(searchQ.toLowerCase()) ||
    u.email?.toLowerCase().includes(searchQ.toLowerCase()) ||
    u.role?.toLowerCase().includes(searchQ.toLowerCase())
  );

  const renderUsers = () => (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">All Users ({users.length})</h2>
        <div className="relative w-64">
          <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search users..." value={searchQ} onChange={e => setSearchQ(e.target.value)}
            className="input-field !pl-10 !py-2 text-sm" />
        </div>
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100">
                <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">User</th>
                <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
                <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Phone</th>
                <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Role</th>
                <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">City</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredUsers.map(u => (
                <tr key={u._id} className="hover:bg-brand-50/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-gradient-to-br from-brand-400 to-pink-400 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-sm">{u.name?.charAt(0).toUpperCase()}</span>
                      </div>
                      <span className="font-medium text-gray-800 text-sm">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{u.email}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{u.phone || '—'}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                      u.role === 'admin' ? 'bg-red-100 text-red-700' :
                      u.role === 'owner' ? 'bg-purple-100 text-purple-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 capitalize">{u.city || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredUsers.length === 0 && (
          <div className="py-12 text-center text-gray-400">No users found</div>
        )}
      </div>
    </div>
  );

  // ==============================
  // RENDER: Salons Tab
  // ==============================
  const renderSalons = () => (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-6">All Salons ({salons.length})</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {salons.map(salon => (
          <div key={salon._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all duration-300 group">
            <div className="h-36 overflow-hidden relative">
              <img src={salon.coverImage || 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&q=80'}
                alt={salon.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-3 left-3">
                <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                  salon.category === 'men' ? 'bg-blue-500 text-white' :
                  salon.category === 'women' ? 'bg-pink-500 text-white' :
                  'bg-purple-500 text-white'
                }`}>
                  {salon.category}
                </span>
              </div>
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur rounded-lg px-2 py-1 flex items-center gap-1">
                <HiStar className="w-3.5 h-3.5 text-yellow-400" />
                <span className="text-xs font-bold text-gray-800">{salon.rating}</span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-gray-900 group-hover:text-brand-600 transition-colors">{salon.name}</h3>
              <div className="flex items-center text-gray-500 text-sm mt-1.5 gap-1.5">
                <HiLocationMarker className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <span className="truncate capitalize">{salon.address}, {salon.city}</span>
              </div>
              <div className="flex items-center text-gray-500 text-sm mt-1 gap-1.5">
                <HiClock className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <span>{salon.openTime} - {salon.closeTime}</span>
              </div>
              <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-gray-400">{salon.totalReviews} reviews</span>
                <Link to={`/salon/${salon._id}`} className="text-xs text-brand-600 hover:text-brand-700 font-medium flex items-center gap-1">
                  View <HiEye className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // ==============================
  // RENDER: Bookings Tab
  // ==============================
  const renderBookings = () => (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">All Bookings ({bookings.length})</h2>
        <button onClick={loadData} className="btn-secondary text-sm !py-2 flex items-center gap-1.5">
          <HiRefresh className="w-4 h-4" /> Refresh
        </button>
      </div>
      {bookings.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm py-16 text-center">
          <div className="text-5xl mb-3">📅</div>
          <h3 className="text-lg font-semibold text-gray-700">No bookings yet</h3>
          <p className="text-sm text-gray-400 mt-1">Bookings will appear here when customers book services</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50/80 border-b border-gray-100">
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Salon / Service</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date & Time</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Payment</th>
                  <th className="text-right px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {bookings.map(b => (
                  <tr key={b._id} className="hover:bg-brand-50/30 transition-colors">
                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-800 text-sm">{b.customerName}</p>
                      <p className="text-xs text-gray-400">{b.customerPhone}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm text-gray-700">{b.salon?.name}</p>
                      <p className="text-xs text-brand-600">{b.service?.name}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm text-gray-700">{b.date}</p>
                      <p className="text-xs text-gray-400">{b.timeSlot}</p>
                    </td>
                    <td className="px-5 py-4 font-semibold text-gray-800 text-sm">₹{b.amount}</td>
                    <td className="px-5 py-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[b.status] || 'bg-gray-100 text-gray-600'}`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${payColors[b.paymentStatus] || 'bg-gray-100 text-gray-600'}`}>
                        {b.paymentStatus}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button onClick={() => handleDeleteBooking(b._id)}
                        className="text-red-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 transition-colors" title="Delete Booking">
                        <HiTrash className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );

  // ==============================
  // RENDER: Reviews Tab
  // ==============================
  const renderReviews = () => (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">All Reviews ({reviews.length})</h2>
        <button onClick={loadData} className="btn-secondary text-sm !py-2 flex items-center gap-1.5">
          <HiRefresh className="w-4 h-4" /> Refresh
        </button>
      </div>
      {reviews.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm py-16 text-center">
          <div className="text-5xl mb-3">💬</div>
          <h3 className="text-lg font-semibold text-gray-700">No reviews yet</h3>
          <p className="text-sm text-gray-400 mt-1">Reviews will appear when users leave feedback</p>
        </div>
      ) : (
        <div className="space-y-3">
          {reviews.map(review => {
            const salon = salons.find(s => s._id === review.salonId);
            return (
              <div key={review._id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 bg-gradient-to-br from-brand-400 to-pink-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm">{review.userName?.charAt(0).toUpperCase()}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-semibold text-gray-800 text-sm">{review.userName}</p>
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map(s => (
                            <HiStar key={s} className={`w-3.5 h-3.5 ${s <= review.rating ? 'text-yellow-400' : 'text-gray-200'}`} />
                          ))}
                        </div>
                        <span className="text-xs text-gray-400">{formatDate(review.createdAt)}</span>
                      </div>
                      {salon && (
                        <p className="text-xs text-brand-600 mt-0.5">
                          📍 {salon.name}, {salon.city}
                        </p>
                      )}
                      <p className="text-gray-600 text-sm mt-2 leading-relaxed">{review.comment}</p>
                    </div>
                  </div>
                  {/* Only user-added reviews can be deleted */}
                  {review._id.startsWith('rev-user-') && (
                    <button onClick={() => handleDeleteReview(review._id)}
                      className="text-red-400 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 transition-colors ml-3 flex-shrink-0" title="Delete Review">
                      <HiTrash className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  // ==============================
  // MAIN LAYOUT
  // ==============================
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 bg-[#0a0118] text-white transition-all duration-300 flex flex-col ${sidebarOpen ? 'w-64' : 'w-20'}`}>
        {/* Logo */}
        <div className="h-16 flex items-center px-5 border-b border-white/10">
          <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-brand-500/20">
            <span className="text-white font-bold text-lg">G</span>
          </div>
          {sidebarOpen && (
            <span className="ml-3 text-xl font-bold bg-gradient-to-r from-brand-300 to-pink-300 bg-clip-text text-transparent">
              Admin
            </span>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {TABS.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setSearchQ(''); }}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-600/40 to-pink-600/30 text-white shadow-lg shadow-brand-500/10'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span>{tab.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t border-white/10 space-y-1">
          <Link to="/"
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all">
            <HiHome className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span>Back to Site</span>}
          </Link>
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all">
            <HiLogout className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>

        {/* Toggle */}
        <button onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute -right-3 top-20 w-6 h-6 bg-brand-600 rounded-full flex items-center justify-center shadow-lg hover:bg-brand-700 transition-colors">
          <HiChevronRight className={`w-4 h-4 text-white transition-transform ${sidebarOpen ? 'rotate-180' : ''}`} />
        </button>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
        {/* Top Bar */}
        <header className="h-16 bg-white/80 backdrop-blur-xl border-b border-gray-100/80 shadow-sm flex items-center justify-between px-8 sticky top-0 z-40">
          <div>
            <h1 className="text-lg font-bold text-gray-900 capitalize">{activeTab}</h1>
            <p className="text-xs text-gray-400">Glitzly Admin Panel</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">Welcome,</span>
            <div className="flex items-center gap-2 bg-gradient-to-r from-brand-50 to-pink-50 px-3 py-1.5 rounded-full border border-brand-100/50">
              <div className="w-7 h-7 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xs">A</span>
              </div>
              <span className="text-sm font-semibold text-brand-700">{user?.name}</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-6 lg:p-8">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'users' && renderUsers()}
          {activeTab === 'salons' && renderSalons()}
          {activeTab === 'bookings' && renderBookings()}
          {activeTab === 'reviews' && renderReviews()}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
