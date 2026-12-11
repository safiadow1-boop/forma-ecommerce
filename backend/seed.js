import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./src/models/Product.js";

dotenv.config();
const products = [
  { name: "Everyday Minimal Watch", category: "Accessories", price: 4200, stock: 12, featured: true, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900", description: "A clean, versatile watch designed to complement your everyday style." },
  { name: "Classic Leather Bag", category: "Accessories", price: 6800, stock: 8, featured: true, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900", description: "A timeless carry-all with a simple silhouette and everyday practicality." },
  { name: "Studio Headphones", category: "Electronics", price: 5500, stock: 15, featured: true, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900", description: "Comfortable over-ear headphones for music, calls and focused work." },
  { name: "Ceramic Coffee Set", category: "Home", price: 2800, stock: 10, featured: false, image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=900", description: "A modern ceramic set that brings a little calm to your coffee ritual." },
  { name: "Daily Sneakers", category: "Fashion", price: 4900, stock: 9, featured: false, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900", description: "Lightweight everyday sneakers with a clean, comfortable profile." },
  { name: "Desk Lamp", category: "Home", price: 3200, stock: 7, featured: false, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900", description: "A warm, focused light for your desk, reading nook or bedside table." }
];

try {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log("Demo products added.");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
