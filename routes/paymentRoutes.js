const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

const {
  submitPayment,
  getAllPayments,
  getPaymentsByShop,
  approvePayment,
  rejectPayment
} = require('../controllers/paymentController');

//  Multer setup for image upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // save to uploads folder
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });

// Routes
router.post('/submit', upload.single('receipt_image'), submitPayment);
router.get('/all', getAllPayments);
router.get('/shop/:shop_id', getPaymentsByShop);
router.put('/approve/:id', approvePayment);
router.put('/reject/:id', rejectPayment);

module.exports = router;