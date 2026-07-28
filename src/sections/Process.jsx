import { motion } from 'framer-motion';
import { MessageSquare, ClipboardList, Code2, Rocket } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionTitle from '../components/SectionTitle';

const steps = [
  { icon: MessageSquare, key: 'step1', color: 'bg-blue-500', gradient: 'from-blue-500 to-blue-400' },
  { icon: ClipboardList, key: 'step2', color: 'bg-sky-500', gradient: 'from-sky-500 to-sky-400' },
  { icon: Code2, key: 'step3', color: 'bg-purple-500', gradient: 'from-purple-500 to-purple-400' },
  { icon: Rocket, key: 'step4', color: 'bg-emerald-500', gradient: 'from-emerald-500 to-emerald-400' },
];

export default function Process() {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-base-100 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title={t('process.title')}
          subtitle={t('process.subtitle')}
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute top-0 bottom-0 left-8 lg:left-1/2 lg:-translate-x-px w-0.5 bg-gradient-to-b from-blue-500 via-sky-500 to-emerald-500 hidden sm:block" />

          <div className="space-y-12">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={step.key}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`relative flex items-start gap-6 ${
                    isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Number */}
                  <div className={`flex-shrink-0 w-16 h-16 rounded-2xl ${step.color} flex items-center justify-center text-white font-bold text-xl shadow-lg relative z-10`}>
                    {i + 1}
                  </div>

                  {/* Content */}
                  <div className={`flex-1 pt-3 ${isLeft ? 'lg:text-right' : 'lg:text-left'}`}>
                    <div className="p-6 rounded-[20px] bg-base-100 border border-base-200/50 hover-lift">
                      <div className="flex items-center gap-3 mb-3">
                        <Icon className={`w-5 h-5 ${step.color.replace('bg-', 'text-')}`} />
                        <h3 className="text-xl font-bold">{t(`process.${step.key}`)}</h3>
                      </div>
                      <p className="text-base-content/50 text-sm leading-relaxed">
                        {t(`process.${step.key}Desc`)}
                      </p>
                    </div>
                  </div>

                  {/* Spacer */}
                  <div className="hidden lg:block flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
