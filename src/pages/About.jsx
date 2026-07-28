import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Target, Eye } from 'lucide-react';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import WhyChooseUs from '../sections/WhyChooseUs';
import Statistics from '../sections/Statistics';
import CTA from '../sections/CTA';

const team = [
  { name: 'Alisher Karimov', role: 'CEO & Founder', color: 'bg-emerald-500' },
  { name: 'Malika Rahimova', role: 'COO', color: 'bg-blue-500' },
  { name: 'Jahongir Tursunov', role: 'CTO', color: 'bg-sky-500' },
  { name: 'Dildora Abdurahimova', role: 'Marketing Director', color: 'bg-emerald-500' },
];

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="section-padding bg-base-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SEO title={t('about.title')} description={t('about.subtitle')} />
          <SectionTitle title={t('about.title')} subtitle={t('about.subtitle')} />

          <div className="grid lg:grid-cols-2 gap-12 mt-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="p-8 rounded-3xl bg-gradient-to-br from-emerald-50/50 to-blue-50/50 dark:from-emerald-900/10 dark:to-blue-900/10 border border-base-200/50">
                <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center mb-4">
                  <Target className="w-7 h-7 text-emerald-500" />
                </div>
                <h3 className="text-xl font-bold mb-3">{t('about.mission')}</h3>
                <p className="text-base-content/60 leading-relaxed">{t('about.missionText')}</p>
              </div>

              <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-50/50 to-sky-50/50 dark:from-blue-900/10 dark:to-sky-900/10 border border-base-200/50">
                <div className="w-14 h-14 rounded-2xl bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center mb-4">
                  <Eye className="w-7 h-7 text-blue-500" />
                </div>
                <h3 className="text-xl font-bold mb-3">{t('about.vision')}</h3>
                <p className="text-base-content/60 leading-relaxed">{t('about.visionText')}</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-xl font-bold">{t('about.team')}</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {team.map((member, i) => (
                  <motion.div
                    key={member.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-6 rounded-2xl bg-base-100 border border-base-200/50 hover-lift"
                  >
                    <div className={`w-14 h-14 rounded-2xl ${member.color} flex items-center justify-center text-white font-bold text-xl mb-3`}>
                      {member.name[0]}
                    </div>
                    <h4 className="font-semibold">{member.name}</h4>
                    <p className="text-sm text-base-content/50">{member.role}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <Statistics />
      <CTA />
    </div>
  );
}
