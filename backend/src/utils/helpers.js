const crypto = require('crypto');

// Generate VNPay payment URL
exports.createVnpayUrl = (order) => {
  const date = new Date();
  const createDate = date.toISOString().replace(/[-:T]/g, '').slice(0, 14);
  
  const vnp_Params = {
    vnp_Version: '2.1.0',
    vnp_Command: 'pay',
    vnp_TmnCode: process.env.VNPAY_TMN_CODE,
    vnp_Locale: 'vn',
    vnp_CurrCode: 'VND',
    vnp_TxnRef: order.orderNumber,
    vnp_OrderInfo: `Thanh toan don hang ${order.orderNumber}`,
    vnp_OrderType: 'other',
    vnp_Amount: order.totalAmount * 100, // Amount in cents
    vnp_ReturnUrl: `${process.env.VNPAY_RETURN_URL}?orderId=${order._id}`,
    vnp_CreateDate: createDate,
    vnp_IpAddr: order.customerIp || '127.0.0.1'
  };

  // Sort parameters
  const sortedParams = Object.keys(vnp_Params).sort().reduce((acc, key) => {
    acc[key] = vnp_Params[key];
    return acc;
  }, {});

  // Build query string
  let queryString = '';
  for (const key in sortedParams) {
    if (sortedParams.hasOwnProperty(key)) {
      queryString += `${key}=${encodeURIComponent(sortedParams[key])}&`;
    }
  }
  queryString = queryString.slice(0, -1);

  // Create secure hash
  const hmac = crypto.createHmac('sha512', process.env.VNPAY_HASH_SECRET);
  const signature = hmac.update(Buffer.from(queryString, 'utf-8')).digest('hex');

  // Build final URL
  return `${process.env.VNPAY_URL}?${queryString}&vnp_SecureHash=${signature}`;
};

// Verify VNPay callback
exports.verifyVnpayCallback = (queryParams) => {
  const secureHash = queryParams.vnp_SecureHash;
  delete queryParams.vnp_SecureHash;
  delete queryParams.vnp_SecureHashType;

  // Sort parameters
  const sortedParams = Object.keys(queryParams).sort().reduce((acc, key) => {
    acc[key] = queryParams[key];
    return acc;
  }, {});

  // Build query string
  let queryString = '';
  for (const key in sortedParams) {
    if (sortedParams.hasOwnProperty(key)) {
      queryString += `${key}=${encodeURIComponent(sortedParams[key])}&`;
    }
  }
  queryString = queryString.slice(0, -1);

  // Create secure hash
  const hmac = crypto.createHmac('sha512', process.env.VNPAY_HASH_SECRET);
  const calculatedSignature = hmac.update(Buffer.from(queryString, 'utf-8')).digest('hex');

  // Verify signature
  return calculatedSignature === secureHash;
};

// Generate QR code data for bank transfer
exports.generateBankQRData = (order, bankInfo) => {
  // Format for VietQR standard
  const qrData = {
    accountNo: bankInfo.accountNumber,
    accountName: bankInfo.accountName,
    acqId: bankInfo.acqId, // Bank ID
    amount: order.totalAmount,
    addInfo: `TT:${order.orderNumber}`, // Payment info
    template: 'transfer'
  };
  
  return JSON.stringify(qrData);
};

// Generate unique order number
exports.generateOrderNumber = () => {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  
  return `KT${year}${month}${day}${random}`;
};

// Format currency
exports.formatCurrency = (amount, currency = 'VND') => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: currency
  }).format(amount);
};

// Slug generator
exports.generateSlug = (text) => {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
};
