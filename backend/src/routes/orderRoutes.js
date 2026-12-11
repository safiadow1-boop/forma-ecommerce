import { Router } from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.post("/", protect, async (req, res, next) => {
  try {
    const { items, shippingAddress } = req.body;
    if (!Array.isArray(items) || items.length === 0)
      return res.status(400).json({ message: "Your cart is empty." });

    const orderItems = [];
    for (const item of items) {
      const product = await Product.findById(item.product);
      const quantity = Number(item.quantity);
      if (!product || !Number.isInteger(quantity) || quantity < 1)
        return res.status(400).json({ message: "One of the cart items is invalid." });
      if (product.stock < quantity)
        return res.status(400).json({ message: `${product.name} does not have enough stock.` });
      orderItems.push({ product: product._id, name: product.name, image: product.image, price: product.price, quantity });
    }

    const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = await Order.create({ user: req.user.id, items: orderItems, shippingAddress, total });
    for (const item of orderItems) await Product.updateOne({ _id: item.product }, { $inc: { stock: -item.quantity } });
    res.status(201).json(order);
  } catch (error) { next(error); }
});

router.get("/mine", protect, async (req, res, next) => {
  try { res.json(await Order.find({ user: req.user.id }).sort({ createdAt: -1 })); }
  catch (error) { next(error); }
});

export default router;
