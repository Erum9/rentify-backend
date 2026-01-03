const express = require('express');
const router = express.Router();
const {
  createShop,
  getAllShops,
  updateShopStatus
} = require('../controllers/shopController');

router.post('/', createShop);
router.get('/', getAllShops);
router.put('/:id/status', updateShopStatus);

module.exports = router;
