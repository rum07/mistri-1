import React from 'react';
import { useLanguage } from './LanguageContext';
import { motion } from 'motion/react';

const Services = () => {
  const { t } = useLanguage();

  const servicesList = [
    { 
      id: 'hair', 
      ...t.services.hair, 
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800' 
    },
    { 
      id: 'facial', 
      ...t.services.facial, 
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800' 
    },
    { 
      id: 'massage', 
      ...t.services.massage, 
      image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80&w=800' 
    },
    { 
      id: 'nails', 
      ...t.services.nails, 
      image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=800' 
    }
  ];

  return (
    <section id="services" className="py-32 px-8 md:px-12 bg-salon-dark">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between border-b border-white/5 pb-16">
          <div className="max-w-xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-serif mb-8 italic text-salon-cream"
            >
              {t.services.title}
            </motion.h2>
            <p className="text-lg text-salon-cream/50 font-light leading-relaxed">
              {t.services.subtitle}
            </p>
          </div>
          <a href="#booking" className="mt-8 md:mt-0 text-[10px] font-bold uppercase tracking-[0.4em] text-gold hover:text-white transition-colors">
            View full menu
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {servicesList.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden mb-10 bg-salon-black">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-2xl font-serif mb-4 italic text-salon-cream group-hover:text-gold transition-colors">{service.title}</h3>
              <p className="text-sm text-salon-cream/60 font-light mb-6 leading-relaxed">{service.desc}</p>
              <span className="text-xs font-bold tracking-widest text-gold uppercase">{service.price}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
