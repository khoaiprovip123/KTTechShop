// Sample product data for demo purposes
export const sampleProducts = [
  // iPhones
  {
    _id: '1',
    name: 'iPhone 15 Pro Max 256GB',
    brand: 'Apple',
    category: 'Điện thoại',
    price: 34990000,
    originalPrice: 36990000,
    discount: 5,
    image: 'https://images.unsplash.com/photo-1696446702022-0af1fbb4227b?w=400',
    images: [
      'https://images.unsplash.com/photo-1696446702022-0af1fbb4227b?w=400',
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400'
    ],
    description: 'iPhone 15 Pro Max với chip A17 Pro mạnh mẽ, camera 48MP, khung titanium cao cấp',
    specs: {
      screen: '6.7 inch Super Retina XDR',
      processor: 'A17 Pro',
      ram: '8GB',
      storage: '256GB',
      camera: '48MP + 12MP + 12MP',
      battery: '4422 mAh'
    },
    origin: 'Chính hãng',
    stock: 50,
    rating: 4.9,
    reviews: 128,
    isNew: true,
    isFeatured: true
  },
  {
    _id: '2',
    name: 'iPhone 15 Pro 128GB',
    brand: 'Apple',
    category: 'Điện thoại',
    price: 27990000,
    originalPrice: 29990000,
    discount: 7,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400',
    description: 'iPhone 15 Pro với thiết kế titanium, nút Action Button mới',
    origin: 'Chính hãng',
    stock: 35,
    rating: 4.8,
    reviews: 95,
    isNew: true
  },
  {
    _id: '3',
    name: 'iPhone 14 Pro Max 256GB',
    brand: 'Apple',
    category: 'Điện thoại',
    price: 24990000,
    originalPrice: 27990000,
    discount: 11,
    image: 'https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=400',
    description: 'iPhone 14 Pro Max với Dynamic Island, camera 48MP',
    origin: 'Chính hãng',
    stock: 20,
    rating: 4.7,
    reviews: 256,
    isFeatured: true
  },
  {
    _id: '4',
    name: 'iPhone 13 128GB (Xách tay)',
    brand: 'Apple',
    category: 'Điện thoại',
    price: 15990000,
    originalPrice: 17990000,
    discount: 11,
    image: 'https://images.unsplash.com/photo-1632661674526-e2c8c0e90e5c?w=400',
    description: 'iPhone 13 xách tay Mỹ, fullbox, nguyên zin',
    origin: 'Xách tay',
    stock: 15,
    rating: 4.6,
    reviews: 189
  },
  
  // Samsung
  {
    _id: '5',
    name: 'Samsung Galaxy S24 Ultra 256GB',
    brand: 'Samsung',
    category: 'Điện thoại',
    price: 30990000,
    originalPrice: 33990000,
    discount: 9,
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400',
    description: 'Galaxy S24 Ultra với AI thông minh, camera 200MP, bút S Pen',
    origin: 'Chính hãng',
    stock: 40,
    rating: 4.8,
    reviews: 87,
    isNew: true,
    isFeatured: true
  },
  {
    _id: '6',
    name: 'Samsung Galaxy Z Fold5 256GB',
    brand: 'Samsung',
    category: 'Điện thoại',
    price: 37990000,
    originalPrice: 42990000,
    discount: 12,
    image: 'https://images.unsplash.com/photo-1694309709675-2f3f8e5a6c14?w=400',
    description: 'Điện thoại gập màn hình lớn, đa nhiệm đột phá',
    origin: 'Chính hãng',
    stock: 12,
    rating: 4.7,
    reviews: 45,
    isNew: true
  },
  {
    _id: '7',
    name: 'Samsung Galaxy A54 5G 128GB',
    brand: 'Samsung',
    category: 'Điện thoại',
    price: 8990000,
    originalPrice: 10990000,
    discount: 18,
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400',
    description: 'Samsung tầm trung tốt nhất, camera 50MP, chống nước IP67',
    origin: 'Chính hãng',
    stock: 60,
    rating: 4.5,
    reviews: 312
  },
  
  // Xiaomi
  {
    _id: '8',
    name: 'Xiaomi 14 Ultra 512GB',
    brand: 'Xiaomi',
    category: 'Điện thoại',
    price: 26990000,
    originalPrice: 29990000,
    discount: 10,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff7e?w=400',
    description: 'Flagship Xiaomi với camera Leica, chip Snapdragon 8 Gen 3',
    origin: 'Chính hãng',
    stock: 25,
    rating: 4.6,
    reviews: 56,
    isNew: true
  },
  {
    _id: '9',
    name: 'Xiaomi Redmi Note 13 Pro 256GB',
    brand: 'Xiaomi',
    category: 'Điện thoại',
    price: 7490000,
    originalPrice: 8490000,
    discount: 12,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff7e?w=400',
    description: 'Redmi Note 13 Pro với camera 200MP, sạc nhanh 67W',
    origin: 'Chính hãng',
    stock: 80,
    rating: 4.4,
    reviews: 423
  },
  
  // Accessories
  {
    _id: '10',
    name: 'AirPods Pro 2 (USB-C)',
    brand: 'Apple',
    category: 'Phụ kiện',
    price: 5490000,
    originalPrice: 5990000,
    discount: 8,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    description: 'Tai nghe chống ồn chủ động, âm thanh không gian',
    origin: 'Chính hãng',
    stock: 45,
    rating: 4.8,
    reviews: 234,
    isNew: true
  },
  {
    _id: '11',
    name: 'Samsung Galaxy Buds2 Pro',
    brand: 'Samsung',
    category: 'Phụ kiện',
    price: 3490000,
    originalPrice: 4490000,
    discount: 22,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400',
    description: 'Tai nghe chống ồn, âm thanh 360 Audio',
    origin: 'Chính hãng',
    stock: 30,
    rating: 4.5,
    reviews: 156
  },
  {
    _id: '12',
    name: 'Sạc dự phòng Anker 20000mAh',
    brand: 'Anker',
    category: 'Phụ kiện',
    price: 1290000,
    originalPrice: 1590000,
    discount: 19,
    image: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=400',
    description: 'Sạc dự phòng dung lượng lớn, sạc nhanh PD 20W',
    origin: 'Chính hãng',
    stock: 100,
    rating: 4.7,
    reviews: 567
  },
  {
    _id: '13',
    name: 'Ốp lưng iPhone 15 Pro MagSafe',
    brand: 'Apple',
    category: 'Phụ kiện',
    price: 1490000,
    originalPrice: 1690000,
    discount: 12,
    image: 'https://images.unsplash.com/photo-1603351154351-5cf99bc75417?w=400',
    description: 'Ốp lưng chính hãng với MagSafe, bảo vệ toàn diện',
    origin: 'Chính hãng',
    stock: 75,
    rating: 4.6,
    reviews: 89
  },
  {
    _id: '14',
    name: 'Cáp sạc USB-C to Lightning 1m',
    brand: 'Apple',
    category: 'Phụ kiện',
    price: 690000,
    originalPrice: 790000,
    discount: 13,
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400',
    description: 'Cáp sạc chính hãng, bền bỉ, sạc nhanh',
    origin: 'Chính hãng',
    stock: 200,
    rating: 4.5,
    reviews: 345
  },
  {
    _id: '15',
    name: 'Mi Band 8',
    brand: 'Xiaomi',
    category: 'Phụ kiện',
    price: 990000,
    originalPrice: 1190000,
    discount: 17,
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400',
    description: 'Vòng đeo tay thông minh, theo dõi sức khỏe 24/7',
    origin: 'Chính hãng',
    stock: 90,
    rating: 4.4,
    reviews: 678,
    isNew: true
  }
];

// Helper function to format price
export const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(price);
};

// Helper function to calculate discounted price
export const getDiscountedPrice = (price, discount) => {
  return Math.round(price * (1 - discount / 100));
};
