const Booking = require('../models/Booking');
const Salon = require('../models/Salon');
const Service = require('../models/Service');

// @desc    Create a new booking
// @route   POST /api/bookings
const createBooking = async (req, res) => {
  try {
    const { salonId, serviceId, date, timeSlot, customerName, customerPhone, notes } = req.body;

    const salon = await Salon.findById(salonId);
    if (!salon) {
      return res.status(404).json({ message: 'Salon not found' });
    }

    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    // Check if time slot is already booked
    const existingBooking = await Booking.findOne({
      salon: salonId,
      date: new Date(date),
      timeSlot,
      status: { $nin: ['cancelled'] },
    });

    if (existingBooking) {
      return res.status(400).json({ message: 'This time slot is already booked' });
    }

    const booking = await Booking.create({
      customer: req.user._id,
      salon: salonId,
      service: serviceId,
      date: new Date(date),
      timeSlot,
      amount: service.price,
      customerName: customerName || req.user.name,
      customerPhone: customerPhone || req.user.phone,
      notes: notes || '',
    });

    const populatedBooking = await Booking.findById(booking._id)
      .populate('salon', 'name address city phone')
      .populate('service', 'name price duration category')
      .populate('customer', 'name email phone');

    res.status(201).json(populatedBooking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get user's bookings
// @route   GET /api/bookings/my
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ customer: req.user._id })
      .populate('salon', 'name address city coverImage phone')
      .populate('service', 'name price duration category')
      .sort({ date: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get salon bookings (for owner)
// @route   GET /api/bookings/salon/:salonId
const getSalonBookings = async (req, res) => {
  try {
    const salon = await Salon.findById(req.params.salonId);
    if (!salon) {
      return res.status(404).json({ message: 'Salon not found' });
    }
    if (salon.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { status, date } = req.query;
    let query = { salon: req.params.salonId };

    if (status) query.status = status;
    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      query.date = { $gte: startDate, $lte: endDate };
    }

    const bookings = await Booking.find(query)
      .populate('customer', 'name email phone')
      .populate('service', 'name price duration category')
      .sort({ date: -1, timeSlot: 1 });

    res.json(bookings);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
const updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('salon');
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.salon.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    booking.status = req.body.status;
    await booking.save();

    const updatedBooking = await Booking.findById(booking._id)
      .populate('customer', 'name email phone')
      .populate('service', 'name price duration category')
      .populate('salon', 'name address city');

    res.json(updatedBooking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Cancel booking (customer)
// @route   PUT /api/bookings/:id/cancel
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    if (booking.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    if (booking.status === 'completed') {
      return res.status(400).json({ message: 'Cannot cancel a completed booking' });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get booked slots for a salon on a date
// @route   GET /api/bookings/slots/:salonId/:date
const getBookedSlots = async (req, res) => {
  try {
    const { salonId, date } = req.params;
    const startDate = new Date(date);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(date);
    endDate.setHours(23, 59, 59, 999);

    const bookings = await Booking.find({
      salon: salonId,
      date: { $gte: startDate, $lte: endDate },
      status: { $nin: ['cancelled'] },
    }).select('timeSlot');

    const bookedSlots = bookings.map(b => b.timeSlot);
    res.json(bookedSlots);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getSalonBookings,
  updateBookingStatus,
  cancelBooking,
  getBookedSlots,
};
