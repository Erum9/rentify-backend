const pool = require('../config/db');

const createShop = async (req, res) => {
    console.log('Request body:', req.body);  // <-- ADD THIS
  try {
    const { user_id, shop_name, description } = req.body;

    const result = await pool.query(
      'INSERT INTO shops (user_id, shop_name, description) VALUES ($1,$2,$3) RETURNING *',
      [user_id, shop_name, description]
    );

    res.status(201).json({
      message: 'Shop created successfully, waiting for admin approval',
      shop: result.rows[0]
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getAllShops = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM shops');
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const updateShopStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    await pool.query(
      'UPDATE shops SET status=$1 WHERE id=$2',
      [status, id]
    );

    res.json({ message: 'Shop status updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createShop, getAllShops, updateShopStatus };
