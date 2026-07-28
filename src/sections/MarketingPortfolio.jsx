import { motion } from 'framer-motion';
import { TrendingUp, Users, BarChart3, Globe, Target, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionTitle from '../components/SectionTitle';

const caseStudies = [
  {
    id: 1,
    title: 'TechStart SEO Optimization',
    client: 'TechStart LLC',
    roi: '+340%',
    traffic: '+280%',
    metric: 'Organic Traffic',
    color: 'from-blue-500/20 to-blue-600/5',
    accent: 'text-blue-500',
    border: 'border-blue-200/20 dark:border-blue-500/10',
    icon: Globe,
  },
  {
    id: 2,
    title: 'FashionBrand Social Campaign',
    client: 'FashionBrand Co',
    roi: '+210%',
    traffic: '+450%',
    metric: 'Social Engagement',
    color: 'from-sky-400/20 to-sky-500/5',
    accent: 'text-sky-500',
    border: 'border-sky-200/20 dark:border-sky-400/10',
    icon: Users,
  },
  {
    id: 3,
    title: 'LocalBiz Performance Marketing',
    client: 'LocalBiz Group',
    roi: '+520%',
    traffic: '+180%',
    metric: 'Conversion Rate',
    color: 'from-purple-500/20 to-purple-600/5',
    accent: 'text-purple-500',
    border: 'border-purple-200/20 dark:border-purple-400/10',
    icon: Target,
  },
];

export default function MarketingPortfolio() {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-base-100 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title={t('services.marketing.title')}
          subtitle={t('marketing.subtitle')}
        />

        <div className="grid lg:grid-cols-3 gap-8">
          {caseStudies.map((study, i) => {
            const Icon = study.icon;
            return (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative rounded-[24px] overflow-hidden hover-lift border border-base-200/30"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${study.color}`} />
                <div className="relative p-8 space-y-6">
                  <div className={`w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center ${study.accent}`}>
                    <Icon className="w-7 h-7" />
                  </div>

                  <div>
                    <p className="text-sm text-base-content/40 mb-1">{study.client}</p>
                    <h3 className="text-xl font-bold">{study.title}</h3>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/5">
                      <p className={`text-2xl font-bold ${study.accent}`}>{study.roi}</p>
                      <p className="text-xs text-base-content/40">ROI Increase</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/5">
                      <p className={`text-2xl font-bold ${study.accent}`}>{study.traffic}</p>
                      <p className="text-xs text-base-content/40">{study.metric}</p>
                    </div>
                  </div>

                  <div className="h-24 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/5 flex items-end p-4 gap-1">
                    {[40, 65, 45, 80, 55, 95, 70].map((h, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + idx * 0.1, duration: 0.6 }}
                        className="flex-1 rounded-t-lg bg-gradient-to-t from-blue-500 to-sky-400 opacity-60"
                      />
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {['SEO', 'PPC', 'Social'].map((tag) => (
                      <span key={tag} className="px-3 py-1 text-xs font-medium rounded-lg bg-white/10 backdrop-blur-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
