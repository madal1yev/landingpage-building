import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, DollarSign, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionTitle from '../components/SectionTitle';

const projects = [
  { id: 1, title: 'Business Center Tower', type: 'Tijorat', location: 'Toshkent', year: '2024', budget: '$5M', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80', color: 'from-blue-500/20 to-blue-600/10' },
  { id: 2, title: 'Luxury Residence Park', type: 'Turar joy', location: 'Samarqand', year: '2023', budget: '$3.2M', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80', color: 'from-sky-400/20 to-sky-500/10' },
  { id: 3, title: 'Modern Office Complex', type: 'Tijorat', location: 'Toshkent', year: '2024', budget: '$8M', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80', color: 'from-purple-500/20 to-purple-600/10' },
  { id: 4, title: 'Elite Villa Project', type: 'Turar joy', location: 'Toshkent', year: '2023', budget: '$1.5M', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', color: 'from-emerald-500/20 to-emerald-600/10' },
  { id: 5, title: 'Shopping Mall Renovation', type: 'Tijorat', location: 'Buxoro', year: '2024', budget: '$4M', image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=800&q=80', color: 'from-blue-400/20 to-blue-500/10' },
  { id: 6, title: 'Premium Hotel', type: 'Mehmonxona', location: 'Toshkent', year: '2025', budget: '$12M', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80', color: 'from-sky-500/20 to-sky-600/10' },
];

export default function ConstructionPortfolio() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState(null);

  return (
    <section className="section-padding bg-base-100 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title={t('projects.title')}
          subtitle={t('portfolio.subtitle')}
        />

        <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group relative rounded-[24px] overflow-hidden cursor-pointer ${
                i === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
              }`}
              onClick={() => setSelected(project)}
            >
              <div className={`aspect-[4/3] ${i === 0 ? 'lg:aspect-auto lg:h-full' : ''} relative overflow-hidden`}>
                <img src={project.image} alt={project.title} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                <div className="relative z-10 p-6 text-center">
                  <p className="text-5xl font-bold text-white/40">{project.title[0]}</p>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <div className="flex flex-wrap gap-3 text-white/70 text-sm">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{project.location}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{project.year}</span>
                    <span className="flex items-center gap-1"><DollarSign className="w-3.5 h-3.5" />{project.budget}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9998] bg-black/70 backdrop-blur-xl flex items-center justify-center p-4"
              onClick={() => setSelected(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-base-100 rounded-[28px] max-w-lg w-full p-8 relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-base-200/50 flex items-center justify-center hover:bg-base-300/50 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="w-full aspect-video rounded-2xl overflow-hidden mb-6">
                  <img src={selected.image} alt={selected.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{selected.title}</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 rounded-xl bg-base-200/30">
                    <MapPin className="w-4 h-4 text-blue-500 mx-auto mb-1" />
                    <p className="text-xs text-base-content/50">{selected.location}</p>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-base-200/30">
                    <Calendar className="w-4 h-4 text-sky-500 mx-auto mb-1" />
                    <p className="text-xs text-base-content/50">{selected.year}</p>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-base-200/30">
                    <DollarSign className="w-4 h-4 text-purple-500 mx-auto mb-1" />
                    <p className="text-xs text-base-content/50">{selected.budget}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
