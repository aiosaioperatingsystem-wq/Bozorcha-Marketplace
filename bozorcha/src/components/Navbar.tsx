import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { LucideIcon } from './LucideIcon';

export function Navbar() {
  const {
    currentTab,
    setCurrentTab,
    activeAdminTab,
    setActiveAdminTab,
    isAdminMode,
    cart,
    favorites,
    t,
    navigateTo
  } = useApp();

  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);
  const favoritesCount = favorites.length;

  // Custom Client navigation definitions with translated titles
  interface ClientTab {
    id: 'asosiy' | 'katalog' | 'sevimlilar' | 'savatcha' | 'sozlamalar';
    name: string;
    icon: string;
    badge?: number;
  }

  const CLIENT_TABS: ClientTab[] = [
    { id: 'asosiy', name: t('nav.home'), icon: 'Home' },
    { id: 'katalog', name: t('nav.catalog'), icon: 'LayoutGrid' },
    { id: 'sevimlilar', name: t('nav.favorites'), icon: 'Heart', badge: favoritesCount },
    { id: 'savatcha', name: t('nav.cart'), icon: 'ShoppingCart', badge: cartItemsCount },
    { id: 'sozlamalar', name: t('nav.settings'), icon: 'Settings' }
  ];

  // Custom Admin navigation definitions with translated titles
  const ADMIN_TABS = [
    { id: 'mahsulotlar', name: t('admin.productsTitle'), icon: 'SlidersHorizontal' },
    { id: 'buyurtmalar', name: t('admin.ordersTitle'), icon: 'FileText' }
  ] as const;

  return (
    <>
      {/* 1. TOP GLOBAL HEADER FRAME */}
      <header className="sticky top-0 z-40 w-full border-b border-rose-200/35 bg-rose-100/40 backdrop-blur-md dark:border-rose-950/30 dark:bg-[#1c080b]/90">
        <div className="mx-auto flex max-w-7xl h-16.5 items-center justify-between px-4 sm:px-6">
          
          {/* LOGO */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigateTo('/')}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-rose-600 to-red-500 text-white shadow-lg shadow-rose-500/20 dark:shadow-none animate-pulse">
              <LucideIcon name="ShoppingBag" className="h-5 w-5 fill-rose-50/10" />
            </div>
            <div>
              <span className="text-base font-extrabold tracking-tight text-rose-950 dark:text-rose-100 uppercase">
                Bozorcha
              </span>
              <span className="block text-[9px] font-mono font-bold tracking-widest text-rose-605 dark:text-rose-400 leading-none">
                MILLIY DO'KON
              </span>
            </div>
          </div>

          {/* PATH INDICATOR / NAVIGATION LINKS */}
          {isAdminMode && (
            <div className="flex items-center gap-4">
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-rose-50 px-2.5 py-1 text-xxs font-bold text-rose-650 dark:bg-rose-955/20 dark:text-rose-405">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse" />
                ADMIN PANEL
              </span>
              <button
                onClick={() => navigateTo('/')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-rose-605 cursor-pointer transition-colors"
                id="back-to-store-link"
              >
                <LucideIcon name="ArrowLeft" className="h-4 w-4" />
                <span>{t('admin.backToStore')}</span>
              </button>
            </div>
          )}

          {/* DESKTOP TABS BAR (CLIENT ONLY DISPLAYED HERE) */}
          {!isAdminMode && (
            <nav className="hidden md:flex items-center gap-1">
              {CLIENT_TABS.map((tab) => {
                const isActive = currentTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setCurrentTab(tab.id)}
                    className={`relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'text-rose-600 dark:text-rose-450'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900'
                    }`}
                  >
                    <LucideIcon name={tab.icon} className="h-4.5 w-4.5" />
                    <span>{tab.name}</span>
                    
                    {/* Badge */}
                    {tab.badge !== undefined && tab.badge > 0 && (
                      <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-600 text-[9px] font-extrabold text-white px-1.5 shadow-sm">
                        {tab.badge}
                      </span>
                    )}

                    {/* Active highlight */}
                    {isActive && (
                      <motion.div
                        layoutId="active-nav-underline"
                        className="absolute bottom-[-17px] left-0 right-0 h-0.5 bg-rose-600 rounded-full"
                        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          )}

          {/* DESKTOP ADMIN TABS BAR (ADMIN ONLY DISPLAYED HERE) */}
          {isAdminMode && (
            <nav className="hidden md:flex items-center gap-1.5">
              {ADMIN_TABS.map((tab) => {
                const isActive = activeAdminTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveAdminTab(tab.id)}
                    className={`relative flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900'
                    }`}
                  >
                    <LucideIcon name={tab.icon} className="h-4.5 w-4.5" />
                    <span>{tab.name}</span>

                    {isActive && (
                      <motion.div
                        layoutId="active-admin-nav-underline"
                        className="absolute bottom-[-17px] left-0 right-0 h-0.5 bg-rose-600 rounded-full"
                        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          )}
        </div>
      </header>

      {/* 2. MOBILE FLOATING CLIENT BAR - FOOTER DOCK (Bottom navigation responsive) */}
      {!isAdminMode && (
        <nav className="fixed bottom-4 left-4 right-4 z-45 flex h-16 items-center justify-around rounded-2xl border border-slate-100 bg-white/95 px-4 shadow-xl backdrop-blur-md dark:border-slate-800/20 dark:bg-slate-950/95 md:hidden">
          {CLIENT_TABS.map((tab) => {
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className={`relative flex flex-col items-center justify-center gap-1 px-3 py-1 text-slate-550 transition-colors ${
                  isActive ? 'text-rose-600 dark:text-rose-400' : 'text-slate-400'
                }`}
              >
                <div className="relative">
                  <LucideIcon name={tab.icon} className="h-5 w-5" />
                  
                  {/* Floating count badge */}
                  {tab.badge !== undefined && tab.badge > 0 && (
                    <span className="absolute -top-1.5 -right-2 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-rose-600 text-[8px] font-bold text-white px-1 leading-none shadow-xs">
                      {tab.badge}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-bold tracking-tight">
                  {tab.name}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="active-dot-indicator"
                    className="absolute -bottom-1 h-1 w-1 rounded-full bg-rose-600"
                  />
                )}
              </button>
            );
          })}
        </nav>
      )}

      {/* 3. MOBILE SUBHEADER TAB DOCK - ADMIN MODE */}
      {isAdminMode && (
        <div className="sticky top-[67px] z-39 border-b border-slate-100 bg-white p-3 dark:border-slate-800/10 dark:bg-slate-950 md:hidden">
          <div className="grid grid-cols-2 gap-2.5">
            {ADMIN_TABS.map((tab) => {
              const isActive = activeAdminTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveAdminTab(tab.id)}
                  className={`flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-450'
                      : 'bg-slate-50 text-slate-500 dark:bg-slate-900'
                  }`}
                >
                  <LucideIcon name={tab.icon} className="h-4 w-4" />
                  <span>{tab.name.split(" ")[0]}</span> {/* trim text for compact fit on tiny viewports */}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
export default Navbar;
