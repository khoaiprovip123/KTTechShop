const mongoose = require('mongoose');

const branchSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Tên chi nhánh là bắt buộc'],
    trim: true
  },
  code: {
    type: String,
    required: [true, 'Mã chi nhánh là bắt buộc'],
    unique: true,
    uppercase: true,
    trim: true
  },
  address: {
    street: String,
    ward: String,
    district: String,
    city: String,
    fullAddress: String
  },
  phone: {
    type: String,
    trim: true
  },
  email: {
    type: String,
    lowercase: true,
    trim: true
  },
  manager: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      default: [0, 0]
    }
  },
  openingHours: {
    open: String,
    close: String,
    days: [String]
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isMainBranch: {
    type: Boolean,
    default: false
  },
  settings: {
    allowOnlineOrders: {
      type: Boolean,
      default: true
    },
    allowCOD: {
      type: Boolean,
      default: true
    },
    autoConfirmOrders: {
      type: Boolean,
      default: false
    }
  }
}, {
  timestamps: true
});

// Index for geospatial queries
branchSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Branch', branchSchema);
