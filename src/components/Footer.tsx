import React from 'react';
import { useLanguage } from './LanguageContext';
import { Instagram, Facebook, Twitter, MessageCircle, MapPin, Phone, Clock } from 'lucide-react';

const Footer = () => {
  const { t, language } = useLanguage();

  return (
    <footer id="contact" className="bg-salon-black py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-8 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div>
            <div className="mb-8">
               <span className="text-2xl font-serif italic font-bold tracking-widest text-salon-cream uppercase">Le Mistri</span>
            </div>
            <p className="text-salon-cream/40 font-light leading-relaxed mb-8 text-sm italic">
              Parisian Elegance. Moroccan Luxury. 
              The ultimate destination for elite beauty artistry.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-salon-cream/60 hover:border-gold hover:text-gold transition-all"><Instagram size={16} /></a>
              <a href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-salon-cream/60 hover:border-gold hover:text-gold transition-all"><Facebook size={16} /></a>
              <a href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-salon-cream/60 hover:border-gold hover:text-gold transition-all"><Twitter size={16} /></a>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold mb-10">{t.contact.title}</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 group cursor-pointer">
                <MapPin size={16} className="text-gold mt-1 shrink-0 opacity-40" />
                <span className="text-salon-cream/60 text-sm font-light group-hover:text-salon-cream transition-colors leading-relaxed italic">{t.contact.address}</span>
              </li>
              <li className="flex items-center gap-4 group cursor-pointer">
                <Phone size={16} className="text-gold shrink-0 opacity-40" />
                <span className="text-salon-cream/60 text-sm font-light group-hover:text-salon-cream transition-colors italic">{t.contact.phone}</span>
              </li>
            </ul>
          </div>

          <div>
             <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold mb-10">Navigation</h4>
             <ul className="space-y-4 text-salon-cream/40 text-xs font-bold uppercase tracking-widest">
                <li><a href="#" className="hover:text-gold transition-colors">{t.nav.home}</a></li>
                <li><a href="#services" className="hover:text-gold transition-colors">{t.nav.services}</a></li>
                <li><a href="#gallery" className="hover:text-gold transition-colors">{t.nav.gallery}</a></li>
                <li><a href="#booking" className="hover:text-gold transition-colors">{t.nav.booking}</a></li>
             </ul>
          </div>

          {/* WhatsApp */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold mb-10">Direct Access</h4>
            <a 
              href="https://wa.me/yournumber" 
              className="flex items-center justify-center space-x-2 bg-gold text-salon-black py-5 px-8 rounded-sm hover:bg-salon-cream transition-all group"
            >
              <MessageCircle size={16} />
              <span className="text-[10px] font-bold uppercase tracking-widest">{t.contact.whatsapp}</span>
            </a>
          </div>
        </div>

        {/* Map */}
        <div className="w-full h-80 bg-salon-dark rounded-sm overflow-hidden mb-12 grayscale opacity-20 hover:opacity-100 hover:grayscale-0 transition-all duration-1000 border border-white/5">
           <iframe 
             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3434.624734842131!2d-9.56947268487199!3d30.41029198177579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdb3b6f000000000%3A0x0!2sAgadir%20Lirac!5e0!3m2!1sen!2sma!4v1625123456789!5m2!1sen!2sma" 
             width="100%" 
             height="100%" 
             style={{ border: 0 }} 
             allowFullScreen 
             loading="lazy"
           ></iframe>
        </div>

        <div className="text-center pt-8 border-t border-white/5 text-salon-cream/20 text-[9px] tracking-[0.4em] uppercase font-bold">
          © {new Date().getFullYear()} Le Mistri Agadir. Excellence in Beauty.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
