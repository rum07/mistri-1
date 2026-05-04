import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CreditCard, Lock, ChevronLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useLanguage } from './LanguageContext';

const Payment = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state?.bookingData;

  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [name, setName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!bookingData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-salon-dark p-6">
        <div className="text-center">
          <p className="text-salon-cream/60 mb-8 font-light italic">Aucune donnée de réservation trouvée.</p>
          <button onClick={() => navigate('/')} className="text-gold uppercase tracking-[0.2em] text-[10px] font-bold">Retour à l'accueil</button>
        </div>
      </div>
    );
  }

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      navigate('/booking-success', { state: { bookingData } });
    }, 2500);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  return (
    <div className="min-h-screen bg-salon-dark text-salon-cream flex items-center justify-center p-6 py-20">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* Left Column: Summary */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-10"
        >
          <div>
            <button 
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-salon-cream/40 hover:text-gold transition-colors mb-12"
            >
              <ChevronLeft size={14} /> Retour à la réservation
            </button>
            <h1 className="text-4xl font-serif italic mb-6">Finaliser mon paiement</h1>
            <p className="text-sm text-salon-cream/60 font-light italic leading-relaxed">
              Veuillez compléter vos informations de paiement pour confirmer définitivement votre rendez-vous chez My Mistri.
            </p>
          </div>

          <div className="bg-salon-black border border-white/5 p-10 rounded-sm">
            <h3 className="text-[10px] uppercase tracking-[0.3em] text-gold font-bold mb-8">Récapitulatif de la séance</h3>
            <div className="space-y-6">
              {bookingData.services.map((service: string, idx: number) => (
                <div key={idx} className="flex justify-between items-center text-sm">
                  <span className="text-salon-cream/80 italic font-light">{service}</span>
                  <span className="text-salon-cream/40 text-[10px] uppercase tracking-widest">Inclus</span>
                </div>
              ))}
              <div className="h-[1px] bg-white/5 my-6" />
              <div className="flex justify-between items-center">
                <span className="text-salon-cream text-xs uppercase tracking-widest">Total à régler</span>
                <span className="text-2xl font-serif text-gold">Sur place</span>
              </div>
              <p className="text-[9px] text-salon-cream/30 uppercase tracking-[0.2em] mt-2">Aucun prélèvement ne sera effectué maintenant.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-salon-cream/40 text-[10px] tracking-widest uppercase">
            <ShieldCheck size={20} className="text-gold/40" /> Paiement Sécurisé SSL par My Mistri
          </div>
        </motion.div>

        {/* Right Column: Card Form */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-salon-black border border-white/5 p-12 rounded-sm shadow-2xl relative overflow-hidden"
        >
          {isProcessing && (
            <div className="absolute inset-0 bg-salon-black/90 backdrop-blur-md z-50 flex flex-col items-center justify-center p-12 text-center">
              <div className="w-12 h-12 border-2 border-gold/20 border-t-gold rounded-full animate-spin mb-8" />
              <h2 className="text-xl font-serif italic mb-4">Traitement sécurisé en cours...</h2>
              <p className="text-[10px] uppercase tracking-widest text-gold/60">Veuillez ne pas quitter cette page</p>
            </div>
          )}

          <div className="flex justify-between items-center mb-12">
            <CreditCard className="text-gold" size={32} strokeWidth={1} />
            <div className="flex gap-2">
              <div className="w-10 h-6 bg-white/5 rounded-sm border border-white/5" />
              <div className="w-10 h-6 bg-white/5 rounded-sm border border-white/5" />
              <div className="w-10 h-6 bg-white/5 rounded-sm border border-white/5" />
            </div>
          </div>

          <form onSubmit={handlePayment} className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-widest text-salon-cream/40 font-bold block">Nom sur la carte</label>
              <input 
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent border-b border-white/10 py-3 text-sm text-salon-cream outline-none focus:border-gold transition-colors placeholder:text-white/5"
                placeholder="Ex: Sarah Benjelloun"
              />
            </div>

            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-widest text-salon-cream/40 font-bold block">Numéro de carte</label>
              <div className="relative">
                <input 
                  required
                  type="text"
                  maxLength={19}
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  className="w-full bg-transparent border-b border-white/10 py-3 text-sm text-salon-cream outline-none focus:border-gold transition-colors font-mono tracking-widest placeholder:text-white/5"
                  placeholder="0000 0000 0000 0000"
                />
                <Lock className="absolute right-0 top-3 text-white/10" size={14} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest text-salon-cream/40 font-bold block">Expiration</label>
                <input 
                  required
                  type="text"
                  maxLength={5}
                  value={expiry}
                  onChange={(e) => {
                    let v = e.target.value;
                    // Add slash automatically after 2 digits if adding characters
                    if (v.length === 2 && expiry.length === 1 && !v.includes('/')) {
                      v = v + '/';
                    }
                    // Only allow digits and slash, limit to 5 characters
                    const clean = v.replace(/[^0-9/]/g, '').slice(0, 5);
                    setExpiry(clean);
                  }}
                  className="w-full bg-transparent border-b border-white/10 py-3 text-sm text-salon-cream outline-none focus:border-gold transition-colors placeholder:text-white/5"
                  placeholder="MM/YY"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest text-salon-cream/40 font-bold block">CVC</label>
                <input 
                  required
                  type="password"
                  maxLength={3}
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value.replace(/[^0-9]/g, ''))}
                  className="w-full bg-transparent border-b border-white/10 py-3 text-sm text-salon-cream outline-none focus:border-gold transition-colors placeholder:text-white/5"
                  placeholder="***"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-gold text-salon-black py-5 font-bold uppercase tracking-widest text-[10px] hover:bg-salon-cream transition-all flex items-center justify-center gap-3 shadow-lg shadow-gold/10 mt-12"
            >
              <CheckCircle2 size={14} /> Confirmer mon rendez-vous
            </button>
          </form>

          <p className="text-[9px] text-center text-salon-cream/20 uppercase tracking-widest mt-10">
            Transaction protégée par un cryptage AES-256 bits
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Payment;
