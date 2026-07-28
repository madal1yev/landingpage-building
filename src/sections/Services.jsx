import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, Home, TrendingUp, ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionTitle from '../components/SectionTitle';
import { staggerContainer, staggerItem } from '../animations';

const serviceConfig = [
  {
    key: 'construction',
    icon: Building2,
    href: '/construction',
    gradient: 'from-blue-600 to-blue-500',
    bgGradient: 'from-blue-500/5 to-blue-600/3',
    iconBg: 'bg-blue-100 dark:bg-blue-500/15',
    borderColor: 'border-blue-200/40 dark:border-blue-500/15',
    textColor: 'text-blue-600 dark:text-blue-400',
    accent: 'blue',
  },
  {
    key: 'realEstate',
    icon: Home,
    href: '/real-estate',
    gradient: 'from-sky-500 to-sky-400',
    bgGradient: 'from-sky-400/5 to-sky-500/3',
    iconBg: 'bg-sky-100 dark:bg-sky-500/15',
    borderColor: 'border-sky-200/40 dark:border-sky-400/15',
    textColor: 'text-sky-600 dark:text-sky-400',
    accent: 'sky',
  },
  {
    key: 'marketing',
    icon: TrendingUp,
    href: '/marketing',
    gradient: 'from-purple-600 to-purple-500',
    bgGradient: 'from-purple-500/5 to-purple-600/3',
    iconBg: 'bg-purple-100 dark:bg-purple-500/15',
    borderColor: 'border-purple-200/40 dark:border-purple-400/15',
    textColor: 'text-purple-600 dark:text-purple-400',
    accent: 'purple',
  },
];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="section-padding bg-base-100 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title={t('services.title')}
          subtitle={t('services.subtitle')}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {serviceConfig.map((service) => {
            const Icon = service.icon;
            const items = t(`services.${service.key}.items`);
            const itemsArray = Array.isArray(items) ? items : [];

            return (
              <motion.div
                key={service.key}
                variants={staggerItem}
                className="group relative"
              >
                <div className={`relative h-full p-8 rounded-[28px] bg-gradient-to-b ${service.bgGradient} ${service.borderColor} border transition-all duration-500 hover-lift overflow-hidden`}>
                  {/* Glass overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl ${service.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 relative z-10`}>
                    <Icon className={`w-8 h-8 ${service.textColor}`} />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-3 relative z-10">
                    {t(`services.${service.key}.title`)}
                  </h3>
                  <p className="text-base-content/50 text-sm leading-relaxed mb-6 relative z-10">
                    {t(`services.${service.key}.desc`)}
                  </p>

                  {/* Features list */}
                  <ul className="space-y-3 mb-8 relative z-10">
                    {itemsArray.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-sm">
                        <div className={`w-5 h-5 rounded-lg ${service.iconBg} flex items-center justify-center flex-shrink-0`}>
                          <Check className={`w-3 h-3 ${service.textColor}`} />
                        </div>
                        <span className="text-base-content/60">{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    to={service.href}
                    className={`inline-flex items-center gap-2 text-sm font-semibold ${service.textColor} group/link relative z-10`}
                  >
                    <span>{t('realEstate.viewDetails')}</span>
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>

                  {/* Bottom gradient line */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
