import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { ProductCard } from './ProductCard';
import { LucideIcon } from './LucideIcon';

export function ClientFavorites() {
  const { products, favorites, setCurrentTab } = useApp();

  // Find all products that are liked by the user
  const favoriteProducts = products.filter(p => favorites.includes(p.id));

  return (
    <div className="pb-16">
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight dark:text-white sm:text-3.5xl">
          Saralangan Mahsulotlar (Sevimlilar)
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Sizga yoqqan va keyinchalik sotib olmoqchi bo'lgan maxsus mahsulotlaringiz
        </p>
      </div>

      <AnimatePresence mode="popLayout">
        {favoriteProducts.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          >
            {favoriteProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center bg-white border border-slate-150 rounded-3xl dark:bg-slate-900/30 dark:border-slate-850"
          >
            <div className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-rose-50 text-rose-500 dark:bg-rose-950/20 dark:text-rose-400">
              <LucideIcon name="Heart" className="h-8 w-8 fill-current animate-pulse" />
              {/* Floating micro hearts */}
              <span className="absolute -top-1 -right-1 flex h-3 w-3 rounded-full bg-rose-500" />
            </div>
            
            <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-200">
              Sevimlilar ro'yxati bo'sh
            </h3>
            <p className="max-w-xs text-xs text-slate-500 mt-1">
              Sizga yoqqan mahsulotlarni yurakcha belgisini bosib, bu yerga saqlab qo'yishingiz mumkin.
            </p>
            
            <button
              onClick={() => setCurrentTab('katalog')}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-5 py-3 shadow-md shadow-rose-100 dark:shadow-none transition-all cursor-pointer"
            >
              <LucideIcon name="Search" className="h-4 w-4" />
              <span>Mahsulotlarni tomosha qilish</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
export default ClientFavorites;
