import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowRight, Building2, Home, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { staggerContainer, staggerItem } from '../animations';

export default function Footer() {
  const { t, lang } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubscribed(true);
      setEmail('');
      // Open Telegram channel in new tab
      window.open('https://t.me/stackforge_dev', '_blank', 'noopener noreferrer');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const serviceIcons = {
    construction: Building2,
    realEstate: Home,
    marketing: TrendingUp,
  };

  const services = ['construction', 'realEstate', 'marketing'];
  const quickLinks = ['home', 'services', 'projects', 'portfolio', 'about', 'testimonials', 'faq', 'contact'];

  return (
    <footer className="relative bg-base-200/30 border-t border-base-200/30 overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/3 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-sky-500/3 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8"
        >
          {/* Company Info */}
          <motion.div variants={staggerItem} className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-purple-500" />
              </div>
              <span className="text-lg font-bold">
                Premium <span className="gradient-text">Corp</span>
              </span>
            </Link>
            <p className="text-base-content/50 text-sm leading-relaxed">
              {t('footer.description')}
            </p>
            <div className="flex gap-3">
              <a href="tel:+998900633112" className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 hover:bg-blue-500/20 transition-all duration-300">
                <Phone className="w-4 h-4" />
              </a>
              <a href="mailto:madaliyevabdulaziz2@gmail.com" className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-500 hover:bg-sky-500/20 transition-all duration-300">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={staggerItem} className="space-y-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-base-content/60">
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <Link
                    to={link === 'home' ? '/' : `/${link}`}
                    className="text-sm text-base-content/50 hover:text-blue-500 transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {t(`nav.${link}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={staggerItem} className="space-y-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-base-content/60">
              {t('footer.services')}
            </h3>
            <ul className="space-y-3">
              {services.map((service) => {
                const Icon = serviceIcons[service];
                return (
                  <li key={service}>
                    <Link
                      to={`/${service === 'realEstate' ? 'real-estate' : service}`}
                      className="text-sm text-base-content/50 hover:text-blue-500 transition-colors duration-300 flex items-center gap-3 group"
                    >
                      <Icon className="w-4 h-4 text-blue-400/50 group-hover:text-blue-500 transition-colors" />
                      {t(`services.${service}.title`)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Contact & Newsletter */}
          <motion.div variants={staggerItem} className="space-y-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-base-content/60">
              {t('footer.contactInfo')}
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm text-base-content/50">
                <MapPin className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <a href="https://maps.google.com/?q=Toshkent+Yunusobod+tumani" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors">Toshkent, Yunusobod tumani</a>
              </div>
              <div className="flex items-center gap-3 text-sm text-base-content/50">
                <Phone className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <a href="tel:+998900633112" className="hover:text-blue-500 transition-colors">+998 (90) 063-31-12</a>
              </div>
              <div className="flex items-center gap-3 text-sm text-base-content/50">
                <Mail className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <a href="mailto:madaliyevabdulaziz2@gmail.com" className="hover:text-blue-500 transition-colors">madaliyevabdulaziz2@gmail.com</a>
              </div>
            </div>

            {/* Newsletter */}
            <div className="pt-4">
              <h4 className="text-sm font-medium mb-3">{t('footer.newsletter')}</h4>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('footer.placeholder')}
                  className="flex-1 px-4 py-2.5 text-sm bg-base-300/30 border border-base-300/50 rounded-xl focus:outline-none focus:border-blue-400/50 transition-colors"
                  required
                />
                <button type="submit" className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-sky-500 text-white text-sm font-medium rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex-shrink-0 cursor-pointer">
                  {subscribed ? '✓' : t('footer.subscribe')}
                </button>
              </form>
              {subscribed && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs text-blue-500 mt-2"
                >
                  {lang === 'uz' ? "Obuna bo'ldingiz!" : lang === 'ru' ? 'Вы подписались!' : 'Subscribed!'}
                </motion.p>
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-base-300/30 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-sm text-base-content/30">
            © {new Date().getFullYear()} Premium Corp. {t('footer.copyright')}
          </p>
          <div className="flex gap-6 text-sm text-base-content/30">
            <a href="#" className="hover:text-blue-500 transition-colors">
              {lang === 'uz' ? 'Maxfiylik siyosati' : lang === 'ru' ? 'Политика конфиденциальности' : 'Privacy Policy'}
            </a>
            <a href="#" className="hover:text-blue-500 transition-colors">
              {lang === 'uz' ? 'Foydalanish shartlari' : lang === 'ru' ? 'Условия использования' : 'Terms of Service'}
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
