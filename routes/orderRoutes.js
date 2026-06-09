const express = require("express");
const router = express.Router();

const orderController = require("../controllers/orderController");


//  Create Order
router.post("/", orderController.createOrder);


//  Get Orders by Shop
router.get("/shop/:shop_id", orderController.getOrdersByShop);


//  Update Order Status
router.put("/:orderId", orderController.updateOrderStatus);


//  Get Orders by Customer 
router.get("/customer/:customer_id", orderController.getOrdersByCustomer);


module.exports = router;