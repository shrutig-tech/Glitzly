import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { HiMail, HiLockClosed, HiEye, HiEyeOff, HiSparkles } from 'react-icons/hi';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await login(email, password);
      toast.success(`Welcome back, ${data.name}!`);
      if (data.role === 'owner') {
        navigate('/dashboard');
      } else {
        navigate('/');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      {/* Left - Image Section */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#0a0118]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80"
            alt="Salon"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-900/80 via-purple-900/60 to-pink-900/50" />
        </div>
        <div className="absolute inset-0 flex flex-col justify-end p-12 z-10">
          <div className="animate-float">
            <div className="glass-dark rounded-2xl p-6 max-w-sm">
              <div className="flex items-center gap-2 mb-3">
                <HiSparkles className="w-5 h-5 text-yellow-400" />
                <span className="text-white/80 text-sm">Trusted by 50,000+ users</span>
              </div>
              <p className="text-white/90 text-lg font-medium leading-relaxed">
                "Glitzly transformed how I book my salon appointments. So simple and fast!"
              </p>
              <div className="flex items-center gap-3 mt-4">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80" alt="User" className="w-10 h-10 rounded-full object-cover ring-2 ring-white/20" />
                <div>
                  <p className="text-white text-sm font-medium">Priya Sharma</p>
                  <p className="text-white/50 text-xs">Mumbai</p>
                </div>
              </div>
            </div>
          </div>
          {/* Decorative blobs */}
          <div className="absolute top-20 right-12 w-32 h-32 bg-brand-500/20 rounded-full blur-3xl animate-blob" />
          <div className="absolute top-1/3 left-8 w-24 h-24 bg-pink-500/20 rounded-full blur-3xl animate-blob" style={{ animationDelay: '3s' }} />
        </div>
      </div>

      {/* Right - Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-brand-50/30 px-4 py-12">
        <div className="w-full max-w-md animate-fadeIn">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center space-x-2.5 mb-8 group">
              <div className="w-11 h-11 bg-gradient-to-br from-brand-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-brand-200/50 group-hover:scale-105 transition-transform">
                <span className="text-white font-bold text-xl">G</span>
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-brand-600 to-pink-500 bg-clip-text text-transparent">
                Glitzly
              </span>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">Welcome back</h1>
            <p className="text-gray-500 mt-2">Log in to your Glitzly account</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl shadow-gray-200/30 p-8 border border-gray-100/80">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <div className="relative group">
                  <HiMail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-brand-500 transition-colors" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="input-field !pl-12"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <div className="relative group">
                  <HiLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-brand-500 transition-colors" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="input-field !pl-12 !pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <HiEyeOff className="w-5 h-5" /> : <HiEye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full !py-4 !rounded-xl disabled:opacity-50 disabled:cursor-not-allowed text-base"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Logging in...
                  </span>
                ) : 'Log in'}
              </button>
            </form>

            {/* Demo Accounts */}
            <div className="mt-6 p-4 bg-gradient-to-r from-brand-50 to-pink-50 rounded-2xl border border-brand-100/50">
              <p className="text-xs font-semibold text-brand-700 mb-2.5">🧪 Demo Accounts:</p>
              <button
                onClick={() => { setEmail('customer@glitzly.com'); setPassword('password123'); }}
                className="text-xs text-brand-600 hover:text-brand-700 hover:underline block font-medium"
              >
                👤 Customer: customer@glitzly.com
              </button>
              <button
                onClick={() => { setEmail('priya@glitzly.com'); setPassword('password123'); }}
                className="text-xs text-brand-600 hover:text-brand-700 hover:underline block mt-1.5 font-medium"
              >
                💈 Owner: priya@glitzly.com
              </button>
              <button
                onClick={() => { setEmail('admin@glitzly.com'); setPassword('admin123'); }}
                className="text-xs text-brand-600 hover:text-brand-700 hover:underline block mt-1.5 font-medium"
              >
                🛡️ Admin: admin@glitzly.com
              </button>
              <p className="text-xs text-gray-400 mt-2">Password: password123 / admin123</p>
            </div>
          </div>

          <p className="text-center mt-8 text-gray-500">
            Don't have an account?{' '}
            <Link to="/register" className="text-brand-600 font-semibold hover:text-brand-700 transition-colors">
              Sign up →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
