import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionTitle from '../components/SectionTitle';

const plans = [
  {
    name: 'Starter',
    monthlyPrice: '$299',
    yearlyPrice: '$2,999',
    description: 'Ideal for small businesses starting their journey',
    features: ['1 Project', 'Basic Support', 'Standard Timeline', 'Email Consultation', 'Monthly Report'],
    accent: 'from-blue-500 to-blue-400',
    border: 'border-blue-200/20 dark:border-blue-500/10',
    badge: null,
  },
  {
    name: 'Professional',
    monthlyPrice: '$799',
    yearlyPrice: '$7,999',
    description: 'Best for growing companies with multiple projects',
    features: ['5 Projects', 'Priority Support', 'Fast Timeline', 'Weekly Consultation', 'Detailed Analytics', 'Dedicated Manager'],
    accent: 'from-blue-600 to-sky-500',
    border: 'border-blue-300/30 dark:border-blue-400/20',
    badge: 'Popular',
    featured: true,
  },
  {
    name: 'Enterprise',
    monthlyPrice: '$1,999',
    yearlyPrice: '$19,999',
    description: 'For large organizations requiring full-scale solutions',
    features: ['Unlimited Projects', '24/7 Support', 'Express Timeline', 'Daily Consultation', 'Real-time Dashboard', 'Dedicated Team', 'Custom Integration'],
    accent: 'from-purple-500 to-purple-400',
    border: 'border-purple-200/20 dark:border-purple-400/10',
    badge: null,
  },
];

export default function Pricing() {
  const { t, lang } = useLanguage();
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="section-padding bg-base-200/20 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title={lang === 'uz' ? 'Narxlar' : lang === 'ru' ? 'Цены' : 'Pricing Plans'}
          subtitle={lang === 'uz' ? 'Sizga eng mos rejani tanlang' : lang === 'ru' ? 'Выберите подходящий план' : 'Choose the perfect plan for your needs'}
        />

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className={`text-sm font-medium ${!isYearly ? 'text-base-content' : 'text-base-content/40'}`}>
            {lang === 'uz' ? 'Oylik' : lang === 'ru' ? 'Ежемесячно' : 'Monthly'}
          </span>
          <button
            onClick={() => setIsYearly(!isYearly)}
            className={`relative w-14 h-7 rounded-full transition-colors duration-300 cursor-pointer ${isYearly ? 'bg-blue-500' : 'bg-base-300'}`}
          >
            <motion.div
              className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow"
              animate={{ x: isYearly ? 28 : 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          </button>
          <span className={`text-sm font-medium ${isYearly ? 'text-base-content' : 'text-base-content/40'}`}>
            {lang === 'uz' ? 'Yillik' : lang === 'ru' ? 'Ежегодно' : 'Yearly'}
            <span className="ml-1.5 px-2 py-0.5 text-[10px] font-bold bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full">
              -20%
            </span>
          </span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-[28px] p-8 border transition-all duration-500 hover-lift ${
                plan.featured
                  ? 'bg-gradient-to-b from-blue-600/5 to-sky-500/5 border-blue-300/30 dark:border-blue-400/20 shadow-soft-lg'
                  : 'bg-base-100 border-base-200/30'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-blue-600 to-sky-500 text-white text-xs font-bold rounded-full">
                  {plan.badge}
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-lg font-bold mb-1">{plan.name}</h3>
                <p className="text-sm text-base-content/50 mb-4">{plan.description}</p>
                <div className="text-4xl font-bold tracking-tight">
                  <span className="gradient-text">{isYearly ? plan.yearlyPrice : plan.monthlyPrice}</span>
                  <span className="text-sm font-normal text-base-content/30 ml-1">/{isYearly ? 'yr' : 'mo'}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <div className="w-5 h-5 rounded-lg bg-blue-100 dark:bg-blue-500/15 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-blue-500" />
                    </div>
                    <span className="text-base-content/60">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to="/contact"
                  className={`group w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                    plan.featured
                      ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white hover:shadow-lg hover:shadow-blue-500/25'
                      : 'glass border border-base-200/30 text-base-content hover:bg-base-200/30'
                  }`}
                >
                  {lang === 'uz' ? 'Boshlash' : lang === 'ru' ? 'Начать' : 'Get Started'}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
