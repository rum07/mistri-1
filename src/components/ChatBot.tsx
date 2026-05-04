import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { useLanguage } from './LanguageContext';

const ChatBot = () => {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: language === 'fr' ? 'Bonjour ! Comment puis-je vous aider aujourd\'hui ?' : 'مرحباً! كيف يمكنني مساعدتك اليوم؟' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: (process as any).env.GEMINI_API_KEY });
      
      const systemPrompt = `You are a helpful customer support assistant for 'My Mistri' beauty salon located in Agadir, Morocco. 
      Address: Agadir - L'irac à côté de Barid Bank, Agadir.
      Phone: +212 528 123 456
      Hours: Monday to Saturday, 10:00 AM to 9:00 PM. Sunday is Closed.
      Services:
      - Coiffure & Style: 200 DH
      - Soins du Visage: 300 DH
      - Massage Relaxant: 400 DH
      - Manucure & Pédicure: 150 DH
      Professionalism: Polite, elegant, and helpful. 
      Language: Answer in the language the user speaks (French or Arabic).
      Keep responses concise and focused on the salon services and bookings.
      If someone asks to book, tell them they can use the "Booking" section on the website.`;

      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        },
        history: messages.map(m => ({
          role: m.role === 'bot' ? 'model' : 'user',
          parts: [{ text: m.text }],
        })),
      });

      const result = await chat.sendMessage({ message: userMessage });
      const botText = result.text || (language === 'fr' ? "Désolé, je n'ai pas pu traiter votre demande." : "عذراً، لم أتمكن من معالجة طلبك.");

      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
    } catch (error: any) {
      console.error('ChatBot Error:', error);
      let errorMsg = language === 'fr' ? "Désolé, une erreur est survenue." : "عذراً، حدث خطأ ما.";
      
      if (error?.message?.includes('429') || error?.message?.includes('rate limit')) {
        errorMsg = language === 'fr' 
          ? "Le service est temporairement saturé. Veuillez patienter une minute." 
          : "الخدمة مشغولة حالياً بكثرة الطلبات. يرجى الانتظار دقيقة والمحاولة ثانية.";
      }
      
      setMessages(prev => [...prev, { role: 'bot', text: errorMsg }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="w-80 md:w-96 bg-salon-black border border-salon-line rounded-lg shadow-2xl overflow-hidden mb-4 flex flex-col h-[500px]"
          >
            {/* Header */}
            <div className="bg-gold p-4 flex justify-between items-center text-salon-black">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-current" />
                <span className="font-serif font-bold tracking-tight uppercase text-sm">Assistant My Mistri</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="opacity-60 hover:opacity-100 transition-opacity">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 bg-salon-black/40"
            >
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-lg text-xs leading-relaxed ${
                    m.role === 'user' 
                      ? 'bg-gold text-salon-black font-medium rounded-tr-none' 
                      : 'bg-salon-line text-salon-cream border border-salon-line rounded-tl-none'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-salon-line text-salon-cream border border-salon-line p-3 rounded-lg rounded-tl-none">
                    <Loader2 size={14} className="animate-spin" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-salon-line bg-salon-black/60">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={language === 'fr' ? 'Votre message...' : 'رسالتك...'}
                  className="w-full bg-salon-line border border-salon-line rounded-full py-2 pl-4 pr-10 text-xs text-salon-cream focus:outline-none focus:border-gold transition-colors"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="absolute right-2 text-gold hover:text-salon-cream transition-colors disabled:opacity-50"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gold text-salon-black p-4 rounded-full shadow-lg flex items-center justify-center hover:bg-salon-cream transition-colors group"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        {!isOpen && (
          <span className="absolute right-full mr-4 bg-gold text-salon-black px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block">
            {language === 'fr' ? 'Besoin d\'aide ?' : 'هل تحتاج مساعدة؟'}
          </span>
        )}
      </motion.button>
    </div>
  );
};

export default ChatBot;
