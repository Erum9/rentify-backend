const pool = require("../config/db");

//  GET ALL PRODUCTS
exports.getAllProducts = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM products ORDER BY id DESC"
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while fetching products" });
  }
};

//  GET PRODUCTS BY SHOP
exports.getProductsByShop = async (req, res) => {
  const { shopId } = req.params;
  try {
    const result = await pool.query(
      "SELECT * FROM products WHERE shop_id = $1 ORDER BY id DESC",
      [shopId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while fetching shop products" });
  }
};

//  CREATE PRODUCT WITH IMAGE
exports.createProduct = async (req, res) => {
  const { name, price, description, shop_id } = req.body;
  const image = req.file ? req.file.filename : null;

  try {
    const result = await pool.query(
      `INSERT INTO products (name, price, description, shop_id, image)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, price, description, shop_id, image]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while creating product" });
  }
};