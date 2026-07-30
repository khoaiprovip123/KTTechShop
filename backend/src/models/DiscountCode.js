const mongoose = require('mongoose');

const discountCodeSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  description: String,
  
  // Discount Type
  discountType: {
    type: String,
    enum: ['percentage', 'fixed_amount'],
    required: true
  },
  value: {
    type: Number,
    required: true
  },
  maxDiscountAmount: Number,
  
  // Conditions
  minOrderAmount: {
    type: Number,
    default: 0
  },
  maxUsagePerCustomer: {
    type: Number,
    default: 1
  },
  maxUsageTotal: Number,
  
  // Validity
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  
  // Applicable Products/Categories
  applicableProducts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],
  applicableCategories: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
  }],
  excludedProducts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],
  
  // Customer Restrictions
  customerLevels: [{
    type: String,
    enum: ['bronze', 'silver', 'gold', 'platinum']
  }],
  newCustomersOnly: {
    type: Boolean,
    default: false
  },
  
  // Usage Stats
  usageCount: {
    type: Number,
    default: 0
  },
  
  // Status
  isActive: {
    type: Boolean,
    default: true
  },
  
  // Audit
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  }
}, {
  timestamps: true
});

discountCodeSchema.index({ code: 1 });
discountCodeSchema.index({ isActive: 1 });
discountCodeSchema.index({ startDate: 1, endDate: 1 });

module.exports = mongoose.model('DiscountCode', discountCodeSchema);
