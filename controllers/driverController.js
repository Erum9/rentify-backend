const pool = require('../config/db');

// 1. Get approved orders
const getApprovedOrders = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM orders WHERE status = 'approved'"
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Server error" });
    }
};

// 2. Accept order
const acceptOrder = async (req, res) => {
    try {
        const { id } = req.params;
        const { driver_id } = req.body;

        await pool.query(
            "UPDATE orders SET status = 'assigned', driver_id = $1 WHERE id = $2",
            [driver_id, id]
        );

        res.json({ message: "Order assigned" });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Server error" });
    }
};

// 3. Deliver order
const deliverOrder = async (req, res) => {
    try {
        const { id } = req.params;

        await pool.query(
            "UPDATE orders SET status = 'delivered' WHERE id = $1",
            [id]
        );

        res.json({ message: "Order delivered" });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Server error" });
    }
};

// 4. Get my orders 
const getMyOrders = async (req, res) => {
    try {
        const { driverId } = req.params;

        const result = await pool.query(
            "SELECT * FROM orders WHERE driver_id = $1",
            [driverId]
        );

        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = {
    getApprovedOrders,
    acceptOrder,
    deliverOrder,
    getMyOrders
};