const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Tên sản phẩm là bắt buộc'],
    trim: true
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
    trim: true
  },
  sku: {
    type: String,
    required: [true, 'Mã sản phẩm (SKU) là bắt buộc'],
    unique: true,
    uppercase: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  detailedDescription: String,
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  brand: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Brand'
  },
  productType: {
    type: String,
    enum: ['mobile', 'accessory'],
    required: true,
    default: 'mobile'
  },
  condition: {
    type: String,
    enum: ['new', 'used', 'refurbished'],
    default: 'new'
  },
  origin: {
    type: String,
    enum: ['chinh_hang', 'xach_tay'],
    required: true,
    default: 'chinh_hang'
  },
  warrantyPeriod: {
    type: Number, // months
    default: 12
  },
  warrantyPolicy: String,
  
  // Pricing
  costPrice: {
    type: Number,
    default: 0
  },
  retailPrice: {
    type: Number,
    required: [true, 'Giá bán lẻ là bắt buộc']
  },
  promotionalPrice: {
    type: Number,
    default: null
  },
  wholesalePrice: [{
    minQuantity: Number,
    price: Number
  }],
  
  // Inventory
  stock: {
    type: Number,
    default: 0,
    min: 0
  },
  minStockLevel: {
    type: Number,
    default: 5
  },
  maxStockLevel: Number,
  
  // Images & Media
  images: [{
    url: String,
    alt: String,
    isPrimary: {
      type: Boolean,
      default: false
    }
  }],
  thumbnail: String,
  videoUrl: String,
  
  // Specifications (dynamic based on product type)
  specifications: {
    type: Map,
    of: String
  },
  
  // Variants (for products with different colors, storage, etc.)
  variants: [{
    name: String,
    attributes: {
      type: Map,
      of: String
    },
    sku: String,
    stock: Number,
    priceAdjustment: Number
  }],
  
  // SEO
  seoTitle: String,
  seoDescription: String,
  seoKeywords: [String],
  
  // Status
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isBestSeller: {
    type: Boolean,
    default: false
  },
  tags: [String],
  
  // Ratings
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  
  // Sales stats
  soldCount: {
    type: Number,
    default: 0
  },
  viewCount: {
    type: Number,
    default: 0
  },
  
  // Branch-specific stock (if using multi-branch inventory)
  branchStock: [{
    branch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Branch'
    },
    stock: {
      type: Number,
      default: 0
    }
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for current price (promotional or retail)
productSchema.virtual('currentPrice').get(function() {
  if (this.promotionalPrice && this.promotionalPrice < this.retailPrice) {
    return this.promotionalPrice;
  }
  return this.retailPrice;
});

// Virtual for discount percentage
productSchema.virtual('discountPercent').get(function() {
  if (this.promotionalPrice && this.promotionalPrice < this.retailPrice) {
    return Math.round(((this.retailPrice - this.promotionalPrice) / this.retailPrice) * 100);
  }
  return 0;
});

// Indexes for better query performance
productSchema.index({ slug: 1 });
productSchema.index({ sku: 1 });
productSchema.index({ category: 1 });
productSchema.index({ brand: 1 });
productSchema.index({ productType: 1 });
productSchema.index({ origin: 1 });
productSchema.index({ isActive: 1 });
productSchema.index({ isFeatured: 1 });
productSchema.index({ name: 'text', description: 'text', tags: 'text' });

module.exports = mongoose.model('Product', productSchema);
