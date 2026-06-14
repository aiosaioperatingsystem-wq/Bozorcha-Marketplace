import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { ClientHome } from './components/ClientHome';
import { ClientCatalog } from './components/ClientCatalog';
import { ClientFavorites } from './components/ClientFavorites';
import { ClientCart } from './components/ClientCart';
import { ClientSettings } from './components/ClientSettings';
import { AdminProducts } from './components/AdminProducts';
import { AdminOrders } from './components/AdminOrders';
import { LucideIcon } from './components/LucideIcon';
import { ProductDetailModal } from './components/ProductDetailModal';

function MainAppContent() {
  const { currentTab, activeAdminTab, isAdminMode, t } = useApp();

  // Route resolver for client screens
  const renderClientScreen = () => {
    switch (currentTab) {
      case 'asosiy':
        return <ClientHome key="asosiy" />;
      case 'katalog':
        return <ClientCatalog key="katalog" />;
      case 'sevimlilar':
        return <ClientFavorites key="sevimlilar" />;
      case 'savatcha':
        return <ClientCart key="savatcha" />;
      case 'sozlamalar':
        return <ClientSettings key="sozlamalar" />;
      default:
        return <ClientHome key="asosiy" />;
    }
  };

  // Route resolver for admin screens
  const renderAdminScreen = () => {
    switch (activeAdminTab) {
      case 'mahsulotlar':
        return <AdminProducts key="mahsulotlar" />;
      case 'buyurtmalar':
        return <AdminOrders key="buyurtmalar" />;
      default:
        return <AdminProducts key="mahsulotlar" />;
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-rose-100 via-rose-50 to-red-100/70 transition-colors duration-300 dark:from-[#1f090c] dark:via-[#130507] dark:to-[#260e13] overflow-hidden">
      
      {/* Decorative luxury abstract glowing brand blobs for a WOW factor */}
      <div className="pointer-events-none absolute -top-48 -left-48 z-0 h-[40rem] w-[40rem] rounded-full bg-rose-500/25 blur-3xl dark:bg-rose-900/30" />
      <div className="pointer-events-none absolute top-[25vh] -right-48 z-0 h-[45rem] w-[45rem] rounded-full bg-red-400/20 blur-3xl dark:bg-red-900/15" />
      <div className="pointer-events-none absolute -bottom-48 left-[20vw] z-0 h-[38rem] w-[38rem] rounded-full bg-rose-400/30 blur-3xl dark:bg-rose-950/20" />

      {/* Global Navigation Header System */}
      <Navbar />

      {/* Main Page Layout Container */}
      <main className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 pb-26 md:pb-16">
        
        {/* Dynamic page contents with AnimatePresence slide and fade transitions */}
        <AnimatePresence mode="wait">
          {!isAdminMode ? (
            <motion.div
              key={`client-${currentTab}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {renderClientScreen()}
            </motion.div>
          ) : (
            <motion.div
              key={`admin-${activeAdminTab}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div className="mb-6 rounded-2.5xl bg-rose-650/10 border border-rose-200/40 dark:border-rose-950/20 p-5 dark:bg-rose-955/5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white">
                    <LucideIcon name="Settings" className="h-5.5 w-5.5 animate-spin" />
                  </div>
                  <div>
                    <h2 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                      Bozorcha Ma'muriyat Tizimi
                    </h2>
                    <p className="text-xxs text-slate-500 mt-0.5 leading-relaxed dark:text-slate-400">
                      Mahsulotlar katalogini o'zgartiring va u Xaridorlar uchun bir lahzada yangilanadi. Sotuvlar va yangi buyurtmalarni ushbu interfeys orqali muvofiqlashtiring.
                    </p>
                  </div>
                </div>
              </div>
              
              {renderAdminScreen()}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Product Details Trigger Overlay Modal */}
      <ProductDetailModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
