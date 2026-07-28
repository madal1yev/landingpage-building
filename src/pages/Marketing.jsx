import { useLanguage } from '../context/LanguageContext';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import MarketingPortfolio from '../sections/MarketingPortfolio';
import CTA from '../sections/CTA';

export default function Marketing() {
  const { t } = useLanguage();

  return (
    <div className="pt-24">
      <section className="section-padding bg-gradient-to-br from-sky-50/30 to-emerald-50/30 dark:from-sky-900/5 dark:to-emerald-900/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SEO title={t('marketing.title')} description={t('marketing.subtitle')} />
          <SectionTitle title={t('marketing.title')} subtitle={t('marketing.subtitle')} />
        </div>
      </section>
      <MarketingPortfolio />
      <CTA />
    </div>
  );
}
