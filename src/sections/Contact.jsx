import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionTitle from '../components/SectionTitle';
import Toast from '../components/Toast';
import { sendTelegramNotification } from '../utils/telegram';
import { staggerContainer, staggerItem } from '../animations';

export default function Contact() {
  const { t, lang } = useLanguage();
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState({ show: false, message: '' });

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = true;
    if (!formData.phone.trim()) errs.phone = true;
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errs.email = true;
    if (!formData.message.trim()) errs.message = true;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      
      // Send to Telegram
      await sendTelegramNotification(formData, lang);
      
      const msg = lang === 'uz' ? 'Xabaringiz muvaffaqiyatli yuborildi!' : lang === 'ru' ? 'Ваше сообщение успешно отправлено!' : 'Your message has been sent successfully!';
      setToast({ show: true, message: msg });
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', phone: '', email: '', service: '', message: '' });
      }, 1000);
    }
  };

  const handleChange = (field) => (e) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: false }));
  };

  const inputClass = (field) => `w-full px-4 py-3.5 bg-base-100/80 border ${errors[field] ? 'border-red-400' : 'border-base-200/50'} rounded-2xl focus:outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-500/10 transition-all duration-300 text-sm`;

  return (
    <section id="contact" className="section-padding bg-base-200/20 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12"
        >
          {/* Form */}
          <motion.div variants={staggerItem}>
            <form onSubmit={handleSubmit} className="space-y-6 p-8 rounded-[28px] bg-base-100 border border-base-200/30">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-base-content/60">{t('contact.name')} *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={handleChange('name')}
                    placeholder={t('contact.name')}
                    className={inputClass('name')}
                  />
                  {errors.name && <p className="text-xs text-red-400">{lang === 'uz' ? 'Ismingizni kiriting' : lang === 'ru' ? 'Введите ваше имя' : 'Enter your name'}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-base-content/60">{t('contact.phone')} *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange('phone')}
                    placeholder="+998 (__) ___-__-__"
                    className={inputClass('phone')}
                  />
                  {errors.phone && <p className="text-xs text-red-400">{lang === 'uz' ? 'Telefon raqamingizni kiriting' : lang === 'ru' ? 'Введите номер телефона' : 'Enter your phone number'}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-base-content/60">{t('contact.email')} *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={handleChange('email')}
                    placeholder="example@email.com"
                    className={inputClass('email')}
                  />
                  {errors.email && <p className="text-xs text-red-400">{lang === 'uz' ? 'Email manzilingizni kiriting' : lang === 'ru' ? 'Введите email адрес' : 'Enter your email address'}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-base-content/60">{t('contact.service')}</label>
                  <select
                    value={formData.service}
                    onChange={handleChange('service')}
                    className="w-full px-4 py-3.5 bg-base-100/80 border border-base-200/50 rounded-2xl focus:outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-500/10 transition-all duration-300 text-sm cursor-pointer"
                  >
                    <option value="">{t('contact.service')}</option>
                    <option>{t('services.construction.title')}</option>
                    <option>{t('services.realEstate.title')}</option>
                    <option>{t('services.marketing.title')}</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-base-content/60">{t('contact.message')} *</label>
                <textarea
                  rows={5}
                  value={formData.message}
                  onChange={handleChange('message')}
                  placeholder={t('contact.message')}
                  className={`${inputClass('message')} resize-none`}
                />
                {errors.message && <p className="text-xs text-red-400">{lang === 'uz' ? 'Xabar matnini kiriting' : lang === 'ru' ? 'Введите текст сообщения' : 'Enter your message'}</p>}
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={submitted}
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-sky-500 text-white font-semibold rounded-2xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 cursor-pointer disabled:opacity-60"
              >
                <Send className="w-5 h-5" />
                {submitted ? (lang === 'uz' ? 'Yuborilmoqda...' : lang === 'ru' ? 'Отправляется...' : 'Sending...') : t('contact.submit')}
              </motion.button>
            </form>
            <Toast
              show={toast.show}
              message={toast.message}
              onClose={() => setToast({ show: false, message: '' })}
            />
          </motion.div>

          {/* Info */}
          <motion.div variants={staggerItem} className="space-y-8">
            <div className="p-8 rounded-[28px] bg-base-100 border border-base-200/30 space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-500/15 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">{t('contact.address')}</h4>
                  <a href="https://maps.google.com/?q=Toshkent+Yunusobod+tumani" target="_blank" rel="noopener noreferrer" className="text-sm text-blue-500 hover:text-blue-600 transition-colors hover:underline">
                    Toshkent shahar, Yunusobod tumani
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-sky-500/15 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-sky-500" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Telefon</h4>
                  <a href="tel:+998900633112" className="text-sm text-blue-500 hover:text-blue-600 transition-colors hover:underline">+998 (90) 063-31-12</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-500/15 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-purple-500" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Email</h4>
                  <a href="mailto:madaliyevabdulaziz2@gmail.com" className="text-sm text-blue-500 hover:text-blue-600 transition-colors hover:underline">madaliyevabdulaziz2@gmail.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-500/15 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-emerald-500" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">{t('contact.workingHours')}</h4>
                  <p className="text-sm text-base-content/50 font-semibold">24/7</p>
                </div>
              </div>
            </div>

            {/* Map */}
            <a href="https://maps.google.com/?q=Toshkent+Yunusobod+tumani" target="_blank" rel="noopener noreferrer" className="block h-64 rounded-[28px] overflow-hidden border border-base-200/30 hover:border-blue-300/30 transition-all duration-300 group">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2997.5!2d69.279!3d41.299!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDE3JzU2LjQiTiA2OcKwMTYnNDQuNCJF!5e0!3m2!1suz!2s!4v1!4m1!3e6"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Yunusobod, Toshkent"
                className="opacity-80 group-hover:opacity-100 transition-opacity duration-300"
              />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
