const pool = require('../config/db');

// CREATE SHOP
const createShop = async (req, res) => {
  try {
    const { user_id, shop_name } = req.body;
    const result = await pool.query(
      'INSERT INTO shops (user_id, shop_name, status) VALUES ($1, $2, $3) RETURNING *',
      [user_id, shop_name, 'pending']
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET ALL SHOPS
const getAllShops = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM shops');
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// UPDATE SHOP STATUS (general)
const updateShopStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const result = await pool.query(
      'UPDATE shops SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET PENDING SHOPS (admin)
const getPendingShops = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM shops WHERE status = 'pending'"
    );
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// APPROVE SHOP (admin)
const approveShop = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "UPDATE shops SET status = 'approved' WHERE id = $1 RETURNING *",
      [id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// EXPORT ALL FUNCTIONS AT ONCE
module.exports = {
  createShop,
  getAllShops,
  updateShopStatus,
  getPendingShops,
  approveShop
};
