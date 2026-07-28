import { motion } from 'framer-motion';
import { Shield, Zap, BarChart3, Users, Globe, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionTitle from '../components/SectionTitle';

const features = [
  {
    icon: Shield,
    title: 'Quality Assurance',
    desc: 'Every project undergoes rigorous quality checks at multiple stages. We maintain the highest standards to ensure flawless delivery.',
    color: 'text-blue-500',
    bg: 'bg-blue-100 dark:bg-blue-500/15',
    gradient: 'from-blue-500/10 to-transparent',
  },
  {
    icon: Zap,
    title: 'Fast Execution',
    desc: 'Our streamlined processes and experienced team enable rapid project execution without compromising on quality.',
    color: 'text-sky-500',
    bg: 'bg-sky-100 dark:bg-sky-500/15',
    gradient: 'from-sky-500/10 to-transparent',
  },
  {
    icon: BarChart3,
    title: 'Data-Driven Results',
    desc: 'We leverage analytics and market insights to make informed decisions that maximize ROI for every project.',
    color: 'text-purple-500',
    bg: 'bg-purple-100 dark:bg-purple-500/15',
    gradient: 'from-purple-500/10 to-transparent',
  },
  {
    icon: Users,
    title: 'Expert Team',
    desc: 'Our team comprises industry veterans with decades of combined experience across construction, real estate, and marketing.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-100 dark:bg-emerald-500/15',
    gradient: 'from-emerald-500/10 to-transparent',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    desc: 'With partners and projects across multiple countries, we bring global standards and local expertise to every engagement.',
    color: 'text-blue-500',
    bg: 'bg-blue-100 dark:bg-blue-500/15',
    gradient: 'from-blue-500/10 to-transparent',
  },
  {
    icon: Lock,
    title: 'Secure & Trusted',
    desc: 'Your data and projects are protected with enterprise-grade security protocols and confidentiality agreements.',
    color: 'text-sky-500',
    bg: 'bg-sky-100 dark:bg-sky-500/15',
    gradient: 'from-sky-500/10 to-transparent',
  },
];

export default function Features() {
  const { lang } = useLanguage();

  const featuresTitle = lang === 'uz' ? 'Premium Xususiyatlar' : lang === 'ru' ? 'Премиум Возможности' : 'Premium Features';
  const featuresSub = lang === 'uz' ? "Qurish, o'sish va muvaffaqiyatga erishish uchun hamma narsa" : lang === 'ru' ? 'Все необходимое для строительства, роста и успеха' : 'Everything you need to build, grow, and succeed';

  return (
    <section className="section-padding bg-base-100 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title={featuresTitle}
          subtitle={featuresSub}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group p-7 rounded-[24px] bg-base-100 border border-base-200/30 hover:border-blue-200/30 dark:hover:border-blue-500/20 transition-all duration-300 hover-lift relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-b ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-2xl ${feature.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-7 h-7 ${feature.color}`} />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm text-base-content/50 leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
