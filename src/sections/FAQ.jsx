import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Minus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionTitle from '../components/SectionTitle';

const faqData = [
  { q: 'faq.q1', a: 'faq.a1' },
  { q: 'faq.q2', a: 'faq.a2' },
  { q: 'faq.q3', a: 'faq.a3' },
  { q: 'faq.q4', a: 'faq.a4' },
  { q: 'faq.q5', a: 'faq.a5' },
  { q: 'faq.q6', a: 'faq.a6' },
];

export default function FAQ() {
  const { t, lang } = useLanguage();
  const [openIndex, setOpenIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const getQuestion = (key) => {
    const text = t(key);
    return typeof text === 'string' ? text : key;
  };

  const getAnswer = (key) => {
    const text = t(key);
    return typeof text === 'string' ? text : key;
  };

  const filtered = faqData.filter((item) =>
    !searchQuery || getQuestion(item.q).toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq" className="section-padding bg-base-100 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title={t('faq.title')}
          subtitle={t('faq.subtitle')}
        />

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mb-8"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/30" />
          <input
            type="text"
            placeholder={t('faq.search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-base-200/30 border border-base-200/50 rounded-2xl focus:outline-none focus:border-blue-400/40 focus:bg-base-100 transition-all duration-300 text-sm"
          />
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {filtered.map((item, index) => (
            <motion.div
              key={item.q}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`rounded-2xl border transition-all duration-300 cursor-pointer ${
                openIndex === index
                  ? 'border-blue-200/40 dark:border-blue-400/20 bg-blue-50/30 dark:bg-blue-500/5'
                  : 'border-base-200/30 hover:border-base-300/50'
              }`}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="flex items-center justify-between p-5">
                <h3 className="text-sm font-medium pr-4">{getQuestion(item.q)}</h3>
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                  openIndex === index
                    ? 'bg-blue-500 text-white'
                    : 'bg-base-200/50'
                }`}>
                  {openIndex === index ? (
                    <Minus className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                </div>
              </div>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm text-base-content/50 leading-relaxed">
                      {getAnswer(item.a)}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-base-content/30">
              {lang === 'uz' ? 'Hech narsa topilmadi' : lang === 'ru' ? 'Ничего не найдено' : 'No results found'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
