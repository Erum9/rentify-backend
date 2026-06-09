const express = require('express');
const router = express.Router();

const {
  createShop,
  getAllShops,
  updateShopStatus,
  getPendingShops,
  approveShop,
  enableShop,
  disableShop,
  getAllUsers,
  getShopByUserId 
} = require('../controllers/shopController');

// CREATE SHOP
router.post('/', createShop);

// GET ALL SHOPS
router.get('/', getAllShops);

// UPDATE SHOP STATUS
router.put('/:id/status', updateShopStatus);

// GET PENDING SHOPS
router.get('/pending', getPendingShops);

// APPROVE SHOP
router.put('/approve/:id', approveShop);

// ENABLE SHOP
router.put('/enable/:id', enableShop);

// DISABLE SHOP
router.put('/disable/:id', disableShop);

// GET ALL USERS
router.get('/users/all', getAllUsers);

//  GET SHOP BY USER ID
router.get('/user/:user_id', getShopByUserId);

module.exports = router;