import { useLanguage } from '../context/LanguageContext';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import ContactSection from '../sections/Contact';
import CTA from '../sections/CTA';

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <div className="pt-24">
      <section className="section-padding bg-base-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SEO title={t('contact.title')} description={t('contact.subtitle')} />
          <SectionTitle title={t('contact.title')} subtitle={t('contact.subtitle')} />
        </div>
      </section>
      <ContactSection />
      <CTA />
    </div>
  );
}
