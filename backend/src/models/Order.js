const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true
  },
  branch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Branch',
    required: true
  },
  
  // Order Items
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    productName: String,
    productSku: String,
    variant: String,
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    unitPrice: {
      type: Number,
      required: true
    },
    discount: {
      type: Number,
      default: 0
    },
    subtotal: {
      type: Number,
      required: true
    }
  }],
  
  // Pricing
  subtotal: {
    type: Number,
    required: true,
    default: 0
  },
  discountAmount: {
    type: Number,
    default: 0
  },
  discountCode: String,
  shippingFee: {
    type: Number,
    default: 0
  },
  taxAmount: {
    type: Number,
    default: 0
  },
  totalAmount: {
    type: Number,
    required: true
  },
  
  // Customer Info (snapshot at order time)
  customerInfo: {
    fullName: String,
    phone: String,
    email: String,
    address: String
  },
  
  // Shipping
  shippingAddress: {
    street: String,
    ward: String,
    district: String,
    city: String,
    fullAddress: String,
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: [Number]
    },
    notes: String
  },
  shippingMethod: {
    type: String,
    enum: ['pickup', 'delivery', 'ship_cod'],
    default: 'delivery'
  },
  shippingPartner: String,
  trackingNumber: String,
  estimatedDeliveryDate: Date,
  
  // Payment
  paymentMethod: {
    type: String,
    enum: ['cash', 'bank_transfer', 'vnpay', 'momo', 'zalopay', 'cod', 'credit'],
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'partial', 'paid', 'refunded', 'failed'],
    default: 'pending'
  },
  payments: [{
    method: String,
    amount: Number,
    transactionId: String,
    paidAt: Date,
    note: String,
    qrCodeData: String
  }],
  
  // Order Status
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'processing', 'shipping', 'delivered', 'cancelled', 'returned'],
    default: 'pending'
  },
  cancellationReason: String,
  returnReason: String,
  
  // Notes
  customerNote: String,
  adminNote: String,
  
  // Staff
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  },
  
  // Timeline
  confirmedAt: Date,
  shippedAt: Date,
  deliveredAt: Date,
  cancelledAt: Date,
  
  // Source
  source: {
    type: String,
    enum: ['website', 'mobile_app', 'store', 'phone', 'social_media'],
    default: 'website'
  },
  
  isPaid: {
    type: Boolean,
    default: false
  },
  isShipped: {
    type: Boolean,
    default: false
  },
  isCompleted: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for item count
orderSchema.virtual('itemCount').get(function() {
  return this.items.reduce((sum, item) => sum + item.quantity, 0);
});

// Indexes
orderSchema.index({ orderNumber: 1 });
orderSchema.index({ customer: 1 });
orderSchema.index({ status: 1 });
orderSchema.index({ paymentStatus: 1 });
orderSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Order', orderSchema);
