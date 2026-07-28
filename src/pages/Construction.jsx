import { useLanguage } from '../context/LanguageContext';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import ConstructionPortfolio from '../sections/ConstructionPortfolio';
import CTA from '../sections/CTA';

export default function Construction() {
  const { t } = useLanguage();

  return (
    <div className="pt-24">
      <section className="section-padding bg-gradient-to-br from-emerald-50/30 to-blue-50/30 dark:from-emerald-900/5 dark:to-blue-900/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SEO title={t('construction.title')} description={t('construction.subtitle')} />
          <SectionTitle title={t('construction.title')} subtitle={t('construction.subtitle')} />
        </div>
      </section>
      <ConstructionPortfolio />
      <CTA />
    </div>
  );
}
