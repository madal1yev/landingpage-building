import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Star } from 'lucide-react';

const partners = [
  'TechCorp', 'BuildPro', 'EstateHub', 'MarketFlow',
  'DataSync', 'CloudNet', 'PrimeDev', 'NexGen',
];

export default function Trust() {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-base-100/50 border-y border-base-200/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-base-content/30">
            {t('trust.title')}
          </p>
        </motion.div>

        {/* Partner logos */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-6 md:gap-8 items-center"
        >
          {partners.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-center"
            >
              <div className="h-8 grayscale hover:grayscale-0 transition-all duration-500 opacity-30 hover:opacity-80">
                <span className="text-base sm:text-lg font-bold text-base-content/30 hover:text-blue-500/60 transition-colors tracking-tight">
                  {name}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Rating */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 flex items-center justify-center gap-6 text-sm text-base-content/40"
        >
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
            ))}
          </div>
          <span className="font-medium">4.9/5 - {t('trust.rating')}</span>
          <span className="w-1 h-1 rounded-full bg-base-content/20" />
          <span>15+ {t('stats.experience')}</span>
          <span className="w-1 h-1 rounded-full bg-base-content/20" />
          <span>50+ {t('trust.awards')}</span>
        </motion.div>
      </div>
    </section>
  );
}
