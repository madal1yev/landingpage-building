import { useLanguage } from '../context/LanguageContext';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import TestimonialsSection from '../sections/Testimonials';
import Statistics from '../sections/Statistics';
import CTA from '../sections/CTA';

export default function Testimonials() {
  const { t } = useLanguage();

  return (
    <div className="pt-24">
      <section className="section-padding bg-base-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SEO title={t('testimonials.title')} description={t('testimonials.subtitle')} />
          <SectionTitle title={t('testimonials.title')} subtitle={t('testimonials.subtitle')} />
        </div>
      </section>
      <TestimonialsSection />
      <Statistics />
      <CTA />
    </div>
  );
}
