const express = require('express');
const router = express.Router();
const {
  getServicesBySalon,
  createService,
  updateService,
  deleteService,
  getMyServices,
} = require('../controllers/serviceController');
const { protect, ownerOnly } = require('../middleware/auth');

router.get('/salon/:salonId', getServicesBySalon);
router.get('/my', protect, ownerOnly, getMyServices);
router.post('/', protect, ownerOnly, createService);
router.put('/:id', protect, ownerOnly, updateService);
router.delete('/:id', protect, ownerOnly, deleteService);

module.exports = router;
