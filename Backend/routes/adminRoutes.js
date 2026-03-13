import express from "express";
import Product from "../models/Product.js";
import User from "../models/User.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get pending products with seller info
router.get("/pending", protect, admin, async (req, res) => {
  try {
    const products = await Product.find({ isApproved: false })
      .populate("sellerId", "name email");
    
    // Map to include seller info even if fields don't exist
    const productsWithSeller = products.map(p => ({
      ...p.toObject(),
      sellerName: p.sellerName || p.sellerId?.name || "Unknown",
      sellerEmail: p.sellerEmail || p.sellerId?.email || "N/A"
    }));
    
    res.json(productsWithSeller);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get all approved products with seller info
router.get("/approved", protect, admin, async (req, res) => {
  try {
    const products = await Product.find({ isApproved: true })
      .populate("sellerId", "name email");
    
    // Map to include seller info even if fields don't exist
    const productsWithSeller = products.map(p => ({
      ...p.toObject(),
      sellerName: p.sellerName || p.sellerId?.name || "Unknown",
      sellerEmail: p.sellerEmail || p.sellerId?.email || "N/A"
    }));
    
    res.json(productsWithSeller);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get all sellers
router.get("/sellers", protect, admin, async (req, res) => {
  try {
    const sellers = await User.find({ role: "seller" })
      .select("-password")
      .sort({ createdAt: -1 });
    res.json(sellers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Approve product
router.put("/approve/:id", protect, admin, async (req, res) => {
  try {
    await Product.findByIdAndUpdate(req.params.id, { isApproved: true });
    res.json({ message: "Product approved" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// REJECT a product
router.delete("/reject/:id", protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    await product.deleteOne();
    res.json({ message: "Product rejected and deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE approved product (new route)
router.delete("/delete/:id", protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    await product.deleteOne();
    res.json({ message: "Product deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;