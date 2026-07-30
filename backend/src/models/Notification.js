const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  userType: {
    type: String,
    enum: ['customer', 'admin'],
    required: true
  },
  
  // Notification Content
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['order', 'payment', 'promotion', 'system', 'inventory', 'debt'],
    required: true
  },
  
  // Related Entity
  referenceType: {
    type: String,
    enum: ['order', 'payment', 'product', 'customer', 'debt']
  },
  referenceId: {
    type: mongoose.Schema.Types.ObjectId
  },
  
  // Status
  isRead: {
    type: Boolean,
    default: false
  },
  readAt: Date,
  
  // Action
  actionUrl: String,
  actionText: String,
  
  // Priority
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  
  // Delivery
  channels: [{
    type: String,
    enum: ['in_app', 'email', 'sms', 'push', 'zalo']
  }],
  deliveryStatus: {
    inApp: {
      sent: Boolean,
      sentAt: Date
    },
    email: {
      sent: Boolean,
      sentAt: Date,
      error: String
    },
    sms: {
      sent: Boolean,
      sentAt: Date,
      error: String
    },
    push: {
      sent: Boolean,
      sentAt: Date,
      error: String
    }
  }
}, {
  timestamps: true
});

notificationSchema.index({ userId: 1, isRead: 1 });
notificationSchema.index({ createdAt: -1 });
notificationSchema.index({ type: 1 });

module.exports = mongoose.model('Notification', notificationSchema);
