const express = require('express');
const router = express.Router();
const { protect, protectUser } = require('../middleware/auth');
const {
  registerAdmin,
  loginAdmin,
  registerUser,
  loginUser,
  getMe,
  getMeUser,
  forgotPassword,
  resetPassword,
  updateProfile,
  updatePassword,
  logout
} = require('../controllers/authController');

// Public routes
router.post('/register', registerAdmin);
router.post('/login', loginAdmin);
router.post('/register-user', registerUser);
router.post('/login-user', loginUser);
router.post('/forgotpassword', forgotPassword);
router.put('/resetpassword/:resettoken', resetPassword);

// Protected routes (Admin)
router.get('/me', protect, getMe);
router.put('/updateprofile', protect, updateProfile);
router.put('/updatepassword', protect, updatePassword);
router.post('/logout', protect, logout);

// Protected routes (User)
router.get('/me/user', protectUser, getMeUser);

module.exports = router;
