import { Helmet } from 'react-helmet-async';

export default function SEO({ title, description }) {
  const siteName = 'Premium Corp';
  const defaultDesc = 'Premium construction, real estate, and marketing services in Uzbekistan. 15+ years of experience.';
  const fullTitle = title ? `${title} | ${siteName}` : `${siteName} | Construction, Real Estate & Marketing`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDesc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || defaultDesc} />
      <meta property="og:type" content="website" />
    </Helmet>
  );
}
