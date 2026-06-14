import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { LucideIcon } from './LucideIcon';
import { formatPrice } from '../utils/format';

export const ProductDetailModal: React.FC = () => {
  const { selectedProduct, setSelectedProduct, addToCart, t, categories } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  if (!selectedProduct) return null;

  const product = selectedProduct;
  const categoryName = categories.find(c => c.id === product.categoryId)?.name || '';

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      setSelectedProduct(null);
    }, 1200);
  };

  const incrementQty = () => setQuantity(prev => prev + 1);
  const decrementQty = () => setQuantity(prev => Math.max(1, prev - 1));

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop glassmorphism effect overlay */}
        <motion.div
          id="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProduct(null)}
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-md dark:bg-black/60"
        />

        {/* Modal Window Container */}
        <motion.div
          id="product-detail-modal-box"
          initial={{ scale: 0.92, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 30 }}
          transition={{ type: "spring", damping: 25, stiffness: 350 }}
          className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-rose-50/98 border border-white p-5 shadow-2xl backdrop-blur-xl dark:bg-slate-900 dark:border-slate-800 md:p-6"
        >
          {/* Close button with subtle microanimation */}
          <button
            id="close-modal-btn"
            onClick={() => setSelectedProduct(null)}
            className="absolute top-4 right-4 z-25 flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-slate-500 shadow-md backdrop-blur-md transition-all hover:bg-rose-500 hover:text-white dark:bg-slate-850 dark:text-slate-400 dark:hover:bg-rose-600"
          >
            <LucideIcon name="X" className="h-4.5 w-4.5" />
          </button>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Left side: Product Image with customized badges */}
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2.5xl bg-white border border-rose-100/50 dark:bg-slate-950 dark:border-slate-800/80">
              <img
                src={product.image}
                alt={product.name}
                loading="eager"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              
              <div className="absolute top-4 left-4 flex flex-col gap-1.5 items-start">
                {product.isFeatured && (
                  <span className="rounded-full bg-amber-500 px-3.5 py-0.5 text-xxs font-bold uppercase tracking-wider text-white shadow-sm">
                    {t('home.featured')}
                  </span>
                )}
                {product.salesCount > 100 && (
                  <span className="rounded-full bg-rose-600 px-3.5 py-0.5 text-xxs font-bold uppercase tracking-wider text-white shadow-sm">
                    {t('home.bestSeller')}
                  </span>
                )}
              </div>

              <div className="absolute bottom-3 left-3 rounded-xl bg-slate-900/85 px-3 py-1 font-mono text-[10px] text-white">
                {product.id}
              </div>
            </div>

            {/* Right side: Detailed product attributes */}
            <div className="flex flex-col justify-between pt-2">
              <div>
                {/* Category and Rating review header */}
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-rose-100/80 px-2.5 py-1 text-xs font-bold text-rose-650 dark:bg-rose-955/20 dark:text-rose-400">
                    {categoryName}
                  </span>
                  
                  <div className="flex items-center gap-1 rounded-lg bg-amber-500/10 px-2 py-0.5 text-xs font-bold text-amber-500">
                    <LucideIcon name="Star" className="h-3.5 w-3.5 fill-current" />
                    <span>{product.rating}</span>
                  </div>

                  <span className="text-[11px] font-medium text-slate-400">
                    ({product.salesCount} {t('home.sold')})
                  </span>
                </div>

                {/* Main Title heading  */}
                <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                  {product.name}
                </h2>

                {/* Stock availability badge */}
                <div className="mt-2 flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-450">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{t('detail.inStock')}</span>
                  <span className="text-slate-300 dark:text-slate-600">|</span>
                  <span className="text-slate-500 dark:text-slate-400">{t('detail.stock')}: 42 ta</span>
                </div>

                {/* Subtitle / product description wrapper */}
                <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {t('detail.description')}
                  </h4>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-h-[140px] overflow-y-auto scrollbar-none">
                    {product.description || "Ushbu premium mahsulot sifatli materiallardan tayyorlangan bo'lib, xaridoring eng talabchan ehtiyojlariga to'lik javob beradi."}
                  </p>
                </div>

                {/* Dynamic Product Specification Sheet */}
                <div className="mt-4 rounded-2xl bg-rose-100/30 p-3.5 border border-rose-200/20 dark:bg-slate-850 dark:border-slate-800">
                  <h4 className="mb-2 text-xxs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-400">
                    {t('detail.specs')}
                  </h4>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-650 dark:text-slate-300">
                    <div className="flex justify-between border-b border-rose-100/40 pb-1 dark:border-slate-800/40">
                      <span className="font-medium text-slate-400">Brend:</span>
                      <span className="font-semibold text-slate-800 dark:text-white">Premium Brand</span>
                    </div>
                    <div className="flex justify-between border-b border-rose-100/40 pb-1 dark:border-slate-800/40">
                      <span className="font-medium text-slate-400">Kafolat:</span>
                      <span className="font-semibold text-slate-800 dark:text-white">12 oy</span>
                    </div>
                    <div className="flex justify-between border-b border-rose-100/40 pb-1 dark:border-slate-800/40">
                      <span className="font-medium text-slate-400">Ishlab chiqaruvchi:</span>
                      <span className="font-semibold text-slate-800 dark:text-white">Uzbekistan</span>
                    </div>
                    <div className="flex justify-between border-b border-rose-100/40 pb-1 dark:border-slate-800/40">
                      <span className="font-medium text-slate-400">Holati:</span>
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">Yangi o'ramda</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pricing, Quantity adjustment, and Cart Checkout operations */}
              <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  {/* Price breakdown */}
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {t('home.priceLabel')}
                    </span>
                    <span className="text-xl font-black text-rose-600 dark:text-rose-400 sm:text-2xl">
                      {formatPrice(product.price * quantity)}
                    </span>
                  </div>

                  {/* Quantity controls */}
                  <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1 shadow-xs dark:bg-slate-950 dark:border-slate-800">
                    <motion.button
                      id="qty-decrement-btn"
                      whileTap={{ scale: 0.8 }}
                      onClick={decrementQty}
                      className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-rose-50 text-slate-650 dark:hover:bg-slate-800 dark:text-slate-300"
                    >
                      <LucideIcon name="Minus" className="h-4 w-4" />
                    </motion.button>
                    
                    <span className="w-8 text-center text-sm font-bold text-slate-900 dark:text-white">
                      {quantity}
                    </span>

                    <motion.button
                      id="qty-increment-btn"
                      whileTap={{ scale: 0.8 }}
                      onClick={incrementQty}
                      className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-rose-50 text-slate-650 dark:hover:bg-slate-800 dark:text-slate-300"
                    >
                      <LucideIcon name="Plus" className="h-4 w-4" />
                    </motion.button>
                  </div>

                  {/* Add action trigger button */}
                  <motion.button
                    id="modal-add-to-cart-action"
                    onClick={handleAddToCart}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex flex-1 items-center justify-center min-w-[140px] gap-2 rounded-xl py-3 text-sm font-bold text-white shadow-lg transition-all ${
                      isAdded
                        ? 'bg-emerald-500 shadow-emerald-200 dark:shadow-none'
                        : 'bg-rose-600 hover:bg-rose-700 shadow-rose-200 dark:shadow-none'
                    }`}
                  >
                    <LucideIcon name={isAdded ? "Check" : "ShoppingCart"} className="h-4.5 w-4.5" />
                    <span>{isAdded ? t('home.addedToCart') : t('home.addToCart')}</span>
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
export default ProductDetailModal;
