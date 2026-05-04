import React from 'react';
import { useLanguage } from './LanguageContext';
import { motion } from 'motion/react';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const Services = ({ onBookNow }: { onBookNow?: (service: string) => void }) => {
  const { t, language } = useLanguage();
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);

  const [activeService, setActiveService] = React.useState<string | null>(null);

  const handleBookNow = (e: React.MouseEvent, serviceTitle: string) => {
    e.stopPropagation();
    if (onBookNow) {
      onBookNow(serviceTitle);
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      setCanScrollPrev(scrollRef.current.scrollLeft > 20);
    }
  };

  const scrollNext = () => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollPrev = () => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      scrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  };

  const servicesList = [
    { 
      id: 'hair', 
      ...t.services.hair, 
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800',
      duration: "45-60 min",
      materials: language === 'fr' ? "L'Oréal Professionnel, Kérastase" : "لوريال، كيراستاس"
    },
    { 
      id: 'facial', 
      ...t.services.facial, 
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800',
      duration: "60 min",
      materials: language === 'fr' ? "Produits Bio & Huiles Essentielles" : "منتجات عضوية وزيوت أساسية"
    },
    { 
      id: 'massage', 
      ...t.services.massage, 
      image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80&w=800',
      duration: "60 min",
      materials: language === 'fr' ? "Huile d'Argan pure, Pierres Chaudes" : "زيت أركان نقي، أحجار ساخنة"
    },
    { 
      id: 'nails', 
      ...t.services.nails, 
      image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=800',
      duration: "45 min",
      materials: language === 'fr' ? "OPI, Essie, Gel Naturel" : "أو بي آي، إيسي، جل طبيعي"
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
          <a href="#booking" className="mt-8 md:mt-0 text-[10px] font-bold uppercase tracking-[0.4em] text-gold hover:text-salon-cream transition-colors">
            {language === 'fr' ? 'Menu Complet' : 'القائمة الكاملة'}
          </a>
        </div>

        <div 
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto scrollbar-hide pb-8 -mx-8 px-8 md:px-0 md:mx-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-16 scroll-smooth snap-x snap-mandatory"
        >
          {servicesList.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex-shrink-0 w-[75vw] md:w-auto snap-center"
              onClick={() => setActiveService(activeService === service.id ? null : service.id)}
            >
              <div className="relative aspect-[4/5] overflow-hidden mb-10 bg-salon-black cursor-pointer">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className={`w-full h-full object-cover transition-all duration-1000 ${
                    activeService === service.id ? 'scale-110 blur-md brightness-50' : 'group-hover:scale-110 md:group-hover:blur-md md:group-hover:brightness-50'
                  } opacity-70 group-hover:opacity-100`}
                />
                
                {/* Overlay Details */}
                <div className={`absolute inset-0 flex flex-col justify-center items-center p-8 text-center transition-all duration-500 bg-salon-black/40 backdrop-blur-sm ${
                  activeService === service.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 md:group-hover:opacity-100 md:group-hover:translate-y-0'
                }`}>
                  <div className="w-12 h-[1px] bg-gold mb-6"></div>
                  
                  <div className="mb-6">
                    <span className="text-[10px] text-gold uppercase tracking-[0.2em] block mb-1">
                      {language === 'fr' ? 'Investissement' : 'السعر'}
                    </span>
                    <p className="text-salon-cream font-serif text-2xl italic">{service.price}</p>
                  </div>

                  <div className="mb-6">
                    <span className="text-[10px] text-gold uppercase tracking-[0.2em] block mb-1">
                      {language === 'fr' ? 'Durée' : 'المدة'}
                    </span>
                    <p className="text-salon-cream/80 text-xs font-light">{service.duration}</p>
                  </div>

                  <div>
                    <span className="text-[10px] text-gold uppercase tracking-[0.2em] block mb-1">
                      {language === 'fr' ? 'Matières' : 'المواد'}
                    </span>
                    <p className="text-salon-cream/60 text-[10px] italic leading-relaxed font-light">{service.materials}</p>
                  </div>

                  <div className="w-12 h-[1px] bg-gold mt-6 mb-6"></div>

                  <button 
                    onClick={(e) => handleBookNow(e, service.title)}
                    className="bg-gold text-salon-black px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all"
                  >
                    {language === 'fr' ? 'Réserver' : 'احجز الآن'}
                  </button>
                </div>

                <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 transition-colors pointer-events-none" />
              </div>

              <div className="transition-opacity duration-500">
                <h3 className="text-2xl font-serif mb-4 italic text-salon-cream group-hover:text-gold transition-colors lowercase">{service.title}</h3>
                <p className="text-sm text-salon-cream/40 font-light mb-6 leading-relaxed uppercase tracking-widest text-[9px]">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Navigation Arrows for Mobile */}
        <div className="md:hidden flex justify-center items-center gap-12 mt-0 bg-salon-line/10 py-4 rounded-full border border-salon-line mx-auto w-max px-8">
          {/* Back Arrow */}
          <div className={`transition-all duration-500 ${canScrollPrev ? 'opacity-100 translate-x-0 pointer-events-auto' : 'opacity-0 -translate-x-4 pointer-events-none'}`}>
            <button 
              onClick={scrollPrev}
              className="flex items-center gap-2 text-gold/60"
            >
              <ChevronLeft size={16} />
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold">
                {language === 'fr' ? 'Précédent' : 'السابق'}
              </span>
            </button>
          </div>

          <div className="w-[1px] h-4 bg-salon-line" />

          {/* Next Arrow */}
          <button 
            onClick={scrollNext}
            className="flex items-center gap-2 text-gold"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold">
              {language === 'fr' ? 'Suivant' : 'التالي'}
            </span>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            >
              <ChevronRight size={18} />
            </motion.div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
