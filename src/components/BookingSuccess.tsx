import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, Calendar, Clock, MapPin, Phone, ChevronRight, Sparkles, Home } from 'lucide-react';

const BookingSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state?.bookingData;

  if (!bookingData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-salon-dark p-6 text-center">
        <div>
           <Link to="/" className="text-gold uppercase tracking-widest text-xs">Retour à l'accueil</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-salon-dark text-salon-cream py-20 px-6 flex flex-col items-center">
      <div className="max-w-2xl w-full text-center">
        {/* Animated Check */}
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="w-24 h-24 bg-gold rounded-full flex items-center justify-center mx-auto mb-12 shadow-2xl shadow-gold/20"
        >
          <Check size={48} className="text-salon-black" strokeWidth={3} />
        </motion.div>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.3 }}
        >
          <h1 className="text-5xl font-serif italic mb-6">Merci pour votre confiance</h1>
          <p className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-12">Réservation Confirmée</p>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.5 }}
           className="bg-salon-black border border-salon-line p-12 rounded-sm text-left relative overflow-hidden"
        >
          {/* Subtle background decoration */}
          <Sparkles className="absolute -top-4 -right-4 text-gold/5 w-32 h-32 rotate-12" />

          <h3 className="text-[10px] uppercase tracking-[0.3em] text-gold/60 font-bold mb-10 border-b border-salon-line pb-6">Détails du rendez-vous</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <Calendar className="text-gold mt-1" size={18} strokeWidth={1.5} />
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-salon-cream/30 mb-1">Date</p>
                  <p className="text-lg font-serif italic">{bookingData.date}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Clock className="text-gold mt-1" size={18} strokeWidth={1.5} />
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-salon-cream/30 mb-1">Heure</p>
                  <p className="text-lg font-serif italic">{bookingData.time}</p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <MapPin className="text-gold mt-1" size={18} strokeWidth={1.5} />
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-salon-cream/30 mb-1">Lieu</p>
                  <p className="text-sm font-serif italic leading-relaxed">My Mistri Agadir,<br />Avenue Mohamed V</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="text-gold mt-1" size={18} strokeWidth={1.5} />
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-salon-cream/30 mb-1">Contact</p>
                  <p className="text-sm font-serif italic">{bookingData.phone}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-10 border-t border-salon-line">
            <p className="text-xs text-salon-cream/40 italic font-light mb-8">
              Un e-mail de confirmation vient de vous être envoyé. Nous avons hâte de vous accueillir pour votre séance de bien-être.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate('/')}
                className="flex-1 bg-gold text-salon-black py-4 font-bold uppercase tracking-widest text-[10px] hover:bg-salon-cream transition-all flex items-center justify-center gap-3"
              >
                <Home size={14} /> Retour à l'accueil
              </button>
              <button 
                onClick={() => navigate('/')} // In a real app we might reset booking state
                className="flex-1 border border-salon-line text-salon-cream py-4 font-bold uppercase tracking-widest text-[10px] hover:bg-salon-line/5 transition-all flex items-center justify-center gap-3"
              >
                <ChevronRight size={14} /> Réserver un autre soin
              </button>
            </div>
          </div>
        </motion.div>
        
        <p className="mt-12 text-[10px] text-salon-cream/20 uppercase tracking-[0.4em]">My Mistri Agadir — Excellence & Prestige</p>
      </div>
    </div>
  );
};

export default BookingSuccess;
