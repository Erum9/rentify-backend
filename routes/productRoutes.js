const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const {
  getAllProducts,
  getProductsByShop,
  createProduct
} = require("../controllers/productController");

//  Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });

// Routes
router.get("/", getAllProducts);
router.get("/shop/:shopId", getProductsByShop);
router.post("/", upload.single("image"), createProduct); // image upload

module.exports = router;