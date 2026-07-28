import { useLanguage } from '../context/LanguageContext';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import RealEstateSection from '../sections/RealEstate';
import CTA from '../sections/CTA';

export default function RealEstatePage() {
  const { t } = useLanguage();

  return (
    <div className="pt-24">
      <section className="section-padding bg-gradient-to-br from-blue-50/30 to-sky-50/30 dark:from-blue-900/5 dark:to-sky-900/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SEO title={t('realEstate.title')} description={t('realEstate.subtitle')} />
          <SectionTitle title={t('realEstate.title')} subtitle={t('realEstate.subtitle')} />
        </div>
      </section>
      <RealEstateSection />
      <CTA />
    </div>
  );
}
