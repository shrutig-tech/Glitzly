const express = require('express');
const router = express.Router();
const {
  getSalons,
  getSalonById,
  createSalon,
  updateSalon,
  getMySalon,
  getFeaturedSalons,
  getCities,
} = require('../controllers/salonController');
const { protect, ownerOnly } = require('../middleware/auth');

router.get('/featured/list', getFeaturedSalons);
router.get('/cities/list', getCities);
router.get('/my/salon', protect, ownerOnly, getMySalon);
router.get('/', getSalons);
router.get('/:id', getSalonById);
router.post('/', protect, ownerOnly, createSalon);
router.put('/:id', protect, ownerOnly, updateSalon);

module.exports = router;
