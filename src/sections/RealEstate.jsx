import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Bed, Bath, Maximize, Heart, Eye } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionTitle from '../components/SectionTitle';
import Viewer360 from '../components/Viewer360';

const properties = [
  { id: 1, title: 'Luxury Downtown Apartment', price: '$450,000', location: 'Toshkent, Yunusobod', rooms: 4, bathrooms: 2, area: '180 m²', status: 'Sotiladi', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80', badge: 'Premium' },
  { id: 2, title: 'Modern Villa with Pool', price: '$850,000', location: 'Toshkent, Parkent', rooms: 6, bathrooms: 3, area: '350 m²', status: 'Sotiladi', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80', badge: null },
  { id: 3, title: 'Business Center Office', price: '$2,500/month', location: 'Toshkent, Chilonzor', rooms: 3, bathrooms: 1, area: '120 m²', status: 'Ijaraga', image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80', badge: 'Top' },
  { id: 4, title: 'Cozy Studio Apartment', price: '$180,000', location: 'Samarqand, Shahar', rooms: 2, bathrooms: 1, area: '65 m²', status: 'Sotiladi', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80', badge: null },
  { id: 5, title: 'Luxury Penthouse Suite', price: '$1,200,000', location: 'Toshkent, Chilonzor', rooms: 5, bathrooms: 3, area: '280 m²', status: 'Sotiladi', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80', badge: 'Premium' },
  { id: 6, title: 'Commercial Space for Rent', price: '$3,000/month', location: 'Toshkent, Mirzo Ulugbek', rooms: 4, bathrooms: 2, area: '200 m²', status: 'Ijaraga', image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80', badge: null },
];

export default function RealEstate() {
  const { t, lang } = useLanguage();
  const [favorites, setFavorites] = useState([]);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);

  const toggleFavorite = (id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const openViewer = (property) => {
    setSelectedProperty(property);
    setViewerOpen(true);
  };

  const closeViewer = () => {
    setViewerOpen(false);
    setSelectedProperty(null);
  };

  const getPropertyImages = (property) => {
    const baseImages = [
      property.image,
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80',
    ];
    return baseImages;
  };

  return (
    <section className="section-padding bg-base-200/20 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title={t('services.realEstate.title')}
          subtitle={t('realEstate.subtitle')}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property, i) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-[24px] bg-base-100 border border-base-200/30 overflow-hidden hover-lift"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={property.image} alt={property.title} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                {property.badge && (
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-bold rounded-lg">
                    {property.badge}
                  </div>
                )}

                <div className="absolute top-4 right-4 space-y-2">
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleFavorite(property.id); }}
                    className="w-10 h-10 rounded-xl backdrop-blur-sm flex items-center justify-center transition-all duration-300 cursor-pointer bg-white/80 text-gray-700 hover:bg-white"
                  >
                    <Heart className="w-4 h-4" />
                  </button>
                </div>

                <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-black/40 backdrop-blur-sm text-white text-xs font-medium rounded-lg">
                  {property.status}
                </div>
              </div>

              <div className="p-5 space-y-4">
                <h3 className="font-bold text-base">{property.title}</h3>

                <div className="flex items-center gap-1 text-sm text-base-content/50">
                  <MapPin className="w-3.5 h-3.5 text-blue-500" />
                  <span>{property.location}</span>
                </div>

                <div className="flex items-center gap-4 text-sm text-base-content/50">
                  <span className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" /> {property.rooms} {t('realEstate.rooms')}</span>
                  <span className="flex items-center gap-1"><Bath className="w-3.5 h-3.5" /> {property.bathrooms} {t('realEstate.bathrooms')}</span>
                  <span className="flex items-center gap-1"><Maximize className="w-3.5 h-3.5" /> {property.area}</span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-base-200/30">
                  <p className="text-xl font-bold gradient-text">{property.price}</p>
                  <button
                    onClick={() => openViewer(property)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 text-sm font-medium rounded-xl hover:bg-blue-100 dark:hover:bg-blue-500/20 transition-all duration-300 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    {t('realEstate.viewDetails')}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 360 Viewer Modal */}
      {selectedProperty && (
        <Viewer360
          show={viewerOpen}
          onClose={closeViewer}
          title={selectedProperty.title}
          images={getPropertyImages(selectedProperty)}
        />
      )}
    </section>
  );
}
