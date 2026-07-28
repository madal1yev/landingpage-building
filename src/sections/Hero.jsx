import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play, ChevronDown, Building2, Home, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Premium gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-base-100 via-blue-50/20 to-sky-50/20 dark:from-base-100 dark:via-blue-950/10 dark:to-sky-950/10" />
      <div className="absolute inset-0 grid-bg" />
      
      {/* Orbs */}
      <div className="orb-blue w-[600px] h-[600px] -top-48 -left-48 animate-pulse" />
      <div className="orb-sky w-[400px] h-[400px] bottom-0 right-0" style={{ animationDelay: '1s' }} />
      <div className="orb-purple w-[300px] h-[300px] top-1/2 right-1/3" style={{ animationDelay: '2s' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-blue-600 dark:text-blue-400 font-semibold">
                  Premium Quality Services
                </span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight"
            >
              {t('hero.title')}{' '}
              <span className="gradient-text">{t('hero.titleAccent')}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-base-content/50 leading-relaxed max-w-xl"
            >
              {t('hero.subtitle')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/contact"
                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 text-white font-semibold rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/25 hover:scale-105 active:scale-95"
              >
                <span className="relative z-10">{t('hero.cta1')}</span>
                <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-sky-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 glass text-base-content font-semibold rounded-2xl hover:bg-base-200/30 transition-all duration-300 group"
              >
                <Play className="w-5 h-5 group-hover:text-blue-500 transition-colors" />
                {t('hero.cta2')}
              </Link>
            </motion.div>

            {/* Services quick links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-6 pt-4"
            >
              {[
                { icon: Building2, label: 'services.construction.title', href: '/construction', color: 'text-blue-500' },
                { icon: Home, label: 'services.realEstate.title', href: '/real-estate', color: 'text-sky-500' },
                { icon: TrendingUp, label: 'services.marketing.title', href: '/marketing', color: 'text-purple-500' },
              ].map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="flex items-center gap-2 text-sm text-base-content/40 hover:text-blue-500 transition-colors group"
                >
                  <item.icon className={`w-4 h-4 ${item.color}`} />
                  <span className="hidden sm:inline">{t(item.label)}</span>
                </Link>
              ))}
            </motion.div>
          </div>

          {/* Right - Premium Floating Cards */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative w-full aspect-square">
              {/* Main glass panel */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-[32px] frosted"
              />

              {/* Floating glass stat cards */}
              <motion.div
                animate={{ y: [0, -12, 0], rotate: [-1, 1, -1] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 -right-6 w-52 p-5 rounded-2xl glass shadow-soft-lg border border-white/10 backdrop-blur-2xl"
              >
                <p className="text-3xl font-bold gradient-text">500+</p>
                <p className="text-xs text-base-content/50 mt-1 font-medium">{t('hero.projects')}</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 15, 0], rotate: [1, -1, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute top-1/3 -left-10 w-48 p-5 rounded-2xl glass shadow-soft-lg border border-white/10 backdrop-blur-2xl"
              >
                <p className="text-3xl font-bold gradient-text">250+</p>
                <p className="text-xs text-base-content/50 mt-1 font-medium">{t('hero.properties')}</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, -18, 0], rotate: [2, -2, 2] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute bottom-12 -right-8 w-48 p-5 rounded-2xl glass shadow-soft-lg border border-white/10 backdrop-blur-2xl"
              >
                <p className="text-3xl font-bold gradient-text">1000+</p>
                <p className="text-xs text-base-content/50 mt-1 font-medium">{t('hero.clients')}</p>
              </motion.div>

              {/* Center premium badge */}
              <div className="absolute inset-12 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-36 h-36 rounded-[32px] gradient-primary flex items-center justify-center shadow-2xl shadow-blue-500/20"
                >
                  <div className="text-center">
                    <Building2 className="w-12 h-12 text-white mx-auto mb-1" />
                    <span className="text-white/80 text-xs font-semibold tracking-wider">PREMIUM</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] text-base-content/30 font-semibold uppercase tracking-[0.2em]">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-4 h-4 text-base-content/30" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
