import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { motion } from 'motion/react';
import { Calendar, Clock, User, Mail, Phone, CheckCircle2 } from 'lucide-react';

const Booking = () => {
  const { t, language } = useLanguage();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    services: [] as string[],
    date: '',
    time: ''
  });

  const [error, setError] = useState<string | null>(null);

  const toggleService = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
    if (formData.services.length === 0) setError(null);
  };

  const handleDateChange = (date: string) => {
    const selectedDate = new Date(date);
    const day = selectedDate.getDay(); // 0 is Sunday, 1 is Monday ... 6 is Saturday
    
    if (day === 6) {
      setError(language === 'fr' ? 'Désolé, nous sommes fermés le samedi.' : 'عذراً، نحن مغلقون يوم السبت.');
      setFormData(prev => ({ ...prev, date: '' }));
      return;
    }
    setError(null);
    setFormData(prev => ({ ...prev, date }));
  };

  const handleTimeChange = (time: string) => {
    const [hours] = time.split(':').map(Number);
    if (hours < 15 || hours >= 22) {
      setError(language === 'fr' ? 'Veuillez choisir une heure entre 15h00 et 22h00.' : 'يرجى اختيار وقت بين 3 عصراً و 10 مساءً.');
      setFormData(prev => ({ ...prev, time: '' }));
      return;
    }
    setError(null);
    setFormData(prev => ({ ...prev, time }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.services.length === 0) {
      setError(language === 'fr' ? 'Veuillez sélectionner au moins un service.' : 'يرجى اختيار خدمة واحدة على الأقل.');
      return;
    }
    setError(null);
    setTimeout(() => {
      setIsSubmitted(true);
    }, 800);
  };

  const today = new Date().toISOString().split('T')[0];

  const services = [
    t.services.hair.title,
    t.services.facial.title,
    t.services.massage.title,
    t.services.nails.title
  ];

  return (
    <section id="booking" className="py-32 px-8 md:px-12 bg-salon-dark">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
        <div>
          <h2 className="text-5xl md:text-7xl font-serif mb-12 italic leading-tight text-salon-cream">{t.booking.title}</h2>
          <p className="text-lg text-salon-cream/50 font-light leading-relaxed max-w-md italic mb-12">
            {t.booking.subtitle}
          </p>
          
          <div className="space-y-12 mb-16">
            <div className="bg-salon-black/40 p-8 border border-white/5 rounded-sm">
               <h4 className="text-[10px] font-bold text-gold uppercase tracking-[0.3em] mb-6">{language === 'fr' ? 'Horaires d\'Ouverture' : 'ساعات العمل'}</h4>
               <ul className="space-y-4">
                  <li className="flex justify-between items-center text-sm italic py-2 border-b border-white/5">
                     <span className="text-salon-cream/60">{language === 'fr' ? 'Dimanche - Vendredi' : 'الأحد - الجمعة'}</span>
                     <span className="text-salon-cream font-serif">15:00 - 22:00</span>
                  </li>
                  <li className="flex justify-between items-center text-sm italic py-2">
                     <span className="text-salon-cream/60">{language === 'fr' ? 'Samedi' : 'السبت'}</span>
                     <span className="text-gold font-bold uppercase tracking-widest text-[10px]">{language === 'fr' ? 'Fermé' : 'مغلق'}</span>
                  </li>
               </ul>
            </div>

            <div className="flex gap-8 items-start">
               <span className="text-[10px] font-bold text-gold uppercase tracking-widest mt-1">01.</span>
               <div>
                  <h4 className="text-lg font-serif mb-2 italic text-salon-cream">Expertise</h4>
                  <p className="text-sm text-salon-cream/40 leading-relaxed">Des praticiens formés aux dernières techniques parisiennes.</p>
               </div>
            </div>
            <div className="flex gap-8 items-start">
               <span className="text-[10px] font-bold text-gold uppercase tracking-widest mt-1">02.</span>
               <div>
                  <h4 className="text-lg font-serif mb-2 italic text-salon-cream">Bien-être</h4>
                  <p className="text-sm text-salon-cream/40 leading-relaxed">Un environnement calme et raffiné pour une détente totale.</p>
               </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-salon-black p-10 md:p-16 shadow-2xl border border-white/5 rounded-sm"
        >
          {isSubmitted ? (
            <div className="flex flex-col items-center py-4">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mb-8"
              >
                <CheckCircle2 size={40} className="text-gold" />
              </motion.div>
              
              <h3 className="text-3xl font-serif italic mb-2 text-salon-cream">{t.booking.success}</h3>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold mb-12">{t.booking.details}</p>

              <div className="w-full space-y-6 text-left rtl:text-right border-t border-white/5 pt-10 mb-12">
                <div className="flex justify-between items-baseline border-b border-white/5 pb-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-salon-cream/30">{t.booking.service}</span>
                  <div className="flex flex-wrap gap-2 justify-end">
                    {formData.services.map(s => (
                      <span key={s} className="text-sm font-serif italic text-salon-cream">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-baseline border-b border-white/5 pb-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-salon-cream/30">{t.booking.date}</span>
                  <span className="text-sm font-serif italic text-salon-cream">{formData.date}</span>
                </div>
                <div className="flex justify-between items-baseline border-b border-white/5 pb-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-salon-cream/30">{t.booking.time}</span>
                  <span className="text-sm font-serif italic text-salon-cream">{formData.time}</span>
                </div>
              </div>

              <button 
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ name: '', email: '', phone: '', services: [], date: '', time: '' });
                }}
                className="text-[10px] font-bold uppercase tracking-widest text-salon-cream/30 hover:text-gold transition-colors"
                id="reset-booking-btn"
              >
                {t.booking.reset}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-10 text-left rtl:text-right">
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-sm mb-6 flex items-center gap-3"
                  id="booking-error"
                >
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                  {error}
                </motion.div>
              )}
              <div className="space-y-4">
                 <label className="text-[10px] font-black uppercase tracking-[0.2em] text-salon-cream/30 block">{t.booking.name}</label>
                 <input 
                  required
                  type="text" 
                  className="w-full border-b border-white/10 py-3 focus:border-gold outline-none transition-all text-lg font-light bg-transparent text-salon-cream"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-4">
                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-salon-cream/30 block font-sans">{t.booking.email}</label>
                   <input 
                    required
                    type="email" 
                    className="w-full border-b border-white/10 py-3 focus:border-gold outline-none transition-all text-lg font-light bg-transparent text-salon-cream"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div className="space-y-4">
                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-salon-cream/30 block font-sans">{t.booking.phone}</label>
                   <input 
                    required
                    type="tel" 
                    className="w-full border-b border-white/10 py-3 focus:border-gold outline-none transition-all text-lg font-light bg-transparent text-salon-cream"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-6">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-salon-cream/30 block font-sans">{t.booking.service}</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services.map(s => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => toggleService(s)}
                      className={`flex items-center justify-between px-4 py-4 border rounded-sm transition-all duration-300 ${
                        formData.services.includes(s) 
                          ? 'border-gold bg-gold/10 text-gold' 
                          : 'border-white/5 text-salon-cream/30 hover:border-white/10'
                      }`}
                    >
                      <span className="text-[10px] font-bold uppercase tracking-widest">{s}</span>
                      {formData.services.includes(s) && <CheckCircle2 size={14} className="text-gold" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-4">
                   <label htmlFor="booking-date" className="text-[10px] font-black uppercase tracking-[0.2em] text-salon-cream/30 block font-sans">
                     {t.booking.date} 
                     <span className="text-gold/60 ml-2 lowercase tracking-normal italic">
                       ({language === 'fr' ? 'Fermé le samedi' : 'مغلق يوم السبت'})
                     </span>
                   </label>
                   <div 
                    className={`relative cursor-pointer border-b ${formData.date && new Date(formData.date).getDay() === 6 ? 'border-red-500' : 'border-white/10'} py-3 transition-all`}
                    onClick={(e) => {
                      const input = e.currentTarget.querySelector('input');
                      if (input) {
                        try {
                          (input as any).showPicker();
                        } catch {
                          input.focus();
                        }
                      }
                    }}
                    >
                     <Calendar className={`absolute right-0 rtl:right-auto rtl:left-0 bottom-3 ${formData.date && new Date(formData.date).getDay() === 6 ? 'text-red-500' : 'text-gold/40'} pointer-events-none`} size={16} />
                     <input 
                      required
                      id="booking-date"
                      type="date" 
                      min={today}
                      aria-label={t.booking.date}
                      className="w-full outline-none transition-all text-sm uppercase bg-transparent text-salon-cream pr-8 rtl:pr-0 rtl:pl-8 cursor-pointer"
                      value={formData.date}
                      onChange={(e) => handleDateChange(e.target.value)}
                    />
                   </div>
                </div>

                <div className="space-y-4">
                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-salon-cream/30 block font-sans">{t.booking.time}</label>
                   <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                     {['15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '21:30'].map((slot) => (
                       <button
                         key={slot}
                         type="button"
                         onClick={() => setFormData(prev => ({ ...prev, time: slot }))}
                         className={`py-2 text-[10px] border transition-all ${
                           formData.time === slot 
                             ? 'bg-gold border-gold text-salon-black font-bold' 
                             : 'border-white/10 text-salon-cream hover:border-gold/50'
                         }`}
                       >
                         {slot}
                       </button>
                     ))}
                   </div>
                   <input type="hidden" required value={formData.time} />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-gold text-salon-black py-6 font-bold uppercase tracking-widest text-[10px] hover:bg-salon-cream transition-all duration-500 rounded-sm mt-8"
              >
                {t.booking.submit}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Booking;
