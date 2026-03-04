const Service = require('../models/Service');
const Salon = require('../models/Salon');

// @desc    Get services for a salon
// @route   GET /api/services/salon/:salonId
const getServicesBySalon = async (req, res) => {
  try {
    const services = await Service.find({
      salon: req.params.salonId,
      isActive: true,
    }).sort({ category: 1, price: 1 });
    res.json(services);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Add a new service
// @route   POST /api/services
const createService = async (req, res) => {
  try {
    const salon = await Salon.findOne({ owner: req.user._id });
    if (!salon) {
      return res.status(404).json({ message: 'You need to register a salon first' });
    }

    const service = await Service.create({
      ...req.body,
      salon: salon._id,
    });

    res.status(201).json(service);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a service
// @route   PUT /api/services/:id
const updateService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id).populate('salon');
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    if (service.salon.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const updatedService = await Service.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true, runValidators: true }
    );

    res.json(updatedService);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a service
// @route   DELETE /api/services/:id
const deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id).populate('salon');
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    if (service.salon.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Service.findByIdAndDelete(req.params.id);
    res.json({ message: 'Service removed' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get my salon services (for owner)
// @route   GET /api/services/my
const getMyServices = async (req, res) => {
  try {
    const salon = await Salon.findOne({ owner: req.user._id });
    if (!salon) {
      return res.status(404).json({ message: 'No salon found' });
    }
    const services = await Service.find({ salon: salon._id }).sort({ category: 1 });
    res.json(services);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getServicesBySalon,
  createService,
  updateService,
  deleteService,
  getMyServices,
};
