// ============================================
// Glitzly - Mock API Layer (Demo Mode)
// All data served from local mock data + localStorage
// ============================================

import {
  DEMO_USERS,
  MOCK_SALONS,
  MOCK_SERVICES,
  getSalonById,
  getServicesBySalon,
  getFeaturedSalons,
  searchSalons,
  getReviewsBySalon,
  getAllReviews,
  getAllUsers,
  getAllBookings,
} from '../data/mockData';

// Small delay to simulate network request (makes UI feel natural)
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

// ===== Auth API =====
export const authAPI = {
  login: async ({ email, password }) => {
    await delay(500);
    let user = DEMO_USERS.find(u => u.email === email && u.password === password);
    if (!user) {
      const registeredUsers = JSON.parse(localStorage.getItem('glitzly_registered_users') || '[]');
      user = registeredUsers.find(u => u.email === email && u.password === password);
    }
    if (!user) {
      throw { response: { data: { message: 'Invalid email or password' } } };
    }
    const { password: _, ...userData } = user;
    return { data: { ...userData, token: 'mock-jwt-token-' + user._id } };
  },

  register: async (formData) => {
    await delay(500);
    const existingDemo = DEMO_USERS.find(u => u.email === formData.email);
    if (existingDemo) {
      throw { response: { data: { message: 'Email already registered. Try logging in!' } } };
    }
    const registeredUsers = JSON.parse(localStorage.getItem('glitzly_registered_users') || '[]');
    const existingReg = registeredUsers.find(u => u.email === formData.email);
    if (existingReg) {
      throw { response: { data: { message: 'Email already registered. Try logging in!' } } };
    }
    const newUser = {
      _id: 'user-' + Date.now(),
      name: formData.name,
      email: formData.email,
      password: formData.password,
      phone: formData.phone,
      role: formData.role || 'customer',
      city: formData.city || '',
    };
    registeredUsers.push(newUser);
    localStorage.setItem('glitzly_registered_users', JSON.stringify(registeredUsers));
    const { password: _, ...userData } = newUser;
    return { data: { ...userData, token: 'mock-jwt-token-' + newUser._id } };
  },

  getMe: async () => {
    await delay(200);
    const storedUser = localStorage.getItem('glitzly_user');
    if (storedUser) return { data: JSON.parse(storedUser) };
    throw { response: { status: 401, data: { message: 'Not authenticated' } } };
  },

  updateProfile: async (data) => {
    await delay(300);
    const storedUser = JSON.parse(localStorage.getItem('glitzly_user') || '{}');
    const updated = { ...storedUser, ...data };
    localStorage.setItem('glitzly_user', JSON.stringify(updated));
    return { data: updated };
  },
};

// ===== Salon API =====
export const salonAPI = {
  getAll: async (params = {}) => {
    await delay(400);
    const result = searchSalons({
      search: params.search || '',
      city: params.city || '',
      category: params.category || '',
      page: params.page || 1,
      limit: params.limit || 12,
    });
    return { data: result };
  },

  getById: async (id) => {
    await delay(300);
    const salon = getSalonById(id);
    if (!salon) throw { response: { status: 404, data: { message: 'Salon not found' } } };
    const services = getServicesBySalon(id);
    return { data: { salon, services } };
  },

  getFeatured: async () => {
    await delay(400);
    return { data: getFeaturedSalons() };
  },

  getCities: async () => {
    await delay(200);
    const cities = [...new Set(MOCK_SALONS.map(s => s.city))];
    return { data: cities };
  },

  getMySalon: async () => {
    await delay(300);
    const user = JSON.parse(localStorage.getItem('glitzly_user') || '{}');
    const salon = MOCK_SALONS.find(s => s.owner === user._id);
    return { data: salon || null };
  },

  create: async (data) => {
    await delay(500);
    return { data: { _id: 'salon-new-' + Date.now(), ...data } };
  },

  update: async (id, data) => {
    await delay(500);
    const salon = getSalonById(id);
    return { data: { ...salon, ...data } };
  },
};

// ===== Service API =====
export const serviceAPI = {
  getBySalon: async (salonId) => {
    await delay(300);
    return { data: getServicesBySalon(salonId) };
  },

  getMyServices: async () => {
    await delay(300);
    return { data: MOCK_SERVICES.slice(0, 7) };
  },

  create: async (data) => {
    await delay(500);
    return { data: { _id: 'svc-new-' + Date.now(), ...data } };
  },

  update: async (id, data) => {
    await delay(500);
    const service = MOCK_SERVICES.find(s => s._id === id);
    return { data: { ...service, ...data } };
  },

  delete: async (id) => {
    await delay(300);
    return { data: { message: 'Service deleted' } };
  },
};

// ===== Booking API =====
export const bookingAPI = {
  create: async (bookingInput) => {
    await delay(600);
    const salon = getSalonById(bookingInput.salonId);
    const service = MOCK_SERVICES.find(s => s._id === bookingInput.serviceId);
    const user = JSON.parse(localStorage.getItem('glitzly_user') || '{}');

    const booking = {
      _id: 'booking-' + Date.now(),
      user: user._id,
      salonId: bookingInput.salonId,
      serviceId: bookingInput.serviceId,
      date: bookingInput.date,
      timeSlot: bookingInput.timeSlot,
      customerName: bookingInput.customerName,
      customerPhone: bookingInput.customerPhone,
      notes: bookingInput.notes || '',
      salon: salon ? { _id: salon._id, name: salon.name, city: salon.city } : null,
      service: service ? { _id: service._id, name: service.name, price: service.price } : null,
      amount: service ? service.price : 0,
      status: 'confirmed',
      paymentStatus: 'pending',
      createdAt: new Date().toISOString(),
    };

    const bookings = JSON.parse(localStorage.getItem('glitzly_bookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('glitzly_bookings', JSON.stringify(bookings));
    return { data: booking };
  },

  getMyBookings: async () => {
    await delay(400);
    const bookings = JSON.parse(localStorage.getItem('glitzly_bookings') || '[]');
    return { data: [...bookings].reverse() };
  },

  getSalonBookings: async (salonId, params = {}) => {
    await delay(400);
    const bookings = JSON.parse(localStorage.getItem('glitzly_bookings') || '[]');
    return { data: bookings.filter(b => b.salonId === salonId) };
  },

  updateStatus: async (id, status) => {
    await delay(300);
    const bookings = JSON.parse(localStorage.getItem('glitzly_bookings') || '[]');
    const index = bookings.findIndex(b => b._id === id);
    if (index > -1) {
      bookings[index].status = status;
      localStorage.setItem('glitzly_bookings', JSON.stringify(bookings));
      return { data: bookings[index] };
    }
    throw { response: { data: { message: 'Booking not found' } } };
  },

  cancel: async (id) => {
    await delay(300);
    const bookings = JSON.parse(localStorage.getItem('glitzly_bookings') || '[]');
    const index = bookings.findIndex(b => b._id === id);
    if (index > -1) {
      bookings[index].status = 'cancelled';
      localStorage.setItem('glitzly_bookings', JSON.stringify(bookings));
      return { data: bookings[index] };
    }
    throw { response: { data: { message: 'Booking not found' } } };
  },

  getBookedSlots: async (salonId, date) => {
    await delay(200);
    const bookings = JSON.parse(localStorage.getItem('glitzly_bookings') || '[]');
    const slots = bookings
      .filter(b => b.salonId === salonId && b.date === date && b.status !== 'cancelled')
      .map(b => b.timeSlot);
    return { data: slots };
  },
};

// ===== Payment API (Mock) =====
export const paymentAPI = {
  getKey: async () => {
    await delay(200);
    return { data: { key: 'mock_key' } };
  },

  createOrder: async (data) => {
    await delay(500);
    if (data.bookingId) {
      const bookings = JSON.parse(localStorage.getItem('glitzly_bookings') || '[]');
      const index = bookings.findIndex(b => b._id === data.bookingId);
      if (index > -1) {
        bookings[index].paymentStatus = 'paid';
        localStorage.setItem('glitzly_bookings', JSON.stringify(bookings));
      }
    }
    return { data: { orderId: 'order_mock_' + Date.now(), amount: data.amount * 100, currency: 'INR', keyId: 'mock_key' } };
  },

  verify: async (data) => {
    await delay(300);
    return { data: { success: true, message: 'Payment verified' } };
  },
};

// ===== Reviews API =====
export const reviewAPI = {
  getBySalon: async (salonId) => {
    await delay(300);
    return { data: getReviewsBySalon(salonId) };
  },

  create: async ({ salonId, rating, comment }) => {
    await delay(500);
    const user = JSON.parse(localStorage.getItem('glitzly_user') || '{}');
    if (!user._id) throw { response: { data: { message: 'Please login to add a review' } } };

    const review = {
      _id: 'rev-user-' + Date.now(),
      salonId,
      userId: user._id,
      userName: user.name,
      rating,
      comment,
      createdAt: new Date().toISOString(),
    };

    const stored = JSON.parse(localStorage.getItem('glitzly_reviews') || '[]');
    stored.unshift(review);
    localStorage.setItem('glitzly_reviews', JSON.stringify(stored));
    return { data: review };
  },

  delete: async (reviewId) => {
    await delay(300);
    const stored = JSON.parse(localStorage.getItem('glitzly_reviews') || '[]');
    const filtered = stored.filter(r => r._id !== reviewId);
    localStorage.setItem('glitzly_reviews', JSON.stringify(filtered));
    return { data: { message: 'Review deleted' } };
  },

  getAll: async () => {
    await delay(300);
    return { data: getAllReviews() };
  },
};

// ===== Admin API =====
export const adminAPI = {
  getStats: async () => {
    await delay(400);
    const users = getAllUsers();
    const bookings = getAllBookings();
    const reviews = getAllReviews();
    const salons = MOCK_SALONS;

    const totalRevenue = bookings
      .filter(b => b.paymentStatus === 'paid')
      .reduce((sum, b) => sum + (b.amount || 0), 0);

    return {
      data: {
        totalUsers: users.length,
        totalSalons: salons.length,
        totalBookings: bookings.length,
        totalReviews: reviews.length,
        totalRevenue,
        recentBookings: bookings.slice(-10).reverse(),
        recentReviews: reviews.slice(0, 8),
      },
    };
  },

  getAllUsers: async () => {
    await delay(300);
    const users = getAllUsers().map(u => {
      const { password, ...safe } = u;
      return safe;
    });
    return { data: users };
  },

  getAllBookings: async () => {
    await delay(400);
    return { data: getAllBookings().reverse() };
  },

  getAllSalons: async () => {
    await delay(300);
    return { data: MOCK_SALONS };
  },

  getAllReviews: async () => {
    await delay(300);
    return { data: getAllReviews() };
  },

  deleteReview: async (reviewId) => {
    await delay(300);
    const stored = JSON.parse(localStorage.getItem('glitzly_reviews') || '[]');
    const filtered = stored.filter(r => r._id !== reviewId);
    localStorage.setItem('glitzly_reviews', JSON.stringify(filtered));
    return { data: { message: 'Review deleted' } };
  },

  deleteBooking: async (bookingId) => {
    await delay(300);
    const bookings = JSON.parse(localStorage.getItem('glitzly_bookings') || '[]');
    const filtered = bookings.filter(b => b._id !== bookingId);
    localStorage.setItem('glitzly_bookings', JSON.stringify(filtered));
    return { data: { message: 'Booking deleted' } };
  },
};

// Default export (mock api object for backward compatibility)
const api = {
  defaults: { headers: { common: {} } },
};

export default api;
