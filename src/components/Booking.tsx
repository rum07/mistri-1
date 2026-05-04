import React, { useState, useEffect } from 'react';
import { useLanguage } from './LanguageContext';
import { motion } from 'motion/react';
import { Calendar, Clock, User, Mail, Phone, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const Booking = ({ preselectedService }: { preselectedService?: string | null }) => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: '+212',
    phone: '',
    services: [] as string[],
    date: '',
    time: ''
  });

  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({
        ...prev,
        services: prev.services.includes(preselectedService) 
          ? prev.services 
          : [preselectedService] // Using an array with just this service, or we could append if desired. 
                                 // Usually pre-selecting means replacing or adding. Let's replace for clarity.
      }));
    }
  }, [preselectedService]);

  const countries = [
    { name: language === 'fr' ? 'Maroc' : 'المغرب', code: '+212', flag: '🇲🇦' },
    { name: language === 'fr' ? 'France' : 'فرنسا', code: '+33', flag: '🇫🇷' },
    { name: language === 'fr' ? 'Espagne' : 'إسبانيا', code: '+34', flag: '🇪🇸' },
    { name: language === 'fr' ? 'Belgique' : 'بلجيكا', code: '+32', flag: '🇧🇪' },
    { name: language === 'fr' ? 'Suisse' : 'سويسرا', code: '+41', flag: '🇨🇭' },
    { name: language === 'fr' ? 'Italie' : 'إيطاليا', code: '+39', flag: '🇮🇹' },
    { name: language === 'fr' ? 'Allemagne' : 'ألمانيا', code: '+49', flag: '🇩🇪' },
    { name: language === 'fr' ? 'Royaume-Uni' : 'المملكة المتحدة', code: '+44', flag: '🇬🇧' },
    { name: language === 'fr' ? 'Portugal' : 'البرتغال', code: '+351', flag: '🇵🇹' },
    { name: language === 'fr' ? 'Pays-Bas' : 'هولندا', code: '+31', flag: '🇳🇱' },
    { name: language === 'fr' ? 'Algérie' : 'الجزائر', code: '+213', flag: '🇩🇿' },
    { name: language === 'fr' ? 'Tunisie' : 'تونس', code: '+216', flag: '🇹🇳' },
    { name: language === 'fr' ? 'Égypte' : 'مصر', code: '+20', flag: '🇪🇬' },
    { name: language === 'fr' ? 'Libye' : 'ليبيا', code: '+218', flag: '🇱🇾' },
    { name: language === 'fr' ? 'Mauritanie' : 'موريتانيا', code: '+222', flag: '🇲🇷' },
  ];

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

  const fetchBookingsForDate = async (date: string) => {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('time')
        .eq('date', date);
      
      if (error) throw error;
      setBookedTimes(data?.map(b => b.time) || []);
    } catch (err) {
      console.error('Error fetching bookings:', err);
    }
  };

  useEffect(() => {
    if (formData.date) {
      fetchBookingsForDate(formData.date);
    }
  }, [formData.date]);

  const handleDateChange = (date: string) => {
    const selectedDate = new Date(date);
    const day = selectedDate.getDay(); 
    
    if (day === 0) {
      setError(language === 'fr' ? 'Désolé, nous sommes fermés le dimanche.' : 'عذراً، نحن مغلقون يوم الأحد.');
      setFormData(prev => ({ ...prev, date: '', time: '' }));
      return;
    }
    setError(null);
    setFormData(prev => ({ ...prev, date, time: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.services.length === 0) {
      setError(language === 'fr' ? 'Veuillez sélectionner au moins un service.' : 'يرجى اختيار خدمة واحدة على الأقل.');
      return;
    }

    if (!formData.date || !formData.time) {
      setError(language === 'fr' ? 'Veuillez sélectionner une date et une heure.' : 'يرجى اختيار التاريخ والوقت.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const { data: existing } = await supabase
        .from('bookings')
        .select('id')
        .eq('date', formData.date)
        .eq('time', formData.time)
        .single();
      
      if (existing) {
        setError(language === 'fr' ? 'Désolé, ce créneau vient d\'être réservé.' : 'عذراً، لقد تم حجز هذا الموعد للتو.');
        fetchBookingsForDate(formData.date);
        setIsSubmitting(false);
        return;
      }

      const { error: insertError } = await supabase
        .from('bookings')
        .insert([{
          name: formData.name,
          email: formData.email,
          phone: `${formData.countryCode} ${formData.phone}`,
          services: formData.services,
          date: formData.date,
          time: formData.time
        }]);

      if (insertError) throw insertError;
      
      navigate('/payment', { state: { bookingData: { ...formData, phone: `${formData.countryCode} ${formData.phone}` } } });
    } catch (err) {
      console.error('Supabase error:', err);
      setError(language === 'fr' ? 'Une erreur est survenue lors de la réservation.' : 'حدث خطأ أثناء محاولة الحجز.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  const services = [
    t.services.hair.title,
    t.services.facial.title,
    t.services.massage.title,
    t.services.nails.title
  ];

  return (
    <section id="booking" className="py-32 px-4 sm:px-8 md:px-12 bg-salon-dark">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
        <div>
          <h2 className="text-5xl md:text-7xl font-serif mb-12 italic leading-tight text-salon-cream">{t.booking.title}</h2>
          <p className="text-lg text-salon-cream/50 font-light leading-relaxed max-w-md italic mb-12">
            {t.booking.subtitle}
          </p>
          
          <div className="space-y-12 mb-16">
            <div className="bg-salon-black/40 p-8 border border-salon-line rounded-sm">
               <h4 className="text-[10px] font-bold text-gold uppercase tracking-[0.3em] mb-6">{language === 'fr' ? 'Horaires d\'Ouverture' : 'ساعات العمل'}</h4>
               <ul className="space-y-4">
                  <li className="flex justify-between items-center text-sm italic py-2 border-b border-salon-line">
                     <span className="text-salon-cream/60">{language === 'fr' ? 'Lundi - Samedi' : 'الاثنين - السبت'}</span>
                     <span className="text-salon-cream font-serif">10:00 - 21:00</span>
                  </li>
                  <li className="flex justify-between items-center text-sm italic py-2">
                     <span className="text-salon-cream/60">{language === 'fr' ? 'Dimanche' : 'الأحد'}</span>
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
          className="bg-salon-black p-6 sm:p-10 md:p-16 shadow-2xl border border-salon-line rounded-sm w-full"
        >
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
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-salon-cream/30 block tracking-widest">{t.booking.name}</label>
                <input 
                required
                type="text" 
                className="w-full border-b border-salon-line py-3 focus:border-gold outline-none transition-all text-lg font-light bg-transparent text-salon-cream"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-salon-cream/30 block font-sans tracking-widest">{t.booking.email}</label>
                  <input 
                  required
                  type="email" 
                  className="w-full border-b border-salon-line py-3 focus:border-gold outline-none transition-all text-lg font-light bg-transparent text-salon-cream"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-salon-cream/30 block font-sans tracking-widest">{t.booking.phone}</label>
                  <div className="flex gap-4 border-b border-salon-line focus-within:border-gold transition-all duration-300">
                    <select
                      className="bg-transparent text-salon-cream text-sm py-3 outline-none cursor-pointer border-none"
                      value={formData.countryCode}
                      onChange={(e) => setFormData({...formData, countryCode: e.target.value})}
                    >
                      {countries.map((c) => (
                        <option key={c.code} value={c.code} className="bg-salon-black text-salon-cream">
                          {c.flag} {c.code}
                        </option>
                      ))}
                    </select>
                    <input 
                    required
                    type="tel" 
                    className="flex-grow py-3 outline-none bg-transparent text-salon-cream text-lg font-light"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value.replace(/[^0-9]/g, '')})}
                    placeholder="0600000000"
                  />
                  </div>
              </div>
            </div>

            <div className="space-y-6">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-salon-cream/30 block font-sans tracking-widest">{t.booking.service}</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map(s => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleService(s)}
                    className={`flex items-center justify-between px-4 py-4 border rounded-sm transition-all duration-300 ${
                      formData.services.includes(s) 
                        ? 'border-gold bg-gold/10 text-gold shadow-sm shadow-gold/20' 
                        : 'border-salon-line text-salon-cream/30 hover:border-salon-line/20'
                    }`}
                  >
                    <span className="text-[10px] font-bold uppercase tracking-widest">{s}</span>
                    {formData.services.includes(s) && <CheckCircle2 size={14} className="text-gold" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <div className="space-y-4">
                  <label htmlFor="booking-date" className="text-[10px] font-black uppercase tracking-[0.2em] text-salon-cream/30 block font-sans tracking-widest">
                    {t.booking.date} 
                    <span className="text-gold/60 ml-2 lowercase tracking-normal italic">
                      ({language === 'fr' ? 'Fermé le dimanche' : 'مغلق يوم الأحد'})
                    </span>
                  </label>
                  <div 
                  className={`relative cursor-pointer border-b ${formData.date && new Date(formData.date).getDay() === 0 ? 'border-red-500' : 'border-salon-line'} py-3 transition-all`}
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
                    <Calendar className={`absolute right-0 rtl:right-auto rtl:left-0 bottom-3 ${formData.date && new Date(formData.date).getDay() === 0 ? 'text-red-500' : 'text-gold/40'} pointer-events-none`} size={16} />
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
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-salon-cream/30 block font-sans tracking-widest">{t.booking.time}</label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '20:30'].map((slot) => {
                      const isBooked = bookedTimes.includes(slot);
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={isBooked || !formData.date}
                          onClick={() => setFormData(prev => ({ ...prev, time: slot }))}
                          className={`py-2 text-[10px] border transition-all ${
                            formData.time === slot 
                              ? 'bg-gold border-gold text-salon-black font-bold' 
                              : isBooked
                                ? 'border-salon-line text-salon-cream/10 bg-salon-line/5 cursor-not-allowed line-through'
                                : !formData.date
                                  ? 'border-salon-line text-salon-cream/10 cursor-not-allowed'
                                  : 'border-salon-line text-salon-cream hover:border-gold/50'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                  <input type="hidden" required value={formData.time} />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gold text-salon-black py-6 font-bold uppercase tracking-widest text-[10px] hover:scale-[1.01] active:scale-[0.99] transition-all duration-500 rounded-sm mt-8 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-gold/20"
            >
              {isSubmitting ? (language === 'fr' ? 'Traitement...' : 'جاري المعالجة...') : t.booking.submit}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Booking;
