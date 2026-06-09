const pool = require("../config/db");


// Create Order
exports.createOrder = async (req, res) => {
  const { customer_id, shop_id, product_id } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO orders (customer_id, shop_id, product_id, status)
       VALUES ($1, $2, $3, 'pending')
       RETURNING *`,
      [customer_id, shop_id, product_id]
    );

    res.status(201).json(result.rows[0]);

  } catch (err) {
    console.error("Create Order Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};



// Get Orders by Shop
exports.getOrdersByShop = async (req, res) => {
  const { shop_id } = req.params;

  try {
    const result = await pool.query(
      `SELECT 
        orders.*, 
        products.name AS product_name,
        users.name AS customer_name
       FROM orders
       JOIN products ON orders.product_id = products.id
       JOIN users ON orders.customer_id = users.id
       WHERE orders.shop_id = $1
       ORDER BY orders.created_at DESC`,
      [shop_id]
    );

    res.json(result.rows);

  } catch (err) {
    console.error("Get Orders Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};



// Update Order Status
exports.updateOrderStatus = async (req, res) => {
  const { orderId } = req.params;
  const { status } = req.body;

  try {
    const result = await pool.query(
      "UPDATE orders SET status = $1 WHERE id = $2 RETURNING *",
      [status, orderId]
    );

    if (result.rows.length === 0)
      return res.status(404).json({ message: "Order not found" });

    res.json(result.rows[0]);

  } catch (err) {
    console.error("Update Order Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};


//  Get Orders by Customer 
exports.getOrdersByCustomer = async (req, res) => {
  const { customer_id } = req.params;

  try {
    const result = await pool.query(
      `SELECT
        orders.*,
        products.name AS product_name,
        products.price AS price,
        products.image AS product_image
       FROM orders
       LEFT JOIN products ON orders.product_id = products.id
       WHERE orders.customer_id = $1
       ORDER BY orders.created_at DESC`,
      [customer_id]
    );

    res.json(result.rows);

  } catch (err) {
    console.error("Get Customer Orders Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};