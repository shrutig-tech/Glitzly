import { useState, useEffect } from 'react';
import { Link, useNavigate, Outlet, useLocation } from 'react-router-dom';
import { salonAPI, bookingAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { HiViewGrid, HiScissors, HiCalendar, HiCog, HiMenuAlt2, HiX, HiTrendingUp, HiCurrencyRupee, HiUsers, HiClipboardList } from 'react-icons/hi';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [salon, setSalon] = useState(null);
  const [stats, setStats] = useState({ total: 0, pending: 0, confirmed: 0, revenue: 0 });
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    fetchSalonData();
  }, []);

  const fetchSalonData = async () => {
    try {
      const { data: salonData } = await salonAPI.getMySalon();
      setSalon(salonData);

      const { data: bookings } = await bookingAPI.getSalonBookings(salonData._id);
      const total = bookings.length;
      const pending = bookings.filter(b => b.status === 'pending').length;
      const confirmed = bookings.filter(b => b.status === 'confirmed').length;
      const revenue = bookings
        .filter(b => b.paymentStatus === 'paid')
        .reduce((sum, b) => sum + b.amount, 0);

      setStats({ total, pending, confirmed, revenue });
    } catch (error) {
      if (error.response?.status === 404) {
        navigate('/dashboard/register-salon');
      }
    } finally {
      setLoading(false);
    }
  };

  const navItems = [
    { path: '/dashboard', label: 'Overview', icon: HiViewGrid, exact: true },
    { path: '/dashboard/services', label: 'Services', icon: HiScissors },
    { path: '/dashboard/bookings', label: 'Bookings', icon: HiCalendar },
    { path: '/dashboard/settings', label: 'Settings', icon: HiCog },
  ];

  const isActive = (path, exact = false) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Show overview when on /dashboard exactly
  const showOverview = location.pathname === '/dashboard';

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-white/90 backdrop-blur-xl border-r border-gray-100/80 transform transition-transform duration-300 lg:translate-x-0 lg:static ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold gradient-text">Salon Dashboard</h2>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
              <HiX className="w-5 h-5" />
            </button>
          </div>
          {salon && (
            <div className="p-3.5 bg-gradient-to-r from-brand-50 to-pink-50 rounded-xl mb-6 border border-brand-100/50">
              <p className="font-bold text-brand-800 text-sm">{salon.name}</p>
              <p className="text-xs text-brand-500 capitalize mt-0.5">{salon.city}</p>
            </div>
          )}
          <nav className="space-y-1">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive(item.path, item.exact)
                    ? 'bg-gradient-to-r from-brand-500 to-pink-500 text-white shadow-lg shadow-brand-200/40'
                    : 'text-gray-600 hover:bg-brand-50 hover:text-brand-600'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden">
            <HiMenuAlt2 className="w-6 h-6 text-gray-600" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">
            {showOverview ? 'Dashboard Overview' : ''}
          </h1>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-brand-200 rounded-full flex items-center justify-center">
              <span className="text-brand-700 font-semibold text-sm">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <span className="text-sm font-medium text-gray-700 hidden sm:block">{user?.name}</span>
          </div>
        </div>

        <div className="p-6">
          {showOverview ? (
            <div className="animate-fadeIn">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 border border-gray-100/80 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">Total Bookings</p>
                      <p className="text-2xl font-bold text-gray-900 mt-1">{stats.total}</p>
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-br from-brand-400 to-brand-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-200/50">
                      <HiClipboardList className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 border border-gray-100/80 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">Pending</p>
                      <p className="text-2xl font-bold text-yellow-600 mt-1">{stats.pending}</p>
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-yellow-200/50">
                      <HiCalendar className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 border border-gray-100/80 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">Confirmed</p>
                      <p className="text-2xl font-bold text-green-600 mt-1">{stats.confirmed}</p>
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-200/50">
                      <HiUsers className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 border border-gray-100/80 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">Revenue</p>
                      <p className="text-2xl font-bold gradient-text mt-1">₹{stats.revenue.toLocaleString()}</p>
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-br from-brand-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-brand-200/50">
                      <HiCurrencyRupee className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100/80 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Link
                    to="/dashboard/services"
                    className="p-5 border border-gray-200 rounded-2xl hover:border-brand-300 hover:bg-gradient-to-br hover:from-brand-50 hover:to-pink-50 transition-all duration-300 text-center group hover:shadow-md hover:-translate-y-0.5"
                  >
                    <HiScissors className="w-8 h-8 text-brand-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                    <p className="font-semibold text-gray-700">Manage Services</p>
                  </Link>
                  <Link
                    to="/dashboard/bookings"
                    className="p-5 border border-gray-200 rounded-2xl hover:border-brand-300 hover:bg-gradient-to-br hover:from-brand-50 hover:to-pink-50 transition-all duration-300 text-center group hover:shadow-md hover:-translate-y-0.5"
                  >
                    <HiCalendar className="w-8 h-8 text-brand-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                    <p className="font-semibold text-gray-700">View Bookings</p>
                  </Link>
                  <Link
                    to="/dashboard/settings"
                    className="p-5 border border-gray-200 rounded-2xl hover:border-brand-300 hover:bg-gradient-to-br hover:from-brand-50 hover:to-pink-50 transition-all duration-300 text-center group hover:shadow-md hover:-translate-y-0.5"
                  >
                    <HiCog className="w-8 h-8 text-brand-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                    <p className="font-semibold text-gray-700">Salon Settings</p>
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <Outlet context={{ salon, refreshSalon: fetchSalonData }} />
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
