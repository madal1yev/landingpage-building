import { motion, AnimatePresence } from 'framer-motion';

export default function Loader() {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="loader"
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-base-100"
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, y: '-100%' }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
      >
        <div className="text-center">
          <motion.div
            className="flex items-center gap-3 mb-8 justify-center"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div className="w-3 h-3 rounded-full bg-blue-500" />
            <div className="w-3 h-3 rounded-full bg-sky-500" />
            <div className="w-3 h-3 rounded-full bg-purple-500" />
          </motion.div>
          <motion.h2
            className="text-2xl md:text-3xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <span className="gradient-text">Premium Corp</span>
          </motion.h2>
          <motion.p
            className="text-sm text-base-content/40 font-medium tracking-wider uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Building Excellence
          </motion.p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
