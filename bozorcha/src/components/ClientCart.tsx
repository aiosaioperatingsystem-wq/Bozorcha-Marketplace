import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../utils/format';
import { LucideIcon } from './LucideIcon';

export function ClientCart() {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    checkoutCart,
    userProfile,
    setCurrentTab
  } = useApp();

  const [checkoutOpened, setCheckoutOpened] = useState(false);
  const [successOrderOpened, setSuccessOrderOpened] = useState(false);
  
  // Checkout Form states
  const [formName, setFormName] = useState(userProfile.name);
  const [formPhone, setFormPhone] = useState(userProfile.phone);
  const [formAddress, setFormAddress] = useState(userProfile.address);
  const [paymentMethod, setPaymentMethod] = useState('Naqd yetkazilganda (Naqd pul)');

  const totalProductsPrice = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  
  // Custom delivery policy: free delivery for orders above 500,000 so'm, else 20,000 so'm.
  const deliveryThreshold = 500000;
  const deliveryPrice = totalProductsPrice > deliveryThreshold || totalProductsPrice === 0 ? 0 : 25000;
  const finalTotalPrice = totalProductsPrice + deliveryPrice;

  // Validation
  const isFormValid = formName.trim() && formPhone.trim() && formAddress.trim();

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    const completed = checkoutCart({
      name: formName,
      phone: formPhone,
      address: formAddress,
      paymentMethod
    });

    if (completed) {
      setCheckoutOpened(false);
      setSuccessOrderOpened(true);
    }
  };

  return (
    <div className="pb-24">
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight dark:text-white sm:text-3.5xl">
          Savatchangiz
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Siz tanlagan va sotib olishga tayyorlangan mahsulotlar ro'yxati
        </p>
      </div>

      {cart.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* CART ITEMS LIST */}
          <div className="space-y-4 lg:col-span-8">
            <AnimatePresence mode="popLayout">
              {cart.map((item) => (
                <motion.div
                  key={item.product.id}
                  id={`cart-item-${item.product.id}`}
                  layout
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-xs dark:bg-slate-900/30 dark:border-slate-850 sm:flex-row sm:items-center"
                >
                  {/* Photo */}
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-50 border dark:bg-slate-950 dark:border-slate-800">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="truncate text-sm font-bold text-slate-850 dark:text-slate-100">
                      {item.product.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-450 dark:text-slate-500">
                      Dona narxi: {formatPrice(item.product.price)}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
                      Jami: {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </div>

                  {/* Quantity Controls & Remove */}
                  <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3.5 sm:border-0 sm:pt-0">
                    {/* Controls */}
                    <div className="flex items-center border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-950 overflow-hidden">
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        className="flex h-8.5 w-8.5 items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900 active:bg-slate-200"
                      >
                        <LucideIcon name="Minus" className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-9 text-center text-xs font-bold text-slate-800 dark:text-slate-200">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        className="flex h-8.5 w-8.5 items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900 active:bg-slate-200"
                      >
                        <LucideIcon name="Plus" className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="flex h-8.5 w-8.5 items-center justify-center rounded-xl bg-slate-50 text-slate-450 hover:bg-rose-50 hover:text-rose-600 dark:bg-slate-900 dark:hover:bg-rose-950/20"
                    >
                      <LucideIcon name="Trash2" className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* SUMMARY SIDEBAR */}
          <div className="col-span-1 lg:col-span-4">
            <div className="rounded-2.5xl border border-rose-100 bg-rose-50/20 p-6 shadow-sm dark:bg-slate-900/15 dark:border-slate-850">
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white uppercase tracking-wider mb-5">
                Xarid yakuni
              </h2>

              <div className="space-y-3.5 border-b border-rose-100/50 pb-5 dark:border-slate-800">
                <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
                  <span>Mahsulotlar soni:</span>
                  <span className="text-slate-800 dark:text-slate-250 font-bold">
                    {cart.reduce((s, i) => s + i.quantity, 0)} ta
                  </span>
                </div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
                  <span>Yetkazib berish:</span>
                  <span className={deliveryPrice === 0 ? "text-emerald-600 dark:text-emerald-400 font-bold" : "text-slate-800 dark:text-slate-250 font-bold"}>
                    {deliveryPrice === 0 ? 'Tekin' : formatPrice(deliveryPrice)}
                  </span>
                </div>
                {deliveryPrice > 0 && (
                  <div className="rounded-xl bg-amber-500/10 p-2.5 text-[11px] text-amber-700 dark:text-amber-400">
                    Yana <strong>{formatPrice(deliveryThreshold - totalProductsPrice)}</strong> ga xarid qiling va bepul yetkazib berish xizmatidan bahramand bo'ling!
                  </div>
                )}
              </div>

              <div className="mt-5 flex justify-between items-baseline mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Umumiy Summa:</span>
                <span className="text-lg font-extrabold text-rose-650 dark:text-rose-400">
                  {formatPrice(finalTotalPrice)}
                </span>
              </div>

              <motion.button
                id="buyurtma-berish-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCheckoutOpened(true)}
                className="w-full rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold py-3.5 text-center shadow-lg shadow-rose-200 dark:shadow-none transition-all cursor-pointer"
              >
                Buyurtma Berish
              </motion.button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center bg-white border border-slate-100 rounded-3xl dark:bg-slate-900/30 dark:border-slate-850">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-50 text-slate-400 dark:bg-slate-900 dark:text-slate-700 mb-5">
            <LucideIcon name="ShoppingCart" className="h-8 w-8" />
          </div>
          <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-200">
            Savatchangiz hozircha bo'sh
          </h3>
          <p className="max-w-xs text-xs text-slate-500 mt-1">
            Bozorimiz katalogidan o'zingiz xohlagan ajoyib mahsulotlarni tanlab savatchangizga kiriting.
          </p>
          <button
            onClick={() => setCurrentTab('katalog')}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-5 py-3 shadow-md shadow-rose-100 dark:shadow-none cursor-pointer"
          >
            <LucideIcon name="Search" className="h-4 w-4" />
            <span>Xaridni davom ettirish</span>
          </button>
        </div>
      )}

      {/* CHECKOUT SYSTEM SLIDING MODAL */}
      <AnimatePresence>
        {checkoutOpened && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setCheckoutOpened(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '105%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 210 }}
              className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white p-6 shadow-2xl dark:bg-slate-950 flex flex-col h-full"
            >
              {/* Header */}
              <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                <span className="text-base font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                  Rasmiylashtirish ma'lumotlari
                </span>
                <button
                  onClick={() => setCheckoutOpened(false)}
                  className="rounded-full bg-slate-50 p-1.5 text-slate-450 dark:bg-slate-900"
                >
                  <LucideIcon name="X" className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Form Content */}
              <form onSubmit={handleCheckoutSubmit} className="flex-1 overflow-y-auto space-y-5 pr-1 pb-6">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Qabul qiluvchi ismi</label>
                  <div className="relative mt-1.5">
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full rounded-xl border border-slate-205 py-2.5 pl-9 pr-3.5 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-rose-500 focus:border-rose-500 dark:bg-slate-900 dark:border-slate-800"
                      placeholder="Masalan: Azamat Karimov"
                    />
                    <LucideIcon name="User" className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Telefon raqami</label>
                  <div className="relative mt-1.5">
                    <input
                      type="tel"
                      required
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      className="w-full rounded-xl border border-slate-205 py-2.5 pl-9 pr-3.5 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-rose-500 focus:border-rose-500 dark:bg-slate-900 dark:border-slate-800"
                      placeholder="+998 90 123 45 67"
                    />
                    <LucideIcon name="Phone" className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Yetkazib berish manzili</label>
                  <div className="relative mt-1.5">
                    <textarea
                      required
                      rows={3}
                      value={formAddress}
                      onChange={(e) => setFormAddress(e.target.value)}
                      className="w-full rounded-xl border border-slate-205 py-2.5 pl-9 pr-3.5 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-rose-500 focus:border-rose-500 dark:bg-slate-900 dark:border-slate-800"
                      placeholder="Toshkent shahri, Yunusobod tumani..."
                    />
                    <LucideIcon name="MapPin" className="absolute left-3 top-4 h-4.5 w-4.5 text-slate-400" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">To'lov vaqtida usuli</label>
                  <div className="grid grid-cols-1 gap-2.5">
                    {[
                      'Naqd yetkazilganda (Naqd pul)',
                      'Click, Payme orqali (Karta)',
                      'Tizim balansi hisobidan (Simulyatsiya)'
                    ].map((method) => {
                      const isSelected = paymentMethod === method;
                      return (
                        <button
                          type="button"
                          key={method}
                          onClick={() => setPaymentMethod(method)}
                          className={`flex items-center gap-3 rounded-xl border p-3.5 text-xs font-semibold text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-rose-50 border-rose-500 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-850 dark:text-slate-400'
                          }`}
                        >
                          <span className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-rose-500' : 'border-slate-300'}`}>
                            {isSelected && <span className="h-2 w-2 rounded-full bg-rose-500" />}
                          </span>
                          <span>{method}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sub Total Review */}
                <div className="bg-slate-50 dark:bg-slate-900/40 rounded-xl p-4.5 border border-slate-100 dark:border-slate-850 mt-4">
                  <h4 className="text-xs font-bold uppercase text-slate-450 tracking-wider mb-2.5">Buyurtma tahlili</h4>
                  <div className="flex justify-between text-xs text-slate-550 mb-1.5">
                    <span>Mahsulotlar:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{formatPrice(totalProductsPrice)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-550 mb-1.5">
                    <span>Yetkazish:</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">{deliveryPrice === 0 ? 'Tekin' : formatPrice(deliveryPrice)}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200/50 pt-2.5 text-xs text-slate-800 dark:text-slate-100 font-extrabold">
                    <span>Yakuniy summa:</span>
                    <span className="text-rose-600 dark:text-rose-400 text-sm">{formatPrice(finalTotalPrice)}</span>
                  </div>
                </div>

                <div className="pt-4">
                  <motion.button
                    id="submit-checkout-btn"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={!isFormValid}
                    type="submit"
                    className={`w-full rounded-xl py-3 text-center text-sm font-bold text-white shadow-md cursor-pointer ${
                      isFormValid
                        ? 'bg-rose-600 hover:bg-rose-700 shadow-rose-200 dark:shadow-none'
                        : 'bg-slate-300 dark:bg-slate-800 cursor-not-allowed text-slate-500'
                    }`}
                  >
                    Buyurtmani Tasdiqlash
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* CHECKOUT SUCCESS MODAL */}
      <AnimatePresence>
        {successOrderOpened && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative z-10 max-w-sm w-full rounded-3xl bg-white p-6 shadow-2xl text-center dark:bg-slate-950"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-500 dark:bg-emerald-950/20">
                <LucideIcon name="CheckCircle2" className="h-8 w-8" />
              </div>
              
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Buyurtmangiz qabul qilindi!
              </h2>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed mb-6">
                Xaridingiz uchun tashakkurnoma bildiramiz! Operatorimiz tez orada siz bilan bog'lanib, jo'natmani kelishadi. Tizim sizning yangi buyurtmangizni <strong>Admin orderlar</strong> panelida shakllantirdi.
              </p>

              <div className="grid grid-cols-1 gap-2.5">
                <button
                  onClick={() => {
                    setSuccessOrderOpened(false);
                    setCurrentTab('asosiy');
                  }}
                  className="w-full rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-3 transition-colors cursor-pointer"
                >
                  Asosiy sahifaga qaytish
                </button>
                <div className="text-[10px] uppercase font-mono tracking-wider text-slate-400">
                  yoki bosh tablar orqali harakatlaning
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
export default ClientCart;
