const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Import all route modules
const authRoutes = require('./auth');
const productsRoutes = require('./products');
const ordersRoutes = require('./orders');

// Additional route placeholders (to be implemented)
// const customersRoutes = require('./customers');
// const inventoryRoutes = require('./inventory');
// const paymentsRoutes = require('./payments');
// const branchesRoutes = require('./branches');
// const categoriesRoutes = require('./categories');
// const brandsRoutes = require('./brands');
// const settingsRoutes = require('./settings');
// const reportsRoutes = require('./reports');
// const debtsRoutes = require('./debts');
// const reviewsRoutes = require('./reviews');
// const cartsRoutes = require('./carts');
// const bannersRoutes = require('./banners');
// const discountsRoutes = require('./discounts');
// const notificationsRoutes = require('./notifications');

const apiRouter = express.Router();

// Mount routes
apiRouter.use('/auth', authRoutes);
apiRouter.use('/products', productsRoutes);
apiRouter.use('/orders', ordersRoutes);
// apiRouter.use('/customers', customersRoutes);
// apiRouter.use('/inventory', inventoryRoutes);
// apiRouter.use('/payments', paymentsRoutes);
// apiRouter.use('/branches', branchesRoutes);
// apiRouter.use('/categories', categoriesRoutes);
// apiRouter.use('/brands', brandsRoutes);
// apiRouter.use('/settings', settingsRoutes);
// apiRouter.use('/reports', reportsRoutes);
// apiRouter.use('/debts', debtsRoutes);
// apiRouter.use('/reviews', reviewsRoutes);
// apiRouter.use('/carts', cartsRoutes);
// apiRouter.use('/banners', bannersRoutes);
// apiRouter.use('/discounts', discountsRoutes);
// apiRouter.use('/notifications', notificationsRoutes);

// Health check endpoint
apiRouter.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'KTTechShop API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

module.exports = apiRouter;
