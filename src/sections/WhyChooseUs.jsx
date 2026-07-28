import { motion } from 'framer-motion';
import { Zap, Users, HeadphonesIcon, Award, Coins, Shield } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionTitle from '../components/SectionTitle';

const benefits = [
  { icon: Zap, key: 'fast', color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-500/15' },
  { icon: Users, key: 'experienced', color: 'text-sky-500', bg: 'bg-sky-100 dark:bg-sky-500/15' },
  { icon: HeadphonesIcon, key: 'support', color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-500/15' },
  { icon: Award, key: 'quality', color: 'text-emerald-500', bg: 'bg-emerald-100 dark:bg-emerald-500/15' },
  { icon: Coins, key: 'affordable', color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-500/15' },
  { icon: Shield, key: 'trusted', color: 'text-sky-500', bg: 'bg-sky-100 dark:bg-sky-500/15' },
];

export default function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-base-200/20 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title={t('whyUs.title')}
          subtitle={t('whyUs.subtitle')}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group p-7 rounded-[24px] bg-base-100 border border-base-200/50 hover:border-blue-200/30 dark:hover:border-blue-500/20 transition-all duration-300 hover-lift"
              >
                <div className={`w-14 h-14 rounded-2xl ${benefit.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-7 h-7 ${benefit.color}`} />
                </div>
                <h3 className="text-lg font-bold mb-2">{t(`whyUs.${benefit.key}`)}</h3>
                <p className="text-sm text-base-content/50 leading-relaxed">
                  {t(`whyUs.${benefit.key}Desc`)}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
