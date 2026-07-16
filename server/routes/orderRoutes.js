const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');
const Order = require('../models/Order');
const Menu = require('../models/Menu');
const { sendOrderConfirmation, sendAdminNotification } = require('../utils/emailService');

// Create order - Status PENDING by default
router.post('/', protect, async (req, res) => {
  try {
    const { orderItems, shippingAddress } = req.body;
    
    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    }

    const itemsFromDB = await Menu.find({
      _id: { $in: orderItems.map(item => item.food) }
    });

    const orderItemsWithDetails = orderItems.map(item => {
      const menuItem = itemsFromDB.find(m => m._id.toString() === item.food);
      return {
        food: item.food,
        name: menuItem?.name || 'Unknown Item',
        price: menuItem?.price || 0,
        quantity: item.quantity,
        image: menuItem?.image || '',
      };
    });

    const itemsPrice = orderItemsWithDetails.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const deliveryCharge = itemsPrice >= 5000 ? 0 : 250;
    const totalPrice = itemsPrice + deliveryCharge;

    const order = new Order({
      user: req.user._id,
      items: orderItemsWithDetails,
      shippingAddress: shippingAddress || { city: 'Lahore', state: 'Punjab', zipCode: '54000' },
      paymentMethod: 'Cash on Delivery',
      itemsPrice,
      taxPrice: 0,
      shippingPrice: deliveryCharge,
      totalPrice,
      status: 'Pending',
      isPaid: false,
    });

    const createdOrder = await order.save();
    
    console.log('='.repeat(60));
    console.log('📦 NEW ORDER RECEIVED');
    console.log('Order ID:', createdOrder._id);
    console.log('Customer:', req.user.email);
    console.log('Items:', createdOrder.items.map(i => `${i.name} x${i.quantity}`).join(', '));
    console.log('Total: Rs.', createdOrder.totalPrice);
    console.log('Status: PENDING - Waiting for customer confirmation');
    console.log('='.repeat(60));
    
    res.status(201).json(createdOrder);
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Customer confirms order → Status changes to "Confirmed" → Email sent
router.put('/:id/confirm', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (order.status !== 'Pending') {
      return res.status(400).json({ message: 'Order already confirmed' });
    }

    order.status = 'Confirmed';
    const updatedOrder = await order.save();

    // Send confirmation email to customer
    try {
      await sendOrderConfirmation(updatedOrder, req.user.email);
      console.log('✅ Confirmation email sent to:', req.user.email);
    } catch (emailErr) {
      console.log('⚠️ Email sending failed, but order is confirmed');
      console.error(emailErr);
    }

    // Send notification to admin
    try {
      await sendAdminNotification(updatedOrder, req.user.email);
      console.log('✅ Admin notified at: mahnoorsaleem0001@gmail.com');
    } catch (emailErr) {
      console.log('⚠️ Admin email notification failed');
    }

    console.log('✅ Order confirmed:', updatedOrder._id);
    res.json(updatedOrder);
  } catch (error) {
    console.error('Confirm order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin approves order → Status changes to "Preparing"
router.put('/:id/approve', protect, admin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.status !== 'Confirmed') {
      return res.status(400).json({ message: 'Order must be confirmed first' });
    }

    order.status = 'Preparing';
    const updatedOrder = await order.save();
    
    console.log('✅ Order approved by admin:', updatedOrder._id);
    res.json(updatedOrder);
  } catch (error) {
    console.error('Approve order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get logged in user orders
router.get('/myorders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all orders - Admin only
router.get('/', protect, admin, async (req, res) => {
  try {
    const orders = await Order.find({}).populate('user', 'name email').sort({ createdAt: -1 });
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get order by ID
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');
    if (order) {
      // Check if user owns this order or is admin
      if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Not authorized' });
      }
      res.json(order);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update order status - Admin only
router.put('/:id/status', protect, admin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const validStatuses = ['Pending', 'Confirmed', 'Preparing', 'Ready', 'Completed', 'Cancelled'];
    if (!validStatuses.includes(req.body.status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    order.status = req.body.status;
    
    if (req.body.status === 'Completed') {
      order.deliveredAt = Date.now();
      order.isPaid = true;
      order.paidAt = Date.now();
    }

    const updatedOrder = await order.save();
    console.log(`📝 Order ${updatedOrder._id} status updated to: ${updatedOrder.status}`);
    res.json(updatedOrder);
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;