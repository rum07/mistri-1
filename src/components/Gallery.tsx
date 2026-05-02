import React from 'react';
import { useLanguage } from './LanguageContext';
import { motion } from 'motion/react';

const Gallery = () => {
  const { t } = useLanguage();

  const images = [
    'https://images.unsplash.com/photo-1522337363513-39359f63503d?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=800'
  ];

  return (
    <section id="gallery" className="py-32 bg-salon-black">
      <div className="max-w-7xl mx-auto px-8 md:px-12">
        <div className="flex flex-col md:flex-row items-baseline justify-between mb-24 gap-4">
           <h2 className="text-5xl md:text-7xl font-serif italic text-salon-cream">{t.nav.gallery}</h2>
           <span className="text-gold tracking-[0.4em] uppercase text-[10px] font-bold">L'Art de la Beauté</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        {images.map((src, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="aspect-[4/5] overflow-hidden cursor-crosshair group relative border border-white/5"
          >
            <img 
              src={src} 
              alt={`Gallery ${index}`} 
              className="w-full h-full object-cover transition-all duration-1000 transform group-hover:scale-110 opacity-70 group-hover:opacity-100 grayscale hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <div className="w-12 h-[1px] bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
