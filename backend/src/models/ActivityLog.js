const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema({
  action: {
    type: String,
    required: true
  },
  description: String,
  
  // Actor
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  userName: String,
  userType: {
    type: String,
    enum: ['admin', 'customer'],
    required: true
  },
  
  // Target
  targetType: {
    type: String,
    enum: ['product', 'order', 'customer', 'category', 'brand', 
           'inventory', 'payment', 'setting', 'user', 'branch']
  },
  targetId: {
    type: mongoose.Schema.Types.ObjectId
  },
  targetName: String,
  
  // Changes
  changes: {
    before: mongoose.Schema.Types.Mixed,
    after: mongoose.Schema.Types.Mixed
  },
  
  // Context
  ipAddress: String,
  userAgent: String,
  branchId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Branch'
  },
  
  // Status
  status: {
    type: String,
    enum: ['success', 'failure', 'warning'],
    default: 'success'
  },
  errorMessage: String
}, {
  timestamps: true
});

activityLogSchema.index({ userId: 1 });
activityLogSchema.index({ targetType: 1, targetId: 1 });
activityLogSchema.index({ action: 1 });
activityLogSchema.index({ createdAt: -1 });

module.exports = mongoose.model('ActivityLog', activityLogSchema);
