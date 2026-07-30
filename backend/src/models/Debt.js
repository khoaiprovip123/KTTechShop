const mongoose = require('mongoose');

const debtSchema = new mongoose.Schema({
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true
  },
  
  // Debt Info
  totalDebt: {
    type: Number,
    default: 0
  },
  paidAmount: {
    type: Number,
    default: 0
  },
  remainingAmount: {
    type: Number,
    default: 0
  },
  
  // Related Orders
  orders: [{
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order'
    },
    orderNumber: String,
    amount: Number,
    paidAmount: {
      type: Number,
      default: 0
    },
    createdAt: Date
  }],
  
  // Payment History
  payments: [{
    payment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Payment'
    },
    amount: Number,
    paidAt: Date,
    method: String,
    note: String,
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin'
    }
  }],
  
  // Status
  status: {
    type: String,
    enum: ['active', 'completed', 'overdue', 'cancelled'],
    default: 'active'
  },
  
  // Due Date
  dueDate: Date,
  isOverdue: {
    type: Boolean,
    default: false
  },
  
  // Notes
  notes: String,
  
  // Audit
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  },
  lastUpdatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  }
}, {
  timestamps: true
});

// Virtual for overdue status
debtSchema.virtual('isOverdueCalculated').get(function() {
  if (this.dueDate && this.remainingAmount > 0) {
    return new Date() > this.dueDate;
  }
  return false;
});

debtSchema.index({ customer: 1 });
debtSchema.index({ status: 1 });

module.exports = mongoose.model('Debt', debtSchema);
