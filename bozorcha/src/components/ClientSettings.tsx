import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../utils/format';
import { LucideIcon } from './LucideIcon';

export function ClientSettings() {
  const { userProfile, updateProfile, t, language, setLanguage } = useApp();

  const [name, setName] = useState(userProfile.name);
  const [phone, setPhone] = useState(userProfile.phone);
  const [address, setAddress] = useState(userProfile.address);
  
  const [isEditing, setIsEditing] = useState(false);
  const [topupModalOpened, setTopupModalOpened] = useState(false);
  const [topupAmount, setTopupAmount] = useState<number>(500000);
  const [topUpSuccess, setTopUpSuccess] = useState(false);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, phone, address });
    setIsEditing(false);
  };

  const handleTopUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ balance: userProfile.balance + topupAmount });
    setTopUpSuccess(true);
    setTimeout(() => {
      setTopUpSuccess(false);
      setTopupModalOpened(false);
    }, 1500);
  };

  return (
    <div className="pb-16 max-w-3xl mx-auto">
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-slate-905 tracking-tight dark:text-white sm:text-3.5xl">
          {t('settings.profileTitle')}
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-450 mt-1">
          {t('nav.adminDesc')}
        </p>
      </div>

      <div className="space-y-6">
        {/* WALLET / BALANS BLOCK */}
        <div className="relative overflow-hidden rounded-3xl border border-rose-200 bg-gradient-to-br from-rose-50/60 via-rose-50/10 to-rose-100/40 p-6 shadow-sm dark:bg-slate-900/60 dark:border-rose-950/40">
          <div className="absolute right-[-10px] top-[-10px] h-32 w-32 rounded-full bg-rose-550/10 blur-2xl" />
          
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-md shadow-rose-250 dark:shadow-none">
                <LucideIcon name="ShoppingCart" className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">{t('settings.balance')}</span>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5 sm:text-2.5xl">
                  {formatPrice(userProfile.balance)}
                </h3>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setTopupModalOpened(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold py-3 px-4.5 transition-colors cursor-pointer"
            >
              <LucideIcon name="PlusCircle" className="h-4 w-4" />
              <span>Hisobni To'ldirish</span>
            </motion.button>
          </div>
        </div>

        {/* PROFILE CARD */}
        <div className="rounded-3xl border border-rose-100/70 bg-white p-6 shadow-sm dark:bg-slate-900/30 dark:border-slate-850">
          <div className="mb-5 flex items-center justify-between border-b border-rose-50/50 pb-4 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <LucideIcon name="User" className="h-5 w-5 text-rose-500" />
              <h3 className="text-sm font-extrabold text-slate-905 dark:text-white uppercase tracking-wider">
                {t('settings.profileTitle')}
              </h3>
            </div>

            <button
              onClick={() => {
                if (isEditing) {
                  // Reset states if canceled
                  setName(userProfile.name);
                  setPhone(userProfile.phone);
                  setAddress(userProfile.address);
                }
                setIsEditing(!isEditing);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-700 dark:text-rose-400"
            >
              <LucideIcon name={isEditing ? 'X' : 'Edit'} className="h-4 w-4" />
              <span>{isEditing ? t('cart.cancel') : t('admin.update')}</span>
            </button>
          </div>

          {isEditing ? (
            <form onSubmit={handleProfileSave} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xxs font-bold text-slate-400 uppercase tracking-wider">{t('settings.fullName')}</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-rose-200/60 bg-rose-50/20 py-2.5 px-3.5 text-xs text-slate-800 dark:text-slate-100 focus:outline-hidden focus:ring-1 focus:ring-rose-500 focus:border-rose-500 dark:bg-slate-950 dark:border-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xxs font-bold text-slate-400 uppercase tracking-wider">{t('settings.phoneNumber')}</label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-rose-200/60 bg-rose-50/20 py-2.5 px-3.5 text-xs text-slate-800 dark:text-slate-100 focus:outline-hidden focus:ring-1 focus:ring-rose-500 focus:border-rose-500 dark:bg-slate-950 dark:border-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xxs font-bold text-slate-400 uppercase tracking-wider">{t('settings.shippingAddress')}</label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-rose-200/60 bg-rose-50/20 py-2.5 px-3.5 text-xs text-slate-800 dark:text-slate-100 focus:outline-hidden focus:ring-1 focus:ring-rose-500 focus:border-rose-500 dark:bg-slate-950 dark:border-slate-800"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold py-2.5 px-6 transition-transform hover:scale-103 cursor-pointer shadow-md shadow-rose-200 dark:shadow-none"
                >
                  {t('settings.save')}
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="bg-rose-50/30 border border-rose-100/50 dark:bg-slate-950/60 p-4.5 rounded-2xl dark:border-slate-800">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t('settings.fullName')}:</span>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-150 mt-1">{userProfile.name}</p>
                </div>
                <div className="bg-rose-50/30 border border-rose-100/50 dark:bg-slate-950/60 p-4.5 rounded-2xl dark:border-slate-800">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t('settings.phoneNumber')}:</span>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-150 mt-1">{userProfile.phone}</p>
                </div>
              </div>

              <div className="bg-rose-50/30 border border-rose-100/50 dark:bg-slate-950/60 p-4.5 rounded-2xl dark:border-slate-800">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t('settings.shippingAddress')}:</span>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                  {userProfile.address}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* THEME & SYSTEM PREFERENCES */}
        <div className="rounded-3xl border border-rose-100/70 bg-white p-6 shadow-sm dark:bg-slate-900/30 dark:border-slate-850">
          <div className="mb-5 flex items-center gap-2.5 border-b border-rose-50/50 pb-4 dark:border-slate-800">
            <LucideIcon name="Settings" className="h-5 w-5 text-rose-500" />
            <h3 className="text-sm font-extrabold text-slate-905 dark:text-white uppercase tracking-wider">
              {t('settings.darkMode')} & {t('settings.selectLanguage')}
            </h3>
          </div>

          <div className="space-y-5">
            {/* Dark mode toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-slate-950 dark:text-rose-400">
                  <LucideIcon name={userProfile.isDarkMode ? 'Moon' : 'Sun'} className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">{t('settings.darkMode')}</h4>
                  <p className="text-[10px] text-slate-450 dark:text-slate-400">Ko'zni himoya qiluvchi to'q rangli interfeys</p>
                </div>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={userProfile.isDarkMode}
                  onChange={(e) => updateProfile({ isDarkMode: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-hidden rounded-full peer dark:bg-slate-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-rose-600" />
              </label>
            </div>

            <hr className="border-rose-50 dark:border-slate-800" />

            {/* INTERACTIVE LANGUAGE SELECTOR (UZ, RU, EN) */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-slate-950 dark:text-rose-450">
                  <LucideIcon name="Languages" className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">{t('settings.selectLanguage')}</h4>
                  <p className="text-[10px] text-slate-450 dark:text-slate-400">Default standard language</p>
                </div>
              </div>

              {/* 3 Interactive Buttons for Uzbek, Russian and English */}
              <div className="flex gap-1.5 rounded-xl bg-rose-50 p-1 dark:bg-slate-950 border border-rose-100/40 dark:border-slate-800">
                <button
                  onClick={() => setLanguage('uz')}
                  className={`rounded-lg px-3 py-1.5 text-xxs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    language === 'uz'
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'text-rose-800 hover:bg-rose-100/50 dark:text-slate-300 dark:hover:bg-slate-900'
                  }`}
                >
                  O'zbek
                </button>
                <button
                  onClick={() => setLanguage('ru')}
                  className={`rounded-lg px-3 py-1.5 text-xxs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    language === 'ru'
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'text-rose-800 hover:bg-rose-100/50 dark:text-slate-300 dark:hover:bg-slate-900'
                  }`}
                >
                  Русский
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`rounded-lg px-3 py-1.5 text-xxs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    language === 'en'
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'text-rose-800 hover:bg-rose-100/50 dark:text-slate-300 dark:hover:bg-slate-900'
                  }`}
                >
                  English
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TOP-UP MODAL SIMULATION */}
      <AnimatePresence>
        {topupModalOpened && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setTopupModalOpened(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            />
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative z-10 max-w-sm w-full rounded-3xl bg-white border border-rose-100 p-6 shadow-2xl dark:bg-slate-950 dark:border-slate-800"
            >
              <div className="mb-4 flex items-center justify-between border-b border-rose-50 w-full pb-3.5 dark:border-slate-800">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                  Balansni To'ldirish
                </h3>
                <button
                  onClick={() => setTopupModalOpened(false)}
                  className="rounded-full bg-slate-50 p-1 text-slate-450 dark:bg-slate-900"
                >
                  <LucideIcon name="X" className="h-4 w-4" />
                </button>
              </div>

              {topUpSuccess ? (
                <div className="py-8 text-center space-y-3">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-500 dark:bg-emerald-950/20">
                    <LucideIcon name="Check" className="h-6 w-6 stroke-[3]" />
                  </div>
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">Balans to'ldirildi!</h4>
                  <p className="text-xxs text-slate-500">Muvaffaqiyatli amalga oshirildi.</p>
                </div>
              ) : (
                <form onSubmit={handleTopUpSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xxs font-bold text-slate-450">Top-up Miqdori (so'm)</label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                       {[100000, 500000, 1000000, 5000000].map((sum) => (
                        <button
                          type="button"
                          key={sum}
                          onClick={() => setTopupAmount(sum)}
                          className={`rounded-xl border py-2 text-xs font-bold transition-all text-center cursor-pointer ${
                            topupAmount === sum
                              ? 'bg-rose-50 border-rose-500 text-rose-600 dark:bg-rose-955/25 dark:border-rose-450'
                              : 'bg-white border-slate-100 text-slate-605 dark:bg-slate-900 dark:border-slate-800'
                          }`}
                        >
                          +{formatPrice(sum)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold py-3 text-center transition-colors cursor-pointer shadow-md shadow-rose-200 dark:shadow-none"
                    >
                      Tasdiqlash va To'ldirish
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
export default ClientSettings;
