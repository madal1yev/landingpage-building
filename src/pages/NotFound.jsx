import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SEO from '../components/SEO';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100 relative overflow-hidden">
      <div className="orb-blue w-[500px] h-[500px] -top-48 -left-48" />
      <div className="orb-sky w-[400px] h-[400px] -bottom-32 -right-32" />
      
      <div className="text-center px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-4 h-4 rounded-full bg-blue-500" />
            <div className="w-4 h-4 rounded-full bg-sky-500" />
            <div className="w-4 h-4 rounded-full bg-purple-500" />
          </div>
          <h1 className="text-9xl md:text-[10rem] font-bold gradient-text mb-4 tracking-tight">404</h1>
        </motion.div>

        <SEO title="404" description={t('404.desc')} />
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl md:text-3xl font-bold mb-4"
        >
          {t('404.title')}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-base-content/50 mb-8 max-w-md mx-auto"
        >
          {t('404.desc')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-sky-500 text-white font-semibold rounded-2xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <Home className="w-5 h-5" />
            {t('404.btn')}
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-base-content/10 text-base-content font-semibold rounded-2xl hover:bg-base-200/50 transition-all duration-300 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
            {t('nav.home')}
          </button>
        </motion.div>
      </div>
    </div>
  );
}
