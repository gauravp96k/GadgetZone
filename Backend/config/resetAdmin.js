import mongoose from "mongoose";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import connectDB from "../config/db.js";

const resetAdmin = async () => {
  try {
    await connectDB();

    // Delete old admin(s)
    await User.deleteMany({ role: "admin" });
    console.log("✅ Old admin user(s) deleted");

    // Create fresh admin
    const hashedPassword = await bcrypt.hash("admin123", 10);

    const admin = await User.create({
      name: "Super Admin",
      email: "admin@gadgetzone.com",
      password: hashedPassword,
      role: "admin"
    });

    console.log("✅ New admin created successfully!");
    console.log("📧 Email: admin@gadgetzone.com");
    console.log("🔑 Password: admin123");
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
};

resetAdmin();