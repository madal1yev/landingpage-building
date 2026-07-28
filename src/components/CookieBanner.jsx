import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const preference = localStorage.getItem('cookies-accepted');
    if (preference === null) {
      const timer = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('cookies-accepted', 'true');
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem('cookies-accepted', 'false');
    setVisible(false);
  };

  const { t } = useLanguage();

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          className="fixed bottom-32 left-4 right-4 md:left-auto md:right-8 md:bottom-8 md:w-96 z-50"
        >
          <div className="bg-base-100/90 backdrop-blur-2xl rounded-2xl shadow-2xl border border-base-200/50 p-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                <Cookie className="w-5 h-5 text-blue-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium mb-1">{t('cookie.title')}</p>
                <p className="text-xs text-base-content/50">
                  {t('cookie.desc')}
                </p>
              </div>
              <button
                onClick={() => setVisible(false)}
                className="p-1 rounded-lg hover:bg-base-200/50 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                onClick={accept}
                className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-sky-500 text-white text-sm font-medium rounded-xl hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                {t('cookie.accept')}
              </button>
              <button
                onClick={decline}
                className="px-4 py-2.5 text-sm font-medium rounded-xl bg-base-200/50 hover:bg-base-300/50 transition-all duration-300 cursor-pointer"
              >
                {t('cookie.decline')}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
