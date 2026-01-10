const express = require('express');
const router = express.Router();

// IMPORT ALL FUNCTIONS FROM SHOP CONTROLLER ONCE
const {
  createShop,
  getAllShops,
  updateShopStatus,
  getPendingShops,
  approveShop
} = require('../controllers/shopController');

// CREATE SHOP
router.post('/', createShop);

// GET ALL SHOPS
router.get('/', getAllShops);

// UPDATE SHOP STATUS (general)
router.put('/:id/status', updateShopStatus);

// GET PENDING SHOPS (ADMIN)
router.get('/pending', getPendingShops);

// APPROVE SHOP (ADMIN)
router.put('/approve/:id', approveShop);

module.exports = router;
