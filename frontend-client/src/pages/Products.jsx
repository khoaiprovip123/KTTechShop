import React, { useState } from 'react';
import { Search, Filter, SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { sampleProducts, formatPrice } from '../data/sampleProducts';

const ProductsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 50000000]);
  const [sortBy, setSortBy] = useState('default');
  const [showFilters, setShowFilters] = useState(false);
  const [originFilter, setOriginFilter] = useState('all');

  // Get unique categories and brands
  const categories = ['all', ...new Set(sampleProducts.map(p => p.category))];
  const brands = ['all', ...new Set(sampleProducts.map(p => p.brand))];

  // Filter and sort products
  const filteredProducts = sampleProducts
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesBrand = selectedBrand === 'all' || product.brand === selectedBrand;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchesOrigin = originFilter === 'all' || product.origin === originFilter;
      
      return matchesSearch && matchesCategory && matchesBrand && matchesPrice && matchesOrigin;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return b.isNew ? -1 : 1;
        default:
          return 0;
      }
    });

  return (
    <div className="min-h-screen pb-8">
      {/* Header Section */}
      <div className="liquid-glass m-4 mt-2 rounded-2xl p-6">
        <h1 className="text-3xl font-bold text-white mb-2">Sản phẩm</h1>
        <p className="text-white/70">Khám phá các sản phẩm công nghệ mới nhất</p>
        
        {/* Search Bar */}
        <div className="mt-4 relative">
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 pl-12 bg-white/20 border border-white/30 rounded-full text-white placeholder-white/60 focus:outline-none focus:bg-white/30 transition-all"
          />
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
        </div>
        
        {/* Filter Toggle Button (Mobile) */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="md:hidden mt-4 flex items-center gap-2 text-white bg-white/20 px-4 py-2 rounded-full"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Bộ lọc
          {showFilters && <X className="w-4 h-4" />}
        </button>
      </div>

      <div className="container mx-auto px-4 flex flex-col md:flex-row gap-6">
        {/* Filters Sidebar */}
        <aside className={`md:w-64 space-y-4 ${showFilters ? 'block' : 'hidden md:block'}`}>
          <div className="liquid-glass p-4 rounded-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-5 h-5 text-white" />
              <h2 className="text-white font-semibold">Bộ lọc</h2>
            </div>
            
            {/* Category Filter */}
            <div className="mb-4">
              <h3 className="text-white/80 text-sm font-medium mb-2">Danh mục</h3>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat} className="bg-gray-800">
                    {cat === 'all' ? 'Tất cả' : cat}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Brand Filter */}
            <div className="mb-4">
              <h3 className="text-white/80 text-sm font-medium mb-2">Hãng</h3>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none"
              >
                {brands.map(brand => (
                  <option key={brand} value={brand} className="bg-gray-800">
                    {brand === 'all' ? 'Tất cả' : brand}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Origin Filter */}
            <div className="mb-4">
              <h3 className="text-white/80 text-sm font-medium mb-2">Nguồn gốc</h3>
              <div className="space-y-2">
                {['all', 'Chính hãng', 'Xách tay'].map(origin => (
                  <label key={origin} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="origin"
                      checked={originFilter === origin}
                      onChange={() => setOriginFilter(origin)}
                      className="accent-red-500"
                    />
                    <span className="text-white/80 text-sm">
                      {origin === 'all' ? 'Tất cả' : origin}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            
            {/* Price Range */}
            <div className="mb-4">
              <h3 className="text-white/80 text-sm font-medium mb-2">Giá</h3>
              <div className="flex items-center gap-2 text-white text-sm">
                <span>{formatPrice(priceRange[0])}</span>
                <span>-</span>
                <span>{formatPrice(priceRange[1])}</span>
              </div>
              <input
                type="range"
                min="0"
                max="50000000"
                step="1000000"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                className="w-full mt-2 accent-red-500"
              />
            </div>
            
            {/* Sort By */}
            <div>
              <h3 className="text-white/80 text-sm font-medium mb-2">Sắp xếp</h3>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none"
              >
                <option value="default" className="bg-gray-800">Mặc định</option>
                <option value="price-asc" className="bg-gray-800">Giá tăng dần</option>
                <option value="price-desc" className="bg-gray-800">Giá giảm dần</option>
                <option value="rating" className="bg-gray-800">Đánh giá cao</option>
                <option value="newest" className="bg-gray-800">Mới nhất</option>
              </select>
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <main className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <p className="text-white/70">
              Hiển thị {filteredProducts.length} sản phẩm
            </p>
          </div>
          
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredProducts.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="liquid-glass p-8 rounded-2xl text-center">
              <p className="text-white text-lg">Không tìm thấy sản phẩm nào</p>
              <p className="text-white/60 mt-2">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductsPage;
