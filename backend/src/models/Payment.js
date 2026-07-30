const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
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
  
  // Payment Info
  amount: {
    type: Number,
    required: true
  },
  paymentMethod: {
    type: String,
    enum: ['cash', 'bank_transfer', 'vnpay', 'momo', 'zalopay', 'cod', 'credit'],
    required: true
  },
  paymentType: {
    type: String,
    enum: ['order_payment', 'debt_payment', 'deposit', 'refund'],
    default: 'order_payment'
  },
  
  // Transaction Info
  transactionId: String,
  bankTransactionId: String,
  qrCodeData: String,
  bankAccount: String,
  bankName: String,
  
  // Status
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed', 'refunded'],
    default: 'pending'
  },
  
  // Gateway Response
  gatewayResponse: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  },
  
  // Notes
  note: String,
  failureReason: String,
  
  // Timestamps
  paidAt: Date,
  confirmedAt: Date,
  refundedAt: Date,
  
  // Audit
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  },
  confirmedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  }
}, {
  timestamps: true
});

paymentSchema.index({ order: 1 });
paymentSchema.index({ customer: 1 });
paymentSchema.index({ transactionId: 1 });
paymentSchema.index({ status: 1 });
paymentSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Payment', paymentSchema);
