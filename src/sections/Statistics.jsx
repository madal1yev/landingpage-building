import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import CountUp from '../components/CountUp';
import { useInView } from '../hooks/useInView';

const stats = [
  { value: 500, suffix: '+', key: 'completed' },
  { value: 1200, suffix: '+', key: 'happyClients' },
  { value: 50, suffix: '+', key: 'awards' },
  { value: 25, suffix: '+', key: 'experience' },
];

export default function Statistics() {
  const { t } = useLanguage();
  const [ref, inView] = useInView({ threshold: 0.3 });

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Premium gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-700 via-blue-600 to-sky-500" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />

      {/* Orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8" ref={ref}>
          {stats.map((stat, i) => (
            <motion.div
              key={stat.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6 rounded-[24px] bg-white/5 backdrop-blur-sm border border-white/10"
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 tracking-tight">
                {inView && (
                  <CountUp
                    end={stat.value}
                    duration={2.5}
                    separator=","
                    suffix={stat.suffix}
                    delay={0.3 + i * 0.1}
                  />
                )}
              </div>
              <p className="text-white/60 text-sm md:text-base font-medium">
                {t(`stats.${stat.key}`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
