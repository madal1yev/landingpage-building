import { useLanguage } from '../context/LanguageContext';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import ConstructionPortfolio from '../sections/ConstructionPortfolio';
import RealEstate from '../sections/RealEstate';
import MarketingPortfolio from '../sections/MarketingPortfolio';
import CTA from '../sections/CTA';

export default function Projects() {
  const { t } = useLanguage();

  return (
    <div className="pt-24">
      <section className="section-padding bg-base-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SEO title={t('projects.title')} description={t('projects.subtitle')} />
          <SectionTitle title={t('projects.title')} subtitle={t('projects.subtitle')} />
        </div>
      </section>
      <ConstructionPortfolio />
      <RealEstate />
      <MarketingPortfolio />
      <CTA />
    </div>
  );
}
