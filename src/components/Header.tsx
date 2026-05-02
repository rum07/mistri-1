import React, { useState, useEffect } from 'react';
import { useLanguage } from './LanguageContext';
import { Menu, X, Globe, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Header = () => {
  const { language, t, setLanguage } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: t.nav.home, href: '#' },
    { name: t.nav.services, href: '#services' },
    { name: t.nav.gallery, href: '#gallery' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled ? 'bg-salon-black/90 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 md:px-12 flex items-center justify-between">
        {/* Toggle & Lang for Mobile */}
        <div className="flex items-center gap-4 lg:hidden">
          <button 
            className="text-salon-cream transition-transform active:scale-95"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Desktop Nav Left */}
        <nav className="hidden lg:flex items-center gap-10">
          {navItems.map((item) => (
            <a 
              key={item.href} 
              href={item.href}
              className="text-[10px] font-bold uppercase tracking-[0.3em] text-salon-cream/60 hover:text-gold transition-colors"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Logo Middle */}
        <a href="#" className="flex flex-col items-center">
          <h1 className="text-xl md:text-2xl font-serif font-bold tracking-[0.2em] text-salon-cream uppercase italic">
            {language === 'fr' ? 'Le Mistri' : 'ميستري'}
          </h1>
          <span className="text-[8px] tracking-[0.6em] text-gold uppercase mt-1">Paris</span>
        </a>

        {/* Action area Right */}
        <div className="flex items-center gap-4 md:gap-10">
          <button 
            onClick={() => setLanguage(language === 'fr' ? 'ar' : 'fr')}
            className="text-[10px] font-black tracking-widest text-salon-cream/80 hover:text-gold transition-colors"
          >
            {language === 'fr' ? 'AR' : 'FR'}
          </button>
          
          <a 
            href="#booking"
            className="hidden sm:inline-block px-8 py-3 bg-gold text-salon-black text-[10px] font-bold uppercase tracking-widest hover:bg-salon-cream transition-all duration-300 rounded-sm"
          >
            {t.nav.booking}
          </a>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-salon-black border-t border-gold/20 lg:hidden overflow-hidden"
          >
            <div className="flex flex-col p-8 space-y-6">
              {navItems.map((item) => (
                <a 
                  key={item.href} 
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-serif text-white hover:text-gold transition-colors border-b border-white/10 pb-2"
                >
                  {item.name}
                </a>
              ))}
              <a 
                href="#booking"
                onClick={() => setIsMenuOpen(false)}
                className="inline-block text-center px-8 py-4 bg-gold text-salon-black font-bold uppercase tracking-widest rounded-lg"
              >
                {t.nav.booking}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
