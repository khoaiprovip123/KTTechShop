const mongoose = require('mongoose');

const auditSchema = new mongoose.Schema({
  // Reference to the document being audited
  model: {
    type: String,
    required: true
  },
  documentId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  
  // Operation type
  operation: {
    type: String,
    enum: ['create', 'update', 'delete'],
    required: true
  },
  
  // User who performed the operation
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  },
  userName: String,
  
  // Changes made
  changes: [{
    field: String,
    oldValue: mongoose.Schema.Types.Mixed,
    newValue: mongoose.Schema.Types.Mixed
  }],
  
  // Full snapshot (optional, for critical data)
  snapshot: mongoose.Schema.Types.Mixed,
  
  // Metadata
  reason: String,
  ipAddress: String,
  userAgent: String,
  branchId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Branch'
  }
}, {
  timestamps: true
});

auditSchema.index({ model: 1, documentId: 1 });
auditSchema.index({ userId: 1 });
auditSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Audit', auditSchema);
