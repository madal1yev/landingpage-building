import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, X } from 'lucide-react';

export default function Toast({ show, message, type = 'success', onClose, duration = 4000 }) {
  useEffect(() => {
    if (show && duration > 0) {
      const timer = setTimeout(() => onClose(), duration);
      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          className="fixed top-24 right-4 md:right-8 z-[9999] max-w-sm w-[calc(100%-2rem)]"
        >
          <div className="bg-base-100/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-base-200/80 p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-5 h-5 text-blue-500" />
            </div>
            <p className="text-sm font-medium flex-1">{message}</p>
            <button
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-base-200/50 transition-colors flex-shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
