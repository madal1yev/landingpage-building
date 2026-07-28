import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionTitle from '../components/SectionTitle';
import { testimonialsData } from '../constants/navigation';

const colors = ['bg-blue-500', 'bg-sky-500', 'bg-purple-500', 'bg-emerald-500'];

export default function Testimonials() {
  const { t } = useLanguage();
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const amount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -amount : amount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="section-padding bg-base-200/20 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title={t('testimonials.title')}
          subtitle={t('testimonials.subtitle')}
        />

        <div className="relative">
          {/* Navigation buttons */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 rounded-2xl glass shadow-soft border border-base-200/30 flex items-center justify-center hover:bg-base-200/50 transition-all duration-300 hidden md:flex cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 rounded-2xl glass shadow-soft border border-base-200/30 flex items-center justify-center hover:bg-base-200/50 transition-all duration-300 hidden md:flex cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Cards */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4"
          >
            {testimonialsData.map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="min-w-[280px] sm:min-w-[350px] md:min-w-[400px] snap-start"
              >
                <div className="p-8 rounded-[24px] bg-base-100 border border-base-200/30 hover-lift h-full">
                  <Quote className={`w-8 h-8 mb-4 ${colors[i % colors.length]} text-white p-1.5 rounded-lg`} />

                  <p className="text-base-content/60 leading-relaxed mb-6 line-clamp-4 text-sm">
                    {typeof t(testimonial.text) === 'string'
                      ? t(testimonial.text)
                      : "Premium Corp delivered exceptional results for our project. Their team's professionalism and attention to detail exceeded our expectations. Highly recommended!"}
                  </p>

                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-2xl ${colors[i % colors.length]} flex items-center justify-center text-white font-bold text-lg`}>
                      {testimonial.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{testimonial.name}</p>
                      <p className="text-xs text-base-content/40">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
