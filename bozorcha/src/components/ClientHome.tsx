import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { ProductCard } from './ProductCard';
import { HeroBanner } from './HeroBanner';
import { LucideIcon } from './LucideIcon';

export function ClientHome() {
  const { products, categories, setCurrentTab } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  // Recommended products: featured items first, up to 6 items
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);
  const secondaryProducts = products.filter(p => !p.isFeatured).slice(0, 4);
  const recommendedProducts = [...featuredProducts, ...secondaryProducts].slice(0, 6);

  // Quick categories navigation
  const handleCategorySelect = (categoryId: string) => {
    // For smart routing, save selected category filter in localStorage so Catalog reads it
    localStorage.setItem('bozorcha_catalog_category_preset', categoryId);
    setCurrentTab('katalog');
  };

  // Safe search redirection
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      localStorage.setItem('bozorcha_catalog_search_preset', searchQuery);
      setCurrentTab('katalog');
    }
  };

  return (
    <div className="space-y-10 pb-16">
      {/* Search Header for Mobile */}
      <div className="block md:hidden">
        <form onSubmit={handleSearchSubmit} className="relative">
          <input
            type="text"
            placeholder="Mahsulotlardan izlash..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-2xl bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 py-3.5 pl-11 pr-4 text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 shadow-xs"
          />
          <LucideIcon
            name="Search"
            className="absolute left-4 top-1/2 h-5.5 w-5.5 -translate-y-1/2 text-slate-400"
          />
        </form>
      </div>

      {/* Hero Banner Component */}
      <HeroBanner onExploreClick={() => setCurrentTab('katalog')} />

      {/* Categories Grid (Kategoriyalar) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold tracking-tight text-rose-950 dark:text-rose-100 sm:text-2xl">
            Turkum bo'yicha xarid
          </h2>
          <button
            onClick={() => handleCategorySelect('all')}
            className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 transition-colors"
          >
            <span>Barchasi</span>
            <LucideIcon name="ChevronRight" className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 mb-6">
          {categories.map((category) => {
            if (category.id === 'all') return null; // skip "Barchasi" in home page grid layout
            return (
              <motion.button
                id={`cat-card-${category.id}`}
                key={category.id}
                onClick={() => handleCategorySelect(category.id)}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="flex flex-col items-center justify-center p-4 rounded-2xl border border-rose-100/60 bg-white/40 backdrop-blur-md hover:bg-white/80 dark:bg-[#1a080c]/50 dark:border-rose-950/80 hover:border-rose-300 dark:hover:border-rose-800 transition-all shadow-xs text-center cursor-pointer"
              >
                <div className={`mb-3.5 flex h-14 w-14 items-center justify-center rounded-2xl ${category.color} shadow-sm font-semibold`}>
                  <LucideIcon name={category.iconName} className="h-7 w-7" />
                </div>
                <h3 className="text-xs font-bold text-rose-950 dark:text-rose-200 line-clamp-1">
                  {category.name}
                </h3>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Recommended Products (Tavsiya etilgan mahsulotlar) */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-rose-950 dark:text-rose-100 sm:text-2xl">
              Tavsiya etilgan mahsulotlar
            </h2>
            <p className="text-xs text-rose-700/65 dark:text-rose-350/65 mt-0.5 font-medium">
              Sizga eng mos keluvchi saralangan to'plam
            </p>
          </div>

          <button
            onClick={() => setCurrentTab('katalog')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white dark:bg-[#1c080b]/80 px-4 py-2 text-xs font-bold text-rose-900 dark:text-rose-200 hover:bg-rose-50 dark:border-rose-950 transition-all cursor-pointer shadow-xs"
          >
            <span>Barcha mahsulotlar</span>
            <LucideIcon name="ArrowRight" className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Products Grid */}
        {recommendedProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {recommendedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center bg-slate-50 dark:bg-slate-900/10 rounded-2xl">
            <LucideIcon name="ShieldAlert" className="h-10 w-10 text-slate-300 dark:text-slate-700 mb-3" />
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
              Mahsulotlar mavjud emas
            </h3>
            <p className="text-xs text-slate-500">
              Admin panelda yangi mahsulotlar qo'shishingiz mumkin.
            </p>
          </div>
        )}
      </section>

      {/* Small Promo / Trust Banner */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3 bg-white/40 border border-rose-200/50 dark:bg-rose-950/15 dark:border-rose-950/40 rounded-2.5xl p-6.5 backdrop-blur-md shadow-xs">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 dark:bg-rose-900/30 text-rose-705 dark:text-rose-300 shadow-xs">
            <LucideIcon name="CheckCircle2" className="h-5.5 w-5.5 animate-pulse" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-rose-955 dark:text-rose-105">100% Sifat Kafolati</h4>
            <p className="text-[11px] text-rose-800/80 dark:text-rose-350/80 mt-0.5 font-medium">Faqat original, sertifikatlangan premium tovarlarimiz bor.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3 border-t border-rose-200/30 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4.5 dark:border-rose-950/30">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 dark:bg-orange-950/30 text-orange-705 dark:text-orange-300 shadow-xs">
            <LucideIcon name="Home" className="h-5.5 w-5.5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-rose-955 dark:text-rose-105">Tezkor Yetkazib berish</h4>
            <p className="text-[11px] text-rose-800/80 dark:text-rose-350/80 mt-0.5 font-medium">O'zbekiston bo'ylab 24 soat ichida uyingizgacha yetkazamiz.</p>
          </div>
        </div>

        <div className="flex items-start gap-3 border-t border-rose-200/30 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4.5 dark:border-rose-955/30">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-705 dark:text-purple-300 shadow-xs">
            <LucideIcon name="Settings" className="h-5.5 w-5.5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-rose-955 dark:text-rose-105">Uzliksiz Aloqa</h4>
            <p className="text-[11px] text-rose-800/80 dark:text-rose-350/80 mt-0.5 font-medium">Savollar bormi? Mijozlarni qo'llab-quvvatlash call-markazi.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
export default ClientHome;
