import express from "express";
import Product from "../models/Product.js";
import { protect, seller } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET categories 
router.get("/categories", async (req, res) => {
  try {
    const categories = await Product.aggregate([
      {
        $group: {
          _id: "$category",
          image: { $first: "$image" }
        }
      }
    ]);
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET seller's products 
router.get("/my-products", protect, seller, async (req, res) => {
  try {
    const products = await Product.find({ sellerId: req.user._id });
    console.log("PRODUCTS FOUND:", products);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET single product by ID 
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET approved products (with search and category filters)
router.get("/", async (req, res) => {
  try {
    const { category, keyword } = req.query;

    let filter = { isApproved: true };

    if (keyword) {
      const search = keyword.toLowerCase().trim();

      // singular version (remove trailing s only if more than 3 letters)
      const singular =
        search.length > 3 && search.endsWith("s")
          ? search.slice(0, -1)
          : search;

      filter = {
        isApproved: true,
        $or: [
          { name: { $regex: search, $options: "i" } },
          { name: { $regex: singular, $options: "i" } },
          { category: { $regex: search, $options: "i" } },
          { category: { $regex: singular, $options: "i" } }
        ]
      };
    }

    if (category) {
      filter.category = category.toLowerCase().trim();
    }

    const products = await Product.find(filter);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST add product seller ch add krnr
router.post("/", protect, seller, async (req, res) => {
  try {
    const product = new Product({
      ...req.body,
      sellerId: req.user._id,
      sellerName: req.user.name,
      sellerEmail: req.user.email,
      isApproved: false
    });
    await product.save();
    res.json({ message: "Product submitted for admin approval", product });
  } catch (err) {
    res.status(500).json({ message: "Error adding product" });
  }
});

// DELETE product (Seller only – own product)
router.delete("/:id", protect, seller, async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      sellerId: req.user._id,
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await product.deleteOne();
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router; 