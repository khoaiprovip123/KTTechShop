const mongoose = require('mongoose');

const bannerSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  image: {
    url: String,
    alt: String
  },
  link: String,
  position: {
    type: String,
    enum: ['hero', 'category', 'sidebar', 'footer', 'popup'],
    default: 'hero'
  },
  location: {
    type: String,
    enum: ['homepage', 'product_list', 'product_detail', 'cart', 'all'],
    default: 'all'
  },
  branchId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Branch',
    default: null
  },
  order: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  startDate: Date,
  endDate: Date,
  clickCount: {
    type: Number,
    default: 0
  },
  impressionCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

bannerSchema.index({ position: 1, isActive: 1 });
bannerSchema.index({ location: 1 });

module.exports = mongoose.model('Banner', bannerSchema);
