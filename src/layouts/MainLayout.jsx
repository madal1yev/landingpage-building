import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollProgress from '../components/ScrollProgress';
import BackToTop from '../components/BackToTop';
import CookieBanner from '../components/CookieBanner';
import PWAInstallPrompt from '../components/PWAInstallPrompt';
import { pageTransition } from '../animations';

export default function MainLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-base-100 text-base-content">
      <ScrollProgress />
      <Navbar />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            variants={pageTransition}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <BackToTop />
      <CookieBanner />
      <PWAInstallPrompt />
    </div>
  );
}
