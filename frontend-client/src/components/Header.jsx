import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Search, User, Menu, X, Heart, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { getCartCount } = useCart();

  const cartCount = getCartCount();

  return (
    <header className="liquid-glass sticky top-0 z-50 m-4 rounded-2xl">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">KT</span>
            </div>
            <div>
              <h1 className="text-white font-bold text-xl">KTTechShop</h1>
              <p className="text-white/70 text-xs">Thiết bị di động & Phụ kiện</p>
            </div>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Tìm kiếm sản phẩm..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 pl-10 pr-4 bg-white/20 border border-white/30 rounded-full text-white placeholder-white/60 focus:outline-none focus:bg-white/30 transition-all"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/60" />
            </div>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-white hover:text-red-300 transition-colors">
              Trang chủ
            </Link>
            <Link to="/products" className="text-white hover:text-red-300 transition-colors">
              Sản phẩm
            </Link>
            <Link to="/branches" className="text-white hover:text-red-300 transition-colors flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              Chi nhánh
            </Link>
            <Link to="/wishlist" className="text-white hover:text-red-300 transition-colors">
              <Heart className="w-5 h-5" />
            </Link>
            <Link to="/cart" className="relative text-white hover:text-red-300 transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link to="/account" className="text-white hover:text-red-300 transition-colors">
              <User className="w-5 h-5" />
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/20 pt-4">
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Tìm kiếm sản phẩm..."
                className="w-full px-4 py-2 pl-10 pr-4 bg-white/20 border border-white/30 rounded-full text-white placeholder-white/60 focus:outline-none"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/60" />
            </div>
            <nav className="flex flex-col space-y-3">
              <Link to="/" className="text-white hover:text-red-300 transition-colors">Trang chủ</Link>
              <Link to="/products" className="text-white hover:text-red-300 transition-colors">Sản phẩm</Link>
              <Link to="/branches" className="text-white hover:text-red-300 transition-colors">Chi nhánh</Link>
              <Link to="/wishlist" className="text-white hover:text-red-300 transition-colors">Yêu thích</Link>
              <Link to="/cart" className="text-white hover:text-red-300 transition-colors flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                Giỏ hàng {cartCount > 0 && `(${cartCount})`}
              </Link>
              <Link to="/account" className="text-white hover:text-red-300 transition-colors">Tài khoản</Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
