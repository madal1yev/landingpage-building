import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import ServicesSection from '../sections/Services';
import WhyChooseUs from '../sections/WhyChooseUs';
import Process from '../sections/Process';
import CTA from '../sections/CTA';

export default function Services() {
  const { t } = useLanguage();

  return (
    <div className="pt-24">
      <section className="section-padding bg-base-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SEO title={t('services.title')} description={t('services.subtitle')} />
          <SectionTitle
            title={t('services.title')}
            subtitle={t('services.subtitle')}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <p className="text-base-content/60 leading-relaxed text-lg">
              {t('services.construction.desc')}
            </p>
          </motion.div>
        </div>
      </section>
      
      <ServicesSection />
      <WhyChooseUs />
      <Process />
      <CTA />
    </div>
  );
}
