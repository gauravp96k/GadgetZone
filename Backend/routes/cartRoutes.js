import express from "express";
import Cart from "../models/Cart.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get user cart
router.get("/", protect, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id }).populate("products.productId");
    if (!cart) {
      return res.json({ products: [] });
    }
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Add product to cart
router.post("/add", protect, async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    let cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) {
      cart = await Cart.create({
        userId: req.user._id,
        products: [{ productId, quantity }]
      });
    } else {
      const index = cart.products.findIndex(
        (p) => p.productId.toString() === productId
      );
      if (index > -1) {
        cart.products[index].quantity += quantity;
      } else {
        cart.products.push({ productId, quantity });
      }
      await cart.save();
    }

    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Update quantity
router.post("/update", protect, async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    let cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) return res.status(400).json({ message: "Cart not found" });

    const index = cart.products.findIndex(
      (p) => p.productId.toString() === productId
    );

    if (index > -1) {
      cart.products[index].quantity = quantity;
      await cart.save();
    }

    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Remove from cart
router.post("/remove", protect, async (req, res) => {
  try {
    const { productId } = req.body;
    let cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) return res.status(400).json({ message: "Cart empty" });

    cart.products = cart.products.filter(
      (p) => p.productId.toString() !== productId
    );
    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;