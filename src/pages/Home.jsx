import { useEffect } from 'react';
import SEO from '../components/SEO';
import Hero from '../sections/Hero';
import Trust from '../sections/Trust';
import Services from '../sections/Services';
import WhyChooseUs from '../sections/WhyChooseUs';
import ConstructionPortfolio from '../sections/ConstructionPortfolio';
import RealEstate from '../sections/RealEstate';
import MarketingPortfolio from '../sections/MarketingPortfolio';
import Statistics from '../sections/Statistics';
import Features from '../sections/Features';
import Pricing from '../sections/Pricing';
import Process from '../sections/Process';
import Testimonials from '../sections/Testimonials';
import FAQ from '../sections/FAQ';
import CTA from '../sections/CTA';
import Contact from '../sections/Contact';

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO />
      <Hero />
      <Trust />
      <Services />
      <WhyChooseUs />
      <Features />
      <ConstructionPortfolio />
      <RealEstate />
      <MarketingPortfolio />
      <Statistics />
      <Process />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTA />
      <Contact />
    </>
  );
}
