import React from 'react';
import { ShoppingCart, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatPrice } from '../data/sampleProducts';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="liquid-glass-card p-4 cursor-pointer group"
    >
      {/* Image */}
      <div className="relative overflow-hidden rounded-xl mb-4 bg-white/10">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isNew && (
            <span className="px-2 py-1 bg-green-500/90 text-white text-xs rounded-full font-semibold">
              Mới
            </span>
          )}
          {product.discount > 0 && (
            <span className="px-2 py-1 bg-red-500/90 text-white text-xs rounded-full font-semibold">
              -{product.discount}%
            </span>
          )}
          {product.origin === 'Xách tay' && (
            <span className="px-2 py-1 bg-orange-500/90 text-white text-xs rounded-full font-semibold">
              Xách tay
            </span>
          )}
        </div>
        
        {/* Quick Add to Cart */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-2 right-2 w-10 h-10 bg-white/90 hover:bg-red-500 hover:text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg"
        >
          <ShoppingCart className="w-5 h-5" />
        </button>
      </div>
      
      {/* Content */}
      <div className="space-y-2">
        <h3 className="text-white font-semibold text-sm line-clamp-2 min-h-[40px]">
          {product.name}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center gap-1">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span className="text-white/80 text-xs">{product.rating}</span>
          <span className="text-white/50 text-xs">({product.reviews})</span>
        </div>
        
        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-red-400 font-bold text-lg">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-white/50 text-sm line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
        
        {/* Stock Status */}
        <div className="flex items-center justify-between text-xs">
          <span className={product.stock > 10 ? 'text-green-400' : 'text-orange-400'}>
            {product.stock > 10 ? 'Còn hàng' : `Chỉ còn ${product.stock}`}
          </span>
          <span className="text-white/60">{product.brand}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
