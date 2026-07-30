import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import BannerSection from './components/Banner';
import ProductCard from './components/ProductCard';
import ProductsPage from './pages/Products';
import { sampleProducts } from './data/sampleProducts';

// Home Page Component
const HomePage = () => {
  const featuredProducts = sampleProducts.filter(p => p.isFeatured);
  const newProducts = sampleProducts.filter(p => p.isNew);

  return (
    <div className="min-h-screen pb-8">
      {/* Banner Section */}
      <BannerSection />
      
      {/* Featured Products */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white">Sản phẩm nổi bật</h2>
          <a href="/products" className="text-red-400 hover:text-red-300 transition-colors">
            Xem tất cả →
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredProducts.slice(0, 4).map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
      
      {/* New Products */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white">Sản phẩm mới</h2>
          <a href="/products" className="text-red-400 hover:text-red-300 transition-colors">
            Xem tất cả →
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {newProducts.slice(0, 4).map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
      
      {/* Categories Section */}
      <section className="liquid-glass p-6 rounded-2xl mb-8">
        <h2 className="text-2xl font-bold text-white mb-4">Danh mục</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="liquid-glass-card p-4 text-center cursor-pointer hover:bg-white/20 transition-all">
            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-full mx-auto mb-2 flex items-center justify-center">
              <span className="text-2xl">📱</span>
            </div>
            <h3 className="text-white font-semibold">Điện thoại</h3>
          </div>
          <div className="liquid-glass-card p-4 text-center cursor-pointer hover:bg-white/20 transition-all">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full mx-auto mb-2 flex items-center justify-center">
              <span className="text-2xl">🎧</span>
            </div>
            <h3 className="text-white font-semibold">Tai nghe</h3>
          </div>
          <div className="liquid-glass-card p-4 text-center cursor-pointer hover:bg-white/20 transition-all">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full mx-auto mb-2 flex items-center justify-center">
              <span className="text-2xl">🔋</span>
            </div>
            <h3 className="text-white font-semibold">Phụ kiện</h3>
          </div>
          <div className="liquid-glass-card p-4 text-center cursor-pointer hover:bg-white/20 transition-all">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mx-auto mb-2 flex items-center justify-center">
              <span className="text-2xl">⌚</span>
            </div>
            <h3 className="text-white font-semibold">Đồng hồ</h3>
          </div>
        </div>
      </section>
    </div>
  );
};

// Cart Page Component
const CartPage = () => {
  return (
    <div className="min-h-screen pb-8">
      <div className="liquid-glass m-4 mt-2 rounded-2xl p-6">
        <h1 className="text-3xl font-bold text-white mb-2">Giỏ hàng</h1>
        <p className="text-white/70">Quản lý sản phẩm trong giỏ hàng của bạn</p>
      </div>
      <div className="container mx-auto px-4">
        <div className="liquid-glass p-6 rounded-2xl text-center">
          <p className="text-white text-lg">Giỏ hàng đang được phát triển...</p>
        </div>
      </div>
    </div>
  );
};

// Branches Page Component
const BranchesPage = () => {
  return (
    <div className="min-h-screen pb-8">
      <div className="liquid-glass m-4 mt-2 rounded-2xl p-6">
        <h1 className="text-3xl font-bold text-white mb-2">Hệ thống chi nhánh</h1>
        <p className="text-white/70">Tìm cửa hàng gần bạn nhất</p>
      </div>
      <div className="container mx-auto px-4">
        <div className="liquid-glass p-6 rounded-2xl text-center">
          <p className="text-white text-lg">Bản đồ chi nhánh đang được phát triển...</p>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/branches" element={<BranchesPage />} />
            <Route path="/wishlist" element={<div className="text-white p-8 text-center">Trang yêu thích</div>} />
            <Route path="/account" element={<div className="text-white p-8 text-center">Trang tài khoản</div>} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
