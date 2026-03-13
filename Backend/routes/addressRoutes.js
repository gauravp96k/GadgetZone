import express from "express";
import Address from "../models/Address.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get user's addresses
router.get("/", protect, async (req, res) => {
  try {
    const addresses = await Address.find({ userId: req.user._id }).sort({
      isDefault: -1,
      createdAt: -1,
    });
    res.json(addresses);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Add new address
router.post("/", protect, async (req, res) => {
  try {
    const { fullName, phone, addressLine, city, state, pincode, isDefault } =
      req.body;

    // If this is set as default, unset other defaults
    if (isDefault) {
      await Address.updateMany(
        { userId: req.user._id },
        { isDefault: false }
      );
    }

    const address = await Address.create({
      userId: req.user._id,
      fullName,
      phone,
      addressLine,
      city,
      state,
      pincode,
      isDefault,
    });

    res.json(address);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Delete address
router.delete("/:id", protect, async (req, res) => {
  try {
    const address = await Address.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!address) {
      return res.status(404).json({ message: "Address not found" });
    }

    await address.deleteOne();
    res.json({ message: "Address deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;