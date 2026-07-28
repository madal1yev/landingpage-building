import { motion } from 'framer-motion';

export default function SectionTitle({ title, subtitle, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="text-center mb-16"
    >
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-sm border border-blue-200/20 dark:border-blue-400/10 mb-6">
        <div className="w-2 h-2 rounded-full bg-blue-500" />
        <span className={`text-xs font-semibold uppercase tracking-widest ${light ? 'text-blue-300' : 'text-blue-600 dark:text-blue-400'}`}>
          Premium Corp
        </span>
      </div>
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight ${light ? 'text-white' : ''}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg max-w-2xl mx-auto ${light ? 'text-white/60' : 'text-base-content/50'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
