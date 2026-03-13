import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { 
    type: String, required: true,
    enum: ["mobile","laptop","headphone","camera","keyboard","mouse","smartwatch","tablet","speaker","monitor"]
  },
  price: { type: Number, required: true },
  image: { type: String },
  stock: { type: Number, default: 10 },
  specs: { type: Object, required: true },
  isApproved: { type: Boolean, default: false },
  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: "User",required: true }
}, { timestamps: true });

export default mongoose.model("Product", productSchema);
