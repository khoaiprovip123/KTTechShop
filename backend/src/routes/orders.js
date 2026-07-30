const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Customer = require('../models/Customer');
const Product = require('../models/Product');
const InventoryTransaction = require('../models/InventoryTransaction');
const Payment = require('../models/Payment');
const { protect, hasPermission } = require('../middleware/auth');
const { generateOrderNumber, createVnpayUrl } = require('../utils/helpers');

// @route   GET /api/orders
// @desc    Get all orders with filtering
// @access  Private (manage_orders permission)
router.get('/', protect, hasPermission('manage_orders'), async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 20;
    const skip = (page - 1) * limit;

    let query = {};

    // Filter by status
    if (req.query.status) {
      query.status = req.query.status;
    }

    // Filter by payment status
    if (req.query.paymentStatus) {
      query.paymentStatus = req.query.paymentStatus;
    }

    // Filter by customer
    if (req.query.customer) {
      query.customer = req.query.customer;
    }

    // Filter by branch
    if (req.query.branch) {
      query.branch = req.query.branch;
    }

    // Filter by date range
    if (req.query.startDate || req.query.endDate) {
      query.createdAt = {};
      if (req.query.startDate) query.createdAt.$gte = new Date(req.query.startDate);
      if (req.query.endDate) query.createdAt.$lte = new Date(req.query.endDate);
    }

    // Search by order number or customer phone
    if (req.query.search) {
      query.$or = [
        { orderNumber: { $regex: req.query.search, $options: 'i' } },
        { 'customerInfo.phone': { $regex: req.query.search, $options: 'i' } }
      ];
    }

    const orders = await Order.find(query)
      .populate('customer', 'fullName phone email')
      .populate('branch', 'name code')
      .populate('items.product', 'name sku thumbnail')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Order.countDocuments(query);

    res.status(200).json({
      success: true,
      data: orders,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/orders/:id
// @desc    Get single order
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('customer', 'fullName phone email address')
      .populate('branch', 'name code address phone')
      .populate('items.product', 'name sku images specifications')
      .populate('payments.createdBy', 'fullName');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy đơn hàng'
      });
    }

    res.status(200).json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/orders
// @desc    Create new order
// @access  Public (for customers) / Private (for admin)
router.post('/', async (req, res) => {
  try {
    const {
      customerId,
      branchId,
      items,
      shippingAddress,
      shippingMethod,
      paymentMethod,
      customerNote,
      discountCode
    } = req.body;

    // Validate items
    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Giỏ hàng trống'
      });
    }

    // Get customer info
    const customer = await Customer.findById(customerId);
    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy khách hàng'
      });
    }

    // Calculate totals and validate stock
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      
      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Không tìm thấy sản phẩm: ${item.productId}`
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Sản phẩm "${product.name}" không đủ tồn kho`
        });
      }

      const unitPrice = product.promotionalPrice || product.retailPrice;
      const itemSubtotal = unitPrice * item.quantity;
      subtotal += itemSubtotal;

      orderItems.push({
        product: product._id,
        productName: product.name,
        productSku: product.sku,
        variant: item.variant,
        quantity: item.quantity,
        unitPrice,
        subtotal: itemSubtotal
      });
    }

    // Calculate final total
    const shippingFee = shippingMethod === 'pickup' ? 0 : (req.body.shippingFee || 30000);
    const discountAmount = req.body.discountAmount || 0;
    const totalAmount = subtotal + shippingFee - discountAmount;

    // Generate order number
    const orderNumber = generateOrderNumber();

    // Create order
    const order = await Order.create({
      orderNumber,
      customer: customerId,
      branch: branchId,
      items: orderItems,
      subtotal,
      discountAmount,
      discountCode,
      shippingFee,
      totalAmount,
      customerInfo: {
        fullName: customer.fullName,
        phone: customer.phone,
        email: customer.email,
        address: customer.address?.fullAddress
      },
      shippingAddress,
      shippingMethod,
      paymentMethod,
      customerNote,
      createdBy: req.admin?._id || null,
      source: req.body.source || 'website'
    });

    // Update product stock
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity, soldCount: item.quantity }
      });

      // Create inventory transaction
      await InventoryTransaction.create({
        product: item.product,
        branch: branchId,
        type: 'export',
        quantity: -item.quantity,
        previousStock: await Product.findById(item.product).then(p => p.stock + item.quantity),
        currentStock: await Product.findById(item.product).then(p => p.stock),
        reason: `Xuất kho cho đơn hàng ${orderNumber}`,
        referenceType: 'sales_order',
        referenceId: order._id,
        performedBy: req.admin?._id || customerId
      });
    }

    // Update customer stats
    await Customer.findByIdAndUpdate(customerId, {
      $inc: {
        totalPurchases: 1,
        totalSpent: totalAmount
      }
    });

    res.status(201).json({
      success: true,
      message: 'Tạo đơn hàng thành công',
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   PUT /api/orders/:id/status
// @desc    Update order status
// @access  Private (manage_orders permission)
router.put('/:id/status', protect, hasPermission('manage_orders'), async (req, res) => {
  try {
    const { status, note } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy đơn hàng'
      });
    }

    order.status = status;
    if (note) order.adminNote = note;

    // Set timestamps based on status
    if (status === 'confirmed' && !order.confirmedAt) {
      order.confirmedAt = new Date();
    }
    if (status === 'shipping' && !order.shippedAt) {
      order.shippedAt = new Date();
      order.isShipped = true;
    }
    if (status === 'delivered' && !order.deliveredAt) {
      order.deliveredAt = new Date();
      order.isCompleted = true;
    }
    if (status === 'cancelled' && !order.cancelledAt) {
      order.cancelledAt = new Date();
      // Restore stock for cancelled orders
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity }
        });
      }
    }

    await order.save();

    res.status(200).json({
      success: true,
      message: 'Cập nhật trạng thái đơn hàng thành công',
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/orders/:id/payment-url
// @desc    Generate payment URL (VNPay)
// @access  Public/Private
router.post('/:id/payment-url', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy đơn hàng'
      });
    }

    if (order.paymentMethod !== 'vnpay') {
      return res.status(400).json({
        success: false,
        message: 'Phương thức thanh toán không phải VNPay'
      });
    }

    const paymentUrl = createVnpayUrl(order);

    res.status(200).json({
      success: true,
      data: { paymentUrl }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
