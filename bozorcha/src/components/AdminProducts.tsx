import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { formatPrice } from '../utils/format';
import { LucideIcon } from './LucideIcon';

export function AdminProducts() {
  const { products, categories, addProduct, updateProduct, deleteProduct } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpened, setModalOpened] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form states
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('electronics');
  const [formDescription, setFormDescription] = useState('');
  const [formPrice, setFormPrice] = useState<number | ''>('');
  const [formImage, setFormImage] = useState('');
  const [formIsFeatured, setFormIsFeatured] = useState(false);

  // Filter products in Admin panel list
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openAddModal = () => {
    setEditingProduct(null);
    setFormName('');
    setFormCategory('electronics');
    setFormDescription('');
    setFormPrice('');
    // Propose beautiful default Unsplash placeholder
    setFormImage('https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop');
    setFormIsFeatured(false);
    setModalOpened(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormCategory(product.categoryId);
    setFormDescription(product.description);
    setFormPrice(product.price);
    setFormImage(product.image);
    setFormIsFeatured(!!product.isFeatured);
    setModalOpened(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formPrice) return;

    const productPayload = {
      name: formName,
      categoryId: formCategory,
      description: formDescription,
      price: Number(formPrice),
      image: formImage || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop',
      isFeatured: formIsFeatured
    };

    if (editingProduct) {
      updateProduct({
        ...editingProduct,
        ...productPayload
      });
    } else {
      addProduct(productPayload);
    }

    setModalOpened(false);
  };

  const handleDelete = (productId: string) => {
    if (confirm("Haqiqatan ham ushbu mahsulotni tizimdan o'chirmoqchimisiz?")) {
      deleteProduct(productId);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search and Main Add action */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4.5 rounded-2.5xl shadow-xs">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Nom bo'yicha qidirish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-205 py-2.5 pl-9 pr-3.5 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-rose-500 dark:bg-slate-950 dark:border-slate-800"
          />
          <LucideIcon name="Search" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        </div>

        <motion.button
          id="admin-add-product-btn"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold py-2.5 px-5.5 shadow-md shadow-rose-100 dark:shadow-none transition-colors cursor-pointer"
        >
          <LucideIcon name="Plus" className="h-4.5 w-4.5" />
          <span>Yangi Mahsulot Qo'shish</span>
        </motion.button>
      </div>

      {/* PRODUCTS DASH TABLE */}
      <div className="overflow-x-auto rounded-2.5xl border border-slate-100 bg-white shadow-sm dark:bg-slate-900/30 dark:border-slate-850">
        <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-800 text-left">
          <thead className="bg-slate-50 text-[10px] uppercase font-bold tracking-wider text-slate-450 dark:bg-slate-950">
            <tr>
              <th className="px-6 py-4.5">Mahsulot</th>
              <th className="px-6 py-4.5">Turkum</th>
              <th className="px-6 py-4.5">Narxi</th>
              <th className="px-6 py-4.5">Sotuv soni</th>
              <th className="px-6 py-4.5">Reyting</th>
              <th className="px-6 py-4.5 text-right">Amallar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-xs font-semibold text-slate-700 dark:text-slate-250">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((p) => {
                const categoryLabel = categories.find(c => c.id === p.categoryId)?.name || p.categoryId;
                return (
                  <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-10 w-10 shrink-0 rounded-lg object-cover border dark:border-slate-800"
                        />
                        <div className="min-w-0 max-w-xs">
                          <p className="truncate text-xs font-bold text-slate-900 dark:text-white">{p.name}</p>
                          <p className="truncate text-[10px] text-slate-400 font-medium">{p.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xxs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                        {categoryLabel}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-900 font-extrabold dark:text-white">
                      {formatPrice(p.price)}
                    </td>
                    <td className="px-6 py-4 font-mono text-slate-500">
                      {p.salesCount} ta
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-amber-500">
                        <LucideIcon name="Star" className="h-3.5 w-3.5 fill-current" />
                        <span>{p.rating}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* Edit button */}
                        <button
                          onClick={() => openEditModal(p)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-slate-600 hover:bg-rose-50 hover:text-rose-600 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-rose-950/20"
                          title="Tahrirlash"
                        >
                          <LucideIcon name="Edit" className="h-3.5 w-3.5" />
                        </button>
                        {/* Delete button */}
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-slate-600 hover:bg-rose-50 hover:text-rose-600 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-rose-950/20"
                          title="O'chirish"
                        >
                          <LucideIcon name="Trash2" className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} className="text-center py-12 text-slate-400">
                  Mos tushuvchi mahsulot topilmadi.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ADD / EDIT FORM MODAL */}
      <AnimatePresence>
        {modalOpened && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpened(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative z-10 max-w-lg w-full rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-950 flex flex-col max-h-[90vh]"
            >
              <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3.5 dark:border-slate-800">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                  {editingProduct ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot qo\'shish'}
                </h3>
                <button
                  onClick={() => setModalOpened(false)}
                  className="rounded-full bg-slate-50 p-1 text-slate-450 dark:bg-slate-900"
                >
                  <LucideIcon name="X" className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleFormSubmit} className="flex-1 overflow-y-auto space-y-4 pr-1 pb-4">
                <div>
                  <label className="block text-xxs font-bold text-slate-400 uppercase tracking-wider">Mahsulot nomi</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Masalan: Samsung Galaxy Ultra S26"
                    className="mt-1.5 w-full rounded-xl border border-slate-205 py-2.5 px-3.5 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-rose-500 focus:border-rose-500 dark:bg-slate-900 dark:border-slate-800"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xxs font-bold text-slate-400 uppercase tracking-wider">Mahsulot turkumi</label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-205 py-2.5 px-3.5 text-xs text-slate-800 dark:text-slate-100 focus:outline-hidden focus:ring-1 focus:ring-rose-500 focus:border-rose-500 dark:bg-slate-900 dark:border-slate-800"
                    >
                      {categories.filter(c => c.id !== 'all').map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xxs font-bold text-slate-400 uppercase tracking-wider">Narxi (so'm)</label>
                    <input
                      type="number"
                      required
                      min={100}
                      value={formPrice}
                      onChange={(e) => setFormPrice(e.target.value === '' ? '' : Number(e.target.value))}
                      placeholder="1200000"
                      className="mt-1.5 w-full rounded-xl border border-slate-205 py-2.5 px-3.5 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-rose-500 focus:border-rose-500 dark:bg-slate-900 dark:border-slate-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xxs font-bold text-slate-400 uppercase tracking-wider">Rasm havolasi (Image URL)</label>
                  <input
                    type="url"
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="mt-1.5 w-full rounded-xl border border-slate-205 py-2.5 px-3.5 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-rose-500 focus:border-rose-500 dark:bg-slate-900 dark:border-slate-800 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xxs font-bold text-slate-400 uppercase tracking-wider">Tavsif (Description)</label>
                  <textarea
                    rows={3}
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    placeholder="Mahsulot haqida batafsil ma'lumot..."
                    className="mt-1.5 w-full rounded-xl border border-slate-205 py-2.5 px-3.5 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-rose-500 focus:border-rose-500 dark:bg-slate-900 dark:border-slate-800"
                  />
                </div>

                <div className="flex items-center gap-2.5 bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border">
                  <input
                    type="checkbox"
                    id="isFeaturedCheck"
                    checked={formIsFeatured}
                    onChange={(e) => setFormIsFeatured(e.target.checked)}
                    className="h-4.5 w-4.5 rounded-sm text-rose-600 focus:ring-rose-500 border-slate-300"
                  />
                  <label htmlFor="isFeaturedCheck" className="text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
                    Asosiy sahifada tavsiya etilgan mahsulot o'laroq ko'rsatish
                  </label>
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold py-3 text-center transition-colors cursor-pointer"
                  >
                    {editingProduct ? 'Tahrirni Saqlash' : 'Mahsulotni Yaratish'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
export default AdminProducts;
