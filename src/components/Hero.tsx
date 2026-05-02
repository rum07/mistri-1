import React from 'react';
import { useLanguage } from './LanguageContext';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const { t, language } = useLanguage();

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center bg-salon-black">
      {/* Background Image Fallback with Soft Motion (Ken Burns) */}
      <motion.div 
        initial={{ scale: 1 }}
        animate={{ scale: 1.1 }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 z-0 bg-cover bg-center opacity-30 grayscale-[0.2]"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80')" }}
      />
      
      {/* Resilient Video Layer - High Visibility */}
      <div className="absolute inset-0 z-1 pointer-events-none">
        <iframe 
          src="https://www.youtube.com/embed/9No-FiEsqLA?autoplay=1&mute=1&controls=0&loop=1&playlist=9No-FiEsqLA&rel=0&showinfo=0&iv_load_policy=3&modestbranding=1" 
          className="absolute inset-0 w-full h-full opacity-60"
          frameBorder="0" 
          allow="autoplay; encrypted-media" 
          title="Beauty Background Video"
        ></iframe>
        
        {/* Cinematic Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-salon-black/80 via-transparent to-salon-black" />
        <div className="absolute inset-0 bg-salon-black/30" />
      </div>

      <div className="max-w-7xl mx-auto px-8 md:px-12 w-full relative z-10 pt-20">
        <div className="absolute -top-10 left-0 text-[10px] text-gold font-bold tracking-[0.5em] uppercase">
           {language === 'fr' ? 'La Perle d\'Agadir' : 'جوهرة أكادير'}
        </div>
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
          >
            <span className="text-gold text-[10px] font-bold tracking-[0.5em] uppercase mb-8 block">
              {language === 'fr' ? 'Maison de Beauté' : 'بيت الجمال'}
            </span>
            
            <h1 className="text-6xl md:text-8xl lg:text-[100px] leading-[1] font-serif mb-12 italic text-salon-cream">
              {language === 'fr' ? (
                <>L'Élégance<br/>est un Art.</>
              ) : (
                <>الأناقة<br/>فنٌّ متقن.</>
              )}
            </h1>

            <p className="text-salon-cream/60 text-lg md:text-xl font-light leading-relaxed max-w-lg mb-12 italic">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-8 items-start sm:items-center">
              <a 
                href="#booking"
                className="px-12 py-5 bg-gold text-salon-black font-bold text-[10px] tracking-widest uppercase hover:bg-salon-cream transition-all duration-500 rounded-sm"
              >
                {t.hero.cta}
              </a>
              <a 
                href="#services"
                className="text-[10px] font-bold uppercase tracking-[0.3em] border-b border-white/10 pb-1 text-salon-cream/80 hover:text-gold hover:border-gold transition-all"
              >
                {t.nav.services}
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-12 right-12 hidden lg:flex flex-col items-end gap-1 opacity-20">
         <span className="text-[10px] font-bold uppercase tracking-widest rotate-90 origin-right translate-y-20 text-salon-cream">Scroll for more</span>
         <div className="h-20 w-[1px] bg-salon-cream mt-24"></div>
      </div>
    </section>
  );
};

export default Hero;
