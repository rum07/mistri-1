import React from 'react';
import { useLanguage } from './LanguageContext';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const { t, language } = useLanguage();
  const [isPaused, setIsPaused] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  
  const duplicatedList = [...t.testimonials.list, ...t.testimonials.list, ...t.testimonials.list, ...t.testimonials.list];

  React.useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId: number;
    const speed = 0.5; // Pixels per frame

    const animate = () => {
      if (!isPaused && scrollContainer) {
        if (language === 'ar') {
          scrollContainer.scrollLeft -= speed;
          // Loop back for RTL
          if (Math.abs(scrollContainer.scrollLeft) >= scrollContainer.scrollWidth / 2) {
            scrollContainer.scrollLeft = 0;
          }
        } else {
          scrollContainer.scrollLeft += speed;
          // Loop back for LTR
          if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
            scrollContainer.scrollLeft = 0;
          }
        }
      }
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused, language]);

  return (
    <section id="testimonials" className="py-32 bg-salon-black relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute top-1/4 -right-20 w-64 h-64 bg-gold/5 blur-[100px] rounded-full" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold text-[10px] uppercase tracking-[0.5em] font-bold block mb-6 px-1"
          >
            {t.testimonials.title}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif mb-8 text-salon-cream italic"
          >
            {t.testimonials.subtitle}
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "circOut" }}
            className="w-24 h-[1px] bg-gold mx-auto"
          />
        </div>
      </div>

      {/* Infinite Scroll Wrapper */}
      <div 
        ref={scrollRef}
        className="relative flex overflow-x-auto py-10 no-scrollbar select-none cursor-grab active:cursor-grabbing snap-none"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        style={{ scrollBehavior: 'auto' }}
      >
        <div className="flex gap-8 px-8 shrink-0">
          {duplicatedList.map((item, index) => (
            <div
              key={index}
              className="relative w-[300px] md:w-[450px] flex-shrink-0"
            >
              <div className="p-12 bg-salon-line/5 border border-salon-line backdrop-blur-sm rounded-sm hover:border-gold/20 transition-all duration-700 h-full flex flex-col group relative">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Quote size={40} className="text-gold" />
                </div>
                
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={14} 
                      className={i < item.rating ? "fill-gold text-gold" : "text-white/10"} 
                    />
                  ))}
                </div>

                <p className="text-salon-cream/90 text-sm md:text-base leading-relaxed mb-12 font-light italic flex-grow">
                  "{item.text}"
                </p>

                <div className="pt-8 border-t border-salon-line flex items-center justify-between">
                  <span className="text-salon-cream text-[10px] font-bold uppercase tracking-[0.3em]">
                    {item.name}
                  </span>
                  <span className="text-gold/20 text-[8px] uppercase tracking-widest font-bold">Verified Client</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
