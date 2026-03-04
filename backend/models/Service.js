const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  salon: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Salon',
    required: true,
  },
  name: {
    type: String,
    required: [true, 'Please add a service name'],
    trim: true,
  },
  description: {
    type: String,
    default: '',
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: ['Hair', 'Skin', 'Nails', 'Spa', 'Makeup', 'Beard', 'Massage', 'Waxing', 'Facial', 'Other'],
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
    min: 0,
  },
  duration: {
    type: Number,
    required: [true, 'Please add duration in minutes'],
    min: 10,
  },
  gender: {
    type: String,
    enum: ['men', 'women', 'unisex'],
    default: 'unisex',
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);
