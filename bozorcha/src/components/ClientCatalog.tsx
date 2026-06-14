import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { ProductCard } from './ProductCard';
import { LucideIcon } from './LucideIcon';
import { formatPrice } from '../utils/format';

type SortOption = 'ommadop' | 'arzon' | 'qimmat' | 'ko_p_sotilgan';

export function ClientCatalog() {
  const { products, categories } = useApp();
  
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [minPrice, setMinPrice] = useState<number | ''>('');
  const [maxPrice, setMaxPrice] = useState<number | ''>('');
  const [sortBy, setSortBy] = useState<SortOption>('ommadop');
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Read search & category presets saved from Home or elsewhere on mount
  useEffect(() => {
    const categoryPreset = localStorage.getItem('bozorcha_catalog_category_preset');
    if (categoryPreset) {
      setSelectedCategory(categoryPreset);
      localStorage.removeItem('bozorcha_catalog_category_preset');
    }

    const searchPreset = localStorage.getItem('bozorcha_catalog_search_preset');
    if (searchPreset) {
      setSearchQuery(searchPreset);
      localStorage.removeItem('bozorcha_catalog_search_preset');
    }
  }, []);

  // Filter products based on Category, Search, and Price Ranges
  const filteredProducts = products.filter(product => {
    // 1. Category Filter
    const matchesCategory = selectedCategory === 'all' || product.categoryId === selectedCategory;
    
    // 2. Search query filter
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());

    // 3. Price boundary filters
    const matchesMinPrice = minPrice === '' || product.price >= minPrice;
    const matchesMaxPrice = maxPrice === '' || product.price <= maxPrice;

    return matchesCategory && matchesSearch && matchesMinPrice && matchesMaxPrice;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'arzon') return a.price - b.price;
    if (sortBy === 'qimmat') return b.price - a.price;
    if (sortBy === 'ko_p_sotilgan') return b.salesCount - a.salesCount;
    return b.rating - a.rating; // default: popular/highest rating
  });

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('ommadop');
  };

  return (
    <div className="pb-20">
      {/* Title & Stats */}
      <div className="mb-6.5 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight dark:text-white sm:text-3.5xl">
            Mahsulotlar Katalogi
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {filteredProducts.length} ta mahsulot topildi
          </p>
        </div>

        {/* Global actions row */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Sorting */}
          <div className="flex items-center gap-2">
            <span className="text-xxs font-bold uppercase tracking-wider text-slate-400">Saralash:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-250 focus:outline-hidden focus:ring-2 focus:ring-rose-500/30"
            >
              <option value="ommadop">Ommabop/Eng yaxshi</option>
              <option value="arzon">Narxi: Arzonroqdan</option>
              <option value="qimmat">Narxi: Qimmatroqdan</option>
              <option value="ko_p_sotilgan">Eng ko'p sotilganlar</option>
            </select>
          </div>

          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setShowFiltersMobile(!showFiltersMobile)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-205 bg-white dark:bg-slate-950 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-350 dark:border-slate-800 md:hidden hover:bg-slate-50 cursor-pointer"
          >
            <LucideIcon name="SlidersHorizontal" className="h-4 w-4" />
            <span>Filtrlar</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col items-start gap-8 md:flex-row">
        {/* SIDEBAR FILTERS - Desktop */}
        <aside className="hidden w-64 shrink-0 flex-col gap-6 rounded-2xl border border-slate-100 bg-white p-5.5 shadow-sm dark:bg-slate-900/30 dark:border-slate-850 md:flex">
          {/* Category Filter */}
          <div>
            <h3 className="mb-3.5 text-xs font-extrabold uppercase tracking-widest text-slate-400">
              Turkumlar
            </h3>
            <div className="space-y-1.5">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-rose-50 text-rose-600 font-bold dark:bg-rose-950/20 dark:text-rose-400'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/40 dark:hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <LucideIcon name={cat.iconName} className="h-4.5 w-4.5" />
                      <span>{cat.name}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-slate-100 dark:border-slate-800" />

          {/* Search Box inside desktop sidebar */}
          <div>
            <h3 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-slate-400">
              Qidiruv
            </h3>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Nomi bo'yicha..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-9 pr-3 text-xs focus:outline-hidden focus:ring-2 focus:ring-rose-500/35 dark:border-slate-800 dark:bg-slate-950"
              />
              <LucideIcon name="Search" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-650">
                  <LucideIcon name="X" className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <hr className="border-slate-100 dark:border-slate-800" />

          {/* Price Range Filter */}
          <div>
            <h3 className="mb-3.5 text-xs font-extrabold uppercase tracking-widest text-slate-400">
              Narx Oralig'i (so'm)
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-xxs font-semibold text-slate-400">Minimal</label>
                <input
                  type="number"
                  placeholder="0 so'm"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value === '' ? '' : Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:outline-hidden focus:ring-2 focus:ring-rose-500/35 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-slate-200"
                />
              </div>
              <div>
                <label className="text-xxs font-semibold text-slate-400">Maksimal</label>
                <input
                  type="number"
                  placeholder="20 000 000 so'm"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value === '' ? '' : Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:outline-hidden focus:ring-2 focus:ring-rose-500/35 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-slate-200"
                />
              </div>
            </div>
          </div>

          {(searchQuery || minPrice !== '' || maxPrice !== '' || selectedCategory !== 'all') && (
            <button
              onClick={clearAllFilters}
              className="mt-2 w-full rounded-xl bg-slate-900 border border-slate-800 text-white hover:bg-slate-800 text-xs py-2.5 font-bold transition-all"
            >
              Filtrlarni Tozalash
            </button>
          )}
        </aside>

        {/* MOBILE HORIZONTAL SCROLL FOR CATEGORIES */}
        <div className="flex w-full overflow-x-auto pb-4 gap-2 scrollbar-none md:hidden">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-rose-600 text-white shadow-sm shadow-rose-200 dark:shadow-none'
                    : 'bg-white border border-slate-200 text-slate-600 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400'
                }`}
              >
                <LucideIcon name={cat.iconName} className="h-3.5 w-3.5" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* PRODUCT LIST GRID */}
        <div className="flex-1 w-full">
          <AnimatePresence mode="popLayout">
            {sortedProducts.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20 text-center bg-white border border-slate-100 rounded-3xl dark:bg-slate-900/30 dark:border-slate-850"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-slate-400 dark:bg-slate-900 dark:text-slate-600 mb-4.5">
                  <LucideIcon name="Search" className="h-7 w-7" />
                </div>
                <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-200">
                  Mos mahsulot topilmadi
                </h3>
                <p className="max-w-xs text-xs text-slate-500 mt-1">
                  Filtrlash mezonlarini o'zgartirib ko'ring yoki boshqa so'z bilan qidiruv bering.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="mt-5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-4.5 py-2.5 shadow-md shadow-rose-100 dark:shadow-none"
                >
                  Barcha mahsulotlarni ko'rish
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* MOBILE FILTERS SHEET MODAL */}
      <AnimatePresence>
        {showFiltersMobile && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFiltersMobile(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs"
            />
            {/* Drawer */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed inset-x-0 bottom-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl dark:bg-slate-950"
            >
              <div className="mb-5 flex items-center justify-between border-b pb-3.5 dark:border-slate-800">
                <span className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                  Filtrlash barchasi
                </span>
                <button
                  onClick={() => setShowFiltersMobile(false)}
                  className="rounded-full bg-slate-50 p-1.5 text-slate-450 dark:bg-slate-900"
                >
                  <LucideIcon name="X" className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Filters Form */}
              <div className="space-y-6">
                <div>
                  <h4 className="mb-2 text-xs font-bold text-slate-400">Nomi bo'yicha qidirish</h4>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Qidiruv matni..."
                    className="w-full rounded-xl border border-slate-202 py-2.5 px-3.5 text-xs text-slate-800 dark:text-slate-100 focus:outline-hidden focus:ring-1 focus:ring-rose-500 focus:border-rose-500 dark:bg-slate-900 dark:border-slate-800"
                  />
                </div>

                <div>
                  <h4 className="mb-2 text-xs font-bold text-slate-400">Narx oralig'i (so'm)</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="number"
                      placeholder="Min"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value === '' ? '' : Number(e.target.value))}
                      className="rounded-xl border border-slate-202 py-2 px-3 text-xs dark:bg-slate-900 dark:border-slate-800 text-slate-850 dark:text-slate-200"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value === '' ? '' : Number(e.target.value))}
                      className="rounded-xl border border-slate-202 py-2 px-3 text-xs dark:bg-slate-900 dark:border-slate-800 text-slate-850 dark:text-slate-200"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setShowFiltersMobile(false)}
                    className="w-full rounded-xl bg-rose-600 py-3 text-sm font-bold text-white shadow-md hover:bg-rose-700"
                  >
                    Natijalarni ko'rish
                  </button>
                  <button
                    onClick={() => {
                      clearAllFilters();
                      setShowFiltersMobile(false);
                    }}
                    className="mt-2.5 w-full rounded-xl bg-slate-100 py-3 text-sm font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-350"
                  >
                    Barchasini tozalash
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
export default ClientCatalog;
