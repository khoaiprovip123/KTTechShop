import React from 'react';
import { motion } from 'framer-motion';

const banners = [
  {
    id: 1,
    type: 'hero',
    title: 'iPhone 15 Pro Max',
    subtitle: 'Công nghệ đột phá - Đẳng cấp mới',
    discount: 'Giảm đến 15%',
    image: 'https://images.unsplash.com/photo-1696446702022-0af1fbb4227b?w=800',
    gradient: 'from-red-600 via-purple-600 to-blue-600'
  },
  {
    id: 2,
    type: 'promotion',
    title: 'Samsung Galaxy S24 Ultra',
    subtitle: 'AI thông minh - Camera 200MP',
    discount: 'Quà tặng trị giá 3 triệu',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800',
    gradient: 'from-blue-600 via-cyan-500 to-green-500'
  },
  {
    id: 3,
    type: 'accessories',
    title: 'Phụ kiện chính hãng',
    subtitle: 'Tai nghe, ốp lưng, sạc dự phòng',
    discount: 'Mua 2 tặng 1',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
    gradient: 'from-orange-500 via-red-500 to-pink-500'
  }
];

const HeroBanner = ({ banner }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden liquid-glass-card`}
    >
      {/* Gradient Background */}
      <div className={`absolute inset-0 bg-gradient-to-r ${banner.gradient} opacity-80`}></div>
      
      {/* Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${banner.image})` }}
      ></div>
      
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-16 text-white">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-block px-4 py-1 bg-red-500/80 rounded-full text-sm font-semibold mb-4 w-fit"
        >
          {banner.discount}
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          {banner.title}
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="text-xl md:text-2xl mb-8 text-white/90"
        >
          {banner.subtitle}
        </motion.p>
        
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn-primary w-fit"
        >
          Xem ngay →
        </motion.button>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-10 left-10 w-24 h-24 bg-red-500/20 rounded-full blur-xl"></div>
    </motion.div>
  );
};

const SmallBanner = ({ banner, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className={`liquid-glass-card p-6 h-full min-h-[200px] relative overflow-hidden cursor-pointer group`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${banner.gradient} opacity-70`}></div>
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-40 transition-opacity"
        style={{ backgroundImage: `url(${banner.image})` }}
      ></div>
      
      <div className="relative z-10 text-white">
        <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-semibold mb-2">
          {banner.discount}
        </span>
        <h3 className="text-xl font-bold mb-1">{banner.title}</h3>
        <p className="text-sm text-white/80">{banner.subtitle}</p>
      </div>
    </motion.div>
  );
};

const BannerSection = () => {
  return (
    <section className="mb-8">
      {/* Hero Banner */}
      <div className="mb-6">
        <HeroBanner banner={banners[0]} />
      </div>
      
      {/* Small Banners Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {banners.slice(1).map((banner, index) => (
          <SmallBanner key={banner.id} banner={banner} index={index} />
        ))}
      </div>
    </section>
  );
};

export default BannerSection;
