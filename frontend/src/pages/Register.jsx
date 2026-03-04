import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { HiUser, HiMail, HiLockClosed, HiPhone, HiEye, HiEyeOff, HiLocationMarker } from 'react-icons/hi';

const INDIAN_CITIES = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai',
  'Pune', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Lucknow',
  'Chandigarh', 'Indore', 'Nagpur', 'Kochi', 'Goa',
];

const Register = () => {
  const [searchParams] = useSearchParams();
  const defaultRole = searchParams.get('role') || 'customer';

  const [formData, setFormData] = useState({
    name: '', email: '', password: '', phone: '', role: defaultRole, city: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.phone.length !== 10) {
      toast.error('Please enter a valid 10-digit phone number');
      return;
    }
    setLoading(true);
    try {
      const data = await register(formData);
      toast.success('Account created successfully!');
      if (data.role === 'owner') {
        navigate('/dashboard/register-salon');
      } else {
        navigate('/');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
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
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80"
            alt="Beauty"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-900/80 via-purple-900/60 to-pink-900/50" />
        </div>
        <div className="absolute inset-0 flex flex-col justify-center items-center p-12 z-10">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 bg-gradient-to-br from-brand-400 to-pink-400 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-brand-500/30 animate-float">
              <span className="text-white text-3xl font-bold">G</span>
            </div>
            <h2 className="text-3xl font-display font-bold text-white mb-4">Join the Glitzly Family</h2>
            <p className="text-gray-400 leading-relaxed">
              Whether you're looking for the perfect salon or wanting to grow your business — Glitzly has you covered.
            </p>
            <div className="flex gap-6 justify-center mt-8">
              {[
                { value: '2,500+', label: 'Salons' },
                { value: '50K+', label: 'Users' },
                { value: '20+', label: 'Cities' },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <p className="text-2xl font-bold gradient-text">{s.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          {/* Decorative blobs */}
          <div className="absolute top-20 right-12 w-32 h-32 bg-brand-500/20 rounded-full blur-3xl animate-blob" />
          <div className="absolute bottom-20 left-8 w-24 h-24 bg-pink-500/20 rounded-full blur-3xl animate-blob" style={{ animationDelay: '3s' }} />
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
            <h1 className="text-3xl font-bold text-gray-900">Create your account</h1>
            <p className="text-gray-500 mt-2">Join Glitzly today — it's free</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl shadow-gray-200/30 p-8 border border-gray-100/80">
            {/* Role Toggle */}
            <div className="flex bg-gray-100/80 rounded-xl p-1 mb-6">
              <button type="button"
                onClick={() => setFormData({ ...formData, role: 'customer' })}
                className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
                  formData.role === 'customer'
                    ? 'bg-white text-brand-600 shadow-md shadow-brand-100/50'
                    : 'text-gray-500 hover:text-gray-700'
                }`}>
                👤 Customer
              </button>
              <button type="button"
                onClick={() => setFormData({ ...formData, role: 'owner' })}
                className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
                  formData.role === 'owner'
                    ? 'bg-white text-brand-600 shadow-md shadow-brand-100/50'
                    : 'text-gray-500 hover:text-gray-700'
                }`}>
                💈 Salon Owner
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <div className="relative group">
                  <HiUser className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-brand-500 transition-colors" />
                  <input type="text" name="name" value={formData.name} onChange={handleChange}
                    placeholder="Enter your full name" required className="input-field !pl-12" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <div className="relative group">
                  <HiMail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-brand-500 transition-colors" />
                  <input type="email" name="email" value={formData.email} onChange={handleChange}
                    placeholder="Enter your email" required className="input-field !pl-12" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <div className="relative group">
                  <HiPhone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-brand-500 transition-colors" />
                  <div className="absolute left-12 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">+91</div>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
                    placeholder="10-digit mobile number" required maxLength="10" pattern="[6-9][0-9]{9}"
                    className="input-field !pl-[4.5rem]" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                <div className="relative group">
                  <HiLocationMarker className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-brand-500 transition-colors" />
                  <select name="city" value={formData.city} onChange={handleChange}
                    className="input-field !pl-12 cursor-pointer">
                    <option value="">Select your city</option>
                    {INDIAN_CITIES.map(city => <option key={city} value={city.toLowerCase()}>{city}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <div className="relative group">
                  <HiLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-brand-500 transition-colors" />
                  <input type={showPassword ? 'text' : 'password'} name="password" value={formData.password}
                    onChange={handleChange} placeholder="Minimum 6 characters" required minLength="6"
                    className="input-field !pl-12 !pr-12" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                    {showPassword ? <HiEyeOff className="w-5 h-5" /> : <HiEye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button type="submit" disabled={loading}
                className="btn-primary w-full !py-4 !mt-6 !rounded-xl disabled:opacity-50 disabled:cursor-not-allowed text-base">
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Creating account...
                  </span>
                ) : (
                  formData.role === 'owner' ? 'Create Salon Owner Account' : 'Create Account'
                )}
              </button>
            </form>
          </div>

          <p className="text-center mt-8 text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="text-brand-600 font-semibold hover:text-brand-700 transition-colors">
              Log in →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
