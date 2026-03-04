const Salon = require('../models/Salon');
const Service = require('../models/Service');

// @desc    Get all salons (with filters)
// @route   GET /api/salons
const getSalons = async (req, res) => {
  try {
    const { city, search, category, page = 1, limit = 12 } = req.query;
    let query = { isActive: true };

    if (city) {
      query.city = city.toLowerCase();
    }
    if (category) {
      query.category = category;
    }
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } },
        { address: { $regex: search, $options: 'i' } },
      ];
    }

    const total = await Salon.countDocuments(query);
    const salons = await Salon.find(query)
      .populate('owner', 'name email')
      .sort({ rating: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({
      salons,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get salon by ID
// @route   GET /api/salons/:id
const getSalonById = async (req, res) => {
  try {
    const salon = await Salon.findById(req.params.id).populate('owner', 'name email phone');
    if (!salon) {
      return res.status(404).json({ message: 'Salon not found' });
    }
    const services = await Service.find({ salon: salon._id, isActive: true });
    res.json({ salon, services });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Register a new salon
// @route   POST /api/salons
const createSalon = async (req, res) => {
  try {
    const existingSalon = await Salon.findOne({ owner: req.user._id });
    if (existingSalon) {
      return res.status(400).json({ message: 'You already have a registered salon' });
    }

    const salon = await Salon.create({
      ...req.body,
      owner: req.user._id,
    });

    res.status(201).json(salon);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update salon
// @route   PUT /api/salons/:id
const updateSalon = async (req, res) => {
  try {
    const salon = await Salon.findById(req.params.id);
    if (!salon) {
      return res.status(404).json({ message: 'Salon not found' });
    }
    if (salon.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this salon' });
    }

    const updatedSalon = await Salon.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true, runValidators: true }
    );

    res.json(updatedSalon);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get my salon (for owner)
// @route   GET /api/salons/my/salon
const getMySalon = async (req, res) => {
  try {
    const salon = await Salon.findOne({ owner: req.user._id });
    if (!salon) {
      return res.status(404).json({ message: 'No salon found. Please register your salon first.' });
    }
    res.json(salon);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get featured/top salons
// @route   GET /api/salons/featured/list
const getFeaturedSalons = async (req, res) => {
  try {
    const salons = await Salon.find({ isActive: true })
      .sort({ rating: -1, totalReviews: -1 })
      .limit(8);
    res.json(salons);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get available cities
// @route   GET /api/salons/cities/list
const getCities = async (req, res) => {
  try {
    const cities = await Salon.distinct('city', { isActive: true });
    res.json(cities);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getSalons,
  getSalonById,
  createSalon,
  updateSalon,
  getMySalon,
  getFeaturedSalons,
  getCities,
};
