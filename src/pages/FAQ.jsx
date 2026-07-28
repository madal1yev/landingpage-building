import { useLanguage } from '../context/LanguageContext';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import FAQSection from '../sections/FAQ';
import CTA from '../sections/CTA';

export default function FAQ() {
  const { t } = useLanguage();

  return (
    <div className="pt-24">
      <section className="section-padding bg-base-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SEO title={t('faq.title')} description={t('faq.subtitle')} />
          <SectionTitle title={t('faq.title')} subtitle={t('faq.subtitle')} />
        </div>
      </section>
      <FAQSection />
      <CTA />
    </div>
  );
}
