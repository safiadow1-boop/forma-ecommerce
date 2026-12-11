import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    name: String,
    image: String,
    price: Number,
    quantity: { type: Number, min: 1 }
  }],
  shippingAddress: {
    fullName: String, phone: String, address: String, city: String
  },
  total: { type: Number, required: true },
  status: { type: String, enum: ["pending", "processing", "shipped", "delivered"], default: "pending" }
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
