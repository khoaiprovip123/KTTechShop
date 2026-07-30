const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true
  },
  branch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Branch'
  },
  
  // Cart Items
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    productName: String,
    productSku: String,
    thumbnail: String,
    variant: String,
    attributes: {
      type: Map,
      of: String
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
      default: 1
    },
    unitPrice: {
      type: Number,
      required: true
    },
    promotionalPrice: Number,
    subtotal: {
      type: Number,
      required: true
    }
  }],
  
  // Pricing Summary
  subtotal: {
    type: Number,
    default: 0
  },
  discountAmount: {
    type: Number,
    default: 0
  },
  shippingFee: {
    type: Number,
    default: 0
  },
  totalAmount: {
    type: Number,
    default: 0
  },
  
  // Discount Code
  discountCode: {
    code: String,
    discount: Number,
    appliedAt: Date
  },
  
  // Notes
  note: String,
  
  // Expiration
  expiresAt: Date,
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Virtual for item count
cartSchema.virtual('itemCount').get(function() {
  return this.items.reduce((sum, item) => sum + item.quantity, 0);
});

// Indexes
cartSchema.index({ customer: 1 });
cartSchema.index({ isActive: 1 });

module.exports = mongoose.model('Cart', cartSchema);
