const mongoose = require('mongoose');

const salonSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: [true, 'Please add a salon name'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
  },
  address: {
    type: String,
    required: [true, 'Please add an address'],
  },
  city: {
    type: String,
    required: [true, 'Please add a city'],
    lowercase: true,
  },
  state: {
    type: String,
    required: [true, 'Please add a state'],
  },
  pincode: {
    type: String,
    required: [true, 'Please add a pincode'],
    match: [/^\d{6}$/, 'Please add a valid 6-digit pincode'],
  },
  phone: {
    type: String,
    required: [true, 'Please add a phone number'],
  },
  email: {
    type: String,
    default: '',
  },
  images: [{
    type: String,
  }],
  coverImage: {
    type: String,
    default: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800',
  },
  category: {
    type: String,
    enum: ['unisex', 'men', 'women'],
    default: 'unisex',
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  totalReviews: {
    type: Number,
    default: 0,
  },
  openTime: {
    type: String,
    default: '09:00',
  },
  closeTime: {
    type: String,
    default: '21:00',
  },
  daysOpen: {
    type: [String],
    default: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  },
  facilities: [{
    type: String,
  }],
  isActive: {
    type: Boolean,
    default: true,
  },
}, { timestamps: true });

salonSchema.index({ city: 1 });
salonSchema.index({ name: 'text', city: 'text' });

module.exports = mongoose.model('Salon', salonSchema);
