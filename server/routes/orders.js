import express from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { auth, authWithUser } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authWithUser, async (req, res) => {
  try {
    const { address, items } = req.body;

    if (!address || !items?.length) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    let total = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${item.productId}` });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for ${product.name}` });
      }

      orderItems.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
      });

      total += product.price * item.quantity;
      product.stock -= item.quantity;
      await product.save();
    }

    const order = await Order.create({
      user: req.user._id,
      customerName: req.user.name,
      email: req.user.email,
      address,
      items: orderItems,
      total,
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/my', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
