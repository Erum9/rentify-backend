const pool = require('../config/db');
const path = require('path');

//  Shopkeeper submits payment
const submitPayment = async (req, res) => {
  try {
    const { shop_id, amount } = req.body;

    // Get uploaded file name
    const receipt_image = req.file ? req.file.filename : null;

    if (!receipt_image) {
      return res.status(400).json({ message: "Please upload a receipt image" });
    }

    const result = await pool.query(
      `INSERT INTO payments (shop_id, amount, receipt_image, status)
       VALUES ($1, $2, $3, 'pending')
       RETURNING *`,
      [shop_id, amount, receipt_image]
    );

    res.status(201).json({
      message: "Payment submitted successfully",
      payment: result.rows[0]
    });

  } catch (err) {
    console.error("Submit Payment Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

//  Get all payments (admin)
const getAllPayments = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT payments.*, shops.shop_name
       FROM payments
       LEFT JOIN shops ON payments.shop_id = shops.id
       ORDER BY payments.created_at DESC`
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Get Payments Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

//  Get payments by shop (shopkeeper)
const getPaymentsByShop = async (req, res) => {
  try {
    const { shop_id } = req.params;
    const result = await pool.query(
      `SELECT * FROM payments WHERE shop_id = $1 ORDER BY created_at DESC`,
      [shop_id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Get Shop Payments Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

//  Admin approves payment
const approvePayment = async (req, res) => {
  try {
    const { id } = req.params;

    // Update payment status to approved
    await pool.query(
      `UPDATE payments SET status = 'approved' WHERE id = $1`,
      [id]
    );

    // Get shop_id from this payment
    const payment = await pool.query(
      `SELECT shop_id FROM payments WHERE id = $1`,
      [id]
    );

    const shop_id = payment.rows[0].shop_id;

    // Also activate the shop
    await pool.query(
      `UPDATE shops SET is_active = true, status = 'approved' WHERE id = $1`,
      [shop_id]
    );

    res.json({ message: "Payment approved and shop activated!" });

  } catch (err) {
    console.error("Approve Payment Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Admin rejects payment
const rejectPayment = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      `UPDATE payments SET status = 'rejected' WHERE id = $1`,
      [id]
    );

    res.json({ message: "Payment rejected!" });

  } catch (err) {
    console.error("Reject Payment Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  submitPayment,
  getAllPayments,
  getPaymentsByShop,
  approvePayment,
  rejectPayment
};