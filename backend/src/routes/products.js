const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect, hasPermission } = require('../middleware/auth');
const { uploadMultiple } = require('../middleware/upload');
const { generateSlug } = require('../utils/helpers');

// @route   GET /api/products
// @desc    Get all products with filtering, sorting, pagination
// @access  Public
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 20;
    const skip = (page - 1) * limit;

    // Build query
    let query = { isActive: true };

    // Filter by category
    if (req.query.category) {
      query.category = req.query.category;
    }

    // Filter by brand
    if (req.query.brand) {
      query.brand = req.query.brand;
    }

    // Filter by product type
    if (req.query.type) {
      query.productType = req.query.type;
    }

    // Filter by origin (chinh_hang or xach_tay)
    if (req.query.origin) {
      query.origin = req.query.origin;
    }

    // Filter by condition
    if (req.query.condition) {
      query.condition = req.query.condition;
    }

    // Price range filter
    if (req.query.minPrice || req.query.maxPrice) {
      query.retailPrice = {};
      if (req.query.minPrice) query.retailPrice.$gte = parseFloat(req.query.minPrice);
      if (req.query.maxPrice) query.retailPrice.$lte = parseFloat(req.query.maxPrice);
    }

    // Search by name/description
    if (req.query.search) {
      query.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { description: { $regex: req.query.search, $options: 'i' } },
        { sku: { $regex: req.query.search, $options: 'i' } }
      ];
    }

    // Sort options
    let sort = {};
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',');
      sortBy.forEach(item => {
        const [field, order] = item.split(':');
        sort[field] = order === 'desc' ? -1 : 1;
      });
    } else {
      sort = { createdAt: -1 };
    }

    // Execute query
    const products = await Product.find(query)
      .populate('category', 'name slug')
      .populate('brand', 'name slug logo')
      .sort(sort)
      .skip(skip)
      .limit(limit);

    // Get total count
    const total = await Product.countDocuments(query);

    res.status(200).json({
      success: true,
      data: products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/products/:id
// @desc    Get single product
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('category', 'name slug description')
      .populate('brand', 'name slug logo website');

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy sản phẩm'
      });
    }

    // Increment view count
    product.viewCount += 1;
    await product.save();

    res.status(200).json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/products
// @desc    Create new product
// @access  Private (manage_products permission)
router.post('/', protect, hasPermission('manage_products'), uploadMultiple('images', 10), async (req, res) => {
  try {
    const productData = { ...req.body };
    
    // Generate slug from name if not provided
    if (!productData.slug && productData.name) {
      productData.slug = generateSlug(productData.name);
    }

    // Handle uploaded images
    if (req.files && req.files.length > 0) {
      productData.images = req.files.map((file, index) => ({
        url: `/uploads/products/${file.filename}`,
        alt: productData.name,
        isPrimary: index === 0
      }));
      productData.thumbnail = `/uploads/products/${req.files[0].filename}`;
    }

    // Parse specifications if string
    if (typeof productData.specifications === 'string') {
      productData.specifications = JSON.parse(productData.specifications);
    }

    const product = await Product.create(productData);

    res.status(201).json({
      success: true,
      message: 'Tạo sản phẩm thành công',
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   PUT /api/products/:id
// @desc    Update product
// @access  Private (manage_products permission)
router.put('/:id', protect, hasPermission('manage_products'), uploadMultiple('images', 10), async (req, res) => {
  try {
    const productData = { ...req.body };

    // Generate slug from name if not provided and name changed
    if (productData.name && !productData.slug) {
      productData.slug = generateSlug(productData.name);
    }

    // Handle uploaded images (append to existing)
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map((file) => ({
        url: `/uploads/products/${file.filename}`,
        alt: productData.name || req.body.name,
        isPrimary: false
      }));
      
      // Get existing product to merge images
      const existingProduct = await Product.findById(req.params.id);
      if (existingProduct && existingProduct.images) {
        productData.images = [...existingProduct.images, ...newImages];
      } else {
        productData.images = newImages;
      }
      
      if (!productData.thumbnail) {
        productData.thumbnail = newImages[0].url;
      }
    }

    // Parse specifications if string
    if (typeof productData.specifications === 'string') {
      productData.specifications = JSON.parse(productData.specifications);
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      productData,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy sản phẩm'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Cập nhật sản phẩm thành công',
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   DELETE /api/products/:id
// @desc    Delete product (soft delete)
// @access  Private (manage_products permission)
router.delete('/:id', protect, hasPermission('manage_products'), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy sản phẩm'
      });
    }

    // Soft delete - set isActive to false
    product.isActive = false;
    await product.save();

    res.status(200).json({
      success: true,
      message: 'Xóa sản phẩm thành công'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   PATCH /api/products/:id/stock
// @desc    Update product stock
// @access  Private (manage_inventory permission)
router.patch('/:id/stock', protect, hasPermission('manage_inventory'), async (req, res) => {
  try {
    const { stock, branchId } = req.body;

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy sản phẩm'
      });
    }

    if (branchId) {
      // Update branch-specific stock
      const branchStock = product.branchStock.find(bs => bs.branch.toString() === branchId);
      if (branchStock) {
        branchStock.stock = stock;
      } else {
        product.branchStock.push({ branch: branchId, stock });
      }
    } else {
      // Update general stock
      product.stock = stock;
    }

    await product.save();

    res.status(200).json({
      success: true,
      message: 'Cập nhật tồn kho thành công',
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
