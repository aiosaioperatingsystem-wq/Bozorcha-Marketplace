import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../utils/format';
import { LucideIcon } from './LucideIcon';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { favorites, toggleFavorite, addToCart, categories, setSelectedProduct } = useApp();
  const isLiked = favorites.includes(product.id);
  const [isAdded, setIsAdded] = useState(false);

  const categoryName = categories.find(c => c.id === product.categoryId)?.name || '';

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <motion.div
      id={`product-card-${product.id}`}
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      onClick={() => setSelectedProduct(product)}
      className="group relative flex flex-col overflow-hidden rounded-2.5xl bg-white/45 backdrop-blur-md border border-rose-100/60 dark:border-rose-950/55 shadow-xs transition-all duration-300 hover:shadow-xl hover:shadow-rose-500/5 hover:-translate-y-1 hover:border-rose-350 cursor-pointer dark:bg-[#1c080b]/55 dark:hover:border-rose-800/60"
    >
      {/* Product Image and Badges */}
      <div className="relative aspect-square overflow-hidden bg-rose-50/40 dark:bg-rose-950/10">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
        />

        {/* Favorite Icon Button */}
        <motion.button
          id={`fav-btn-${product.id}`}
          onClick={() => toggleFavorite(product.id)}
          whileTap={{ scale: 0.85 }}
          className={`absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border shadow-sm backdrop-blur-md transition-colors ${
            isLiked
              ? 'bg-rose-500 border-rose-500 text-white'
              : 'bg-white/90 border-slate-200 text-slate-500 hover:text-rose-500 hover:bg-white dark:bg-slate-950/80 dark:border-slate-800'
          }`}
        >
          <LucideIcon
            name="Heart"
            className={`h-4.5 w-4.5 ${isLiked ? 'fill-current' : ''}`}
          />
        </motion.button>

        {/* Categories / Badges overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          {product.isFeatured && (
            <span className="rounded-full bg-amber-500 px-3 py-0.5 text-xxs font-bold uppercase tracking-wider text-white shadow-sm">
              Tavsiya
            </span>
          )}
          {product.salesCount > 100 && (
            <span className="rounded-full bg-rose-600 px-3 py-0.5 text-xxs font-bold uppercase tracking-wider text-white shadow-sm">
              Xit Savdo
            </span>
          )}
        </div>

        {/* Category Overlay on base */}
        <span className="absolute bottom-2 left-2 rounded bg-slate-900/70 text-[10px] font-medium tracking-wide text-white px-2 py-0.5 backdrop-blur-xs">
          {categoryName}
        </span>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col p-4.5">
        <div className="mb-1.5 flex items-center gap-2">
          {/* Rating */}
          <div className="flex items-center gap-0.5 text-amber-500 text-xs">
            <LucideIcon name="Star" className="h-3.5 w-3.5 fill-current" />
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {product.rating}
            </span>
          </div>
          <span className="text-slate-350 dark:text-slate-600">•</span>
          {/* Sales count */}
          <span className="text-xxs text-slate-455 dark:text-slate-500 font-medium">
            {product.salesCount} ta sotilgan
          </span>
        </div>

        {/* Product Title */}
        <h3 className="mb-2 line-clamp-2 text-sm font-extrabold tracking-tight text-rose-950 dark:text-rose-101 group-hover:text-rose-605 dark:group-hover:text-rose-350 transition-colors">
          {product.name}
        </h3>

        {/* Description Snippet */}
        <p className="mb-4 line-clamp-2 text-xs text-rose-900/65 dark:text-rose-350/65 leading-relaxed font-medium">
          {product.description}
        </p>

        {/* Pricing & Add to Cart Action */}
        <div className="mt-auto flex items-center justify-between gap-2.5 pt-2">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-rose-400/80 font-bold dark:text-rose-450">
              Narxi:
            </span>
            <span className="text-sm font-extrabold text-[#7c1a2f] dark:text-rose-100 md:text-base tracking-tight">
              {formatPrice(product.price)}
            </span>
          </div>

          <motion.button
            id={`add-to-cart-btn-${product.id}`}
            onClick={handleAddToCart}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex h-10 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold shadow-sm transition-all duration-200 ${
              isAdded
                ? 'bg-emerald-500 text-white shadow-emerald-200 dark:shadow-none'
                : 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-200 dark:shadow-none'
            }`}
          >
            {isAdded ? (
              <>
                <LucideIcon name="Check" className="h-4 w-4 stroke-[3]" />
                <span className="hidden sm:inline">Qo'shildi</span>
              </>
            ) : (
              <>
                <LucideIcon name="ShoppingCart" className="h-4 w-4" />
                <span className="hidden sm:inline">Savatchaga</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
