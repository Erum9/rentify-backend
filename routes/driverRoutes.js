const express = require('express');
const router = express.Router();

const {
    getApprovedOrders,
    acceptOrder,
    deliverOrder,
    getMyOrders
} = require('../controllers/driverController');

// Routes
router.get('/orders', getApprovedOrders);
router.put('/accept/:id', acceptOrder);
router.put('/deliver/:id', deliverOrder);
router.get('/my-orders/:driverId', getMyOrders); 

module.exports = router;