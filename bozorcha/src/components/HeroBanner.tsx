import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LucideIcon } from './LucideIcon';
import { useApp } from '../context/AppContext';

interface SlideConfig {
  id: number;
  badgeKey: string;
  titleKey: string;
  subtitleKey: string;
  taglineKey: string;
  image: string;
  accentColor: string;
}

const SLIDE_CONFIGS: SlideConfig[] = [
  {
    id: 1,
    badgeKey: "hero.badge1",
    titleKey: "hero.title1",
    subtitleKey: "hero.subtitle1",
    taglineKey: "hero.tagline1",
    image: "https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=800&auto=format&fit=crop", // Elegant image of a stylish young man/boy
    accentColor: "from-rose-700 via-rose-600 to-amber-600"
  },
  {
    id: 2,
    badgeKey: "hero.badge2",
    titleKey: "hero.title2",
    subtitleKey: "hero.subtitle2",
    taglineKey: "hero.tagline2",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop",
    accentColor: "from-slate-900 via-rose-955 to-rose-900"
  },
  {
    id: 3,
    badgeKey: "hero.badge3",
    titleKey: "hero.title3",
    subtitleKey: "hero.subtitle3",
    taglineKey: "hero.tagline3",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop",
    accentColor: "from-rose-800 via-pink-700 to-indigo-700"
  }
];

export function HeroBanner({ onExploreClick }: { onExploreClick: () => void }) {
  const { t } = useApp();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % SLIDE_CONFIGS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slideConfig = SLIDE_CONFIGS[activeSlide];

  return (
    <div className="relative overflow-hidden rounded-3xl bg-slate-950 border border-rose-950/20 shadow-2xl dark:border-rose-900/30">
      <AnimatePresence mode="wait">
        <motion.div
          key={slideConfig.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="relative flex flex-col justify-between overflow-hidden md:flex-row min-h-[380px] md:min-h-[420px]"
        >
          {/* Background Gradient Mesh */}
          <div className="absolute inset-0 z-0 bg-radial-gradient from-transparent to-black/60 opacity-80" />
          <div className={`absolute inset-0 z-0 bg-gradient-to-tr ${slideConfig.accentColor} opacity-90`} />

          {/* Decorative shapes to enhance "wow" factor */}
          <div className="absolute -top-12 -left-12 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-[-50px] right-[20%] h-80 w-80 rounded-full bg-rose-500/10 blur-3xl" />

          {/* Product text details */}
          <div className="relative z-10 flex flex-1 flex-col justify-center px-6 py-10 text-white sm:px-12 md:max-w-xl">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider backdrop-blur-md"
            >
              <LucideIcon name="Bell" className="h-3.5 w-3.5 text-amber-300 fill-amber-300" />
              <span>{t(slideConfig.badgeKey)}</span>
            </motion.div>

            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-2xl font-extrabold tracking-tight sm:text-3.5xl lg:text-4.5xl leading-tight text-white mb-3"
            >
              {t(slideConfig.titleKey)}
            </motion.h2>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-xs sm:text-sm font-medium text-slate-100 mb-6 leading-relaxed"
            >
              {t(slideConfig.subtitleKey)}
            </motion.p>

            <div className="flex flex-wrap items-center gap-4">
              <motion.button
                id={`hero-explore-btn-${slideConfig.id}`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onExploreClick}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5.5 py-3 text-sm font-bold text-slate-900 shadow-lg hover:bg-slate-100 transition-all cursor-pointer"
              >
                <span>{t('hero.btn')}</span>
                <LucideIcon name="ArrowRight" className="h-4.5 w-4.5 text-rose-600" />
              </motion.button>
              
              <div className="hidden sm:block text-xxs tracking-wide font-mono text-white/75 italic">
                {t(slideConfig.taglineKey)}
              </div>
            </div>
          </div>

          {/* Slide image */}
          <div className="relative z-10 hidden flex-1 items-stretch md:flex">
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent to-transparent md:bg-gradient-to-r md:from-black/15 md:to-transparent z-10" />
            <motion.img
              initial={{ scale: 1.05, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              src={slideConfig.image}
              alt="Promotion Showcase"
              className="h-full w-full object-cover md:max-w-md lg:max-w-lg xl:max-w-xl flex-none"
            />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slide Index Indicators / Dots */}
      <div className="absolute bottom-4 left-6 z-20 flex gap-2 sm:left-12">
        {SLIDE_CONFIGS.map((s, idx) => (
          <button
            key={s.id}
            onClick={() => setActiveSlide(idx)}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === activeSlide ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Slayd ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
export default HeroBanner;
