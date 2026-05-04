import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { motion } from 'motion/react';
import { Calendar, Trash2, User, Phone, Mail, Clock, ShieldCheck, LogOut, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BookingData {
  id: string;
  name: string;
  email: string;
  phone: string;
  services: string[];
  date: string;
  time: string;
  created_at: string;
}

const AdminDashboard = () => {
  const [bookings, setBookings] = useState<BookingData[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Simple hardcoded admin check for this demo
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
      setError(null);
    } else {
      setError('Invalid password');
    }
  };

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .order('date', { ascending: true })
        .order('time', { ascending: true });

      if (error) throw error;
      setBookings(data || []);
    } catch (err) {
      console.error('Error fetching bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchBookings();
    }
  }, [isAuthenticated]);

  const deleteBooking = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this booking?')) return;

    try {
      const { error } = await supabase
        .from('bookings')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setBookings(bookings.filter(b => b.id !== id));
    } catch (err) {
      console.error('Error deleting booking:', err);
      alert('Failed to delete booking');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-salon-dark p-6">
        <div className="max-w-md w-full bg-salon-black border border-white/5 p-12 rounded-sm shadow-2xl">
          <div className="text-center mb-10">
            <Link to="/" className="inline-flex items-center gap-2 text-[10px] text-salon-cream/30 hover:text-gold uppercase tracking-[0.3em] mb-8 transition-colors">
              <ChevronLeft size={12} /> Back to Salon
            </Link>
            <ShieldCheck className="mx-auto text-gold mb-6" size={48} strokeWidth={1} />
            <h2 className="text-3xl font-serif italic text-salon-cream mb-2">Admin Portal</h2>
            <p className="text-[10px] text-gold uppercase tracking-[0.3em]">Access restricted</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-widest text-salon-cream/40 font-bold">Admin Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-b border-white/10 py-3 text-salon-cream outline-none focus:border-gold transition-colors"
                placeholder="Enter password..."
              />
              {error && <p className="text-red-500 text-[10px] uppercase tracking-widest mt-2">{error}</p>}
            </div>
            <button 
              type="submit"
              className="w-full bg-gold text-salon-black py-4 font-bold uppercase tracking-widest text-[10px] hover:bg-salon-cream transition-colors"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-salon-dark text-salon-cream">
      {/* Header */}
      <header className="bg-salon-black border-b border-white/5 py-8 px-12 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-12">
            <div>
              <h1 className="text-3xl font-serif italic leading-none">Management</h1>
              <p className="text-[9px] text-gold uppercase tracking-[0.4em] mt-2">Booking Dashboard</p>
            </div>
            <nav className="hidden md:flex gap-8">
              <Link to="/" className="text-[10px] uppercase tracking-widest text-salon-cream/40 hover:text-gold transition-colors">Go to site</Link>
            </nav>
          </div>
          <button 
            onClick={() => setIsAuthenticated(false)}
            className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-salon-cream/40 hover:text-red-400 transition-colors"
          >
            <LogOut size={14} /> Exit
          </button>
        </div>
      </header>

      <main className="p-8 md:p-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h2 className="text-xl font-serif text-salon-cream mb-1">Active Bookings</h2>
            <p className="text-sm text-salon-cream/40 font-light italic">Managing {bookings.length} reservations</p>
          </div>
          <button 
            onClick={fetchBookings}
            className="text-[10px] uppercase tracking-widest text-gold border border-gold/20 px-6 py-2 hover:bg-gold/5 transition-colors"
          >
            Refresh Data
          </button>
        </div>

        {loading ? (
          <div className="py-32 text-center">
            <div className="w-8 h-8 border-2 border-gold/20 border-t-gold rounded-full animate-spin mx-auto mb-4" />
            <p className="text-[10px] uppercase tracking-widest text-gold/40">Syncing with server...</p>
          </div>
        ) : (
          <div className="bg-salon-black border border-white/5 rounded-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5 bg-white/[0.02]">
                    <th className="px-8 py-6 text-[10px] uppercase tracking-widest text-salon-cream/30 font-bold">Client</th>
                    <th className="px-8 py-6 text-[10px] uppercase tracking-widest text-salon-cream/30 font-bold">Contact</th>
                    <th className="px-8 py-6 text-[10px] uppercase tracking-widest text-salon-cream/30 font-bold">Services</th>
                    <th className="px-8 py-6 text-[10px] uppercase tracking-widest text-salon-cream/30 font-bold">Date & Time</th>
                    <th className="px-8 py-6 text-[10px] uppercase tracking-widest text-salon-cream/30 font-bold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {bookings.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-8 py-20 text-center text-salon-cream/30 italic font-light">
                        No bookings found in the database.
                      </td>
                    </tr>
                  ) : (
                    bookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-white/[0.01] transition-colors group">
                        <td className="px-8 py-8">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                              <User size={18} strokeWidth={1.5} />
                            </div>
                            <div>
                              <p className="text-sm font-serif italic text-salon-cream">{booking.name}</p>
                              <p className="text-[9px] text-salon-cream/30 uppercase tracking-widest mt-1">Ref: {booking.id.slice(0, 8)}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-8">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-salon-cream/60 text-xs">
                              <Mail size={12} className="text-gold/40" /> {booking.email}
                            </div>
                            <div className="flex items-center gap-2 text-salon-cream/60 text-xs">
                              <Phone size={12} className="text-gold/40" /> {booking.phone}
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-8">
                          <div className="flex flex-wrap gap-2">
                            {booking.services.map((s, i) => (
                              <span key={i} className="px-3 py-1 bg-white/5 border border-white/5 text-[9px] uppercase tracking-widest text-salon-cream/60 rounded-full">
                                {s}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-8 py-8">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-salon-cream/80 text-xs font-serif italic">
                              <Calendar size={14} className="text-gold/60" /> {booking.date}
                            </div>
                            <div className="flex items-center gap-2 text-accent text-xs font-serif italic">
                              <Clock size={14} className="text-gold/60" /> {booking.time}
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-8">
                          <button 
                            onClick={() => deleteBooking(booking.id)}
                            className="p-3 text-salon-cream/20 hover:text-red-400 hover:bg-red-400/5 rounded-full transition-all"
                            title="Delete Booking"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="px-8 py-4 bg-white/[0.02] border-t border-white/5 flex justify-between items-center text-[10px] text-salon-cream/30 uppercase tracking-widest">
              <span>Total: {bookings.length} reservations</span>
              <span>Last updated: {new Date().toLocaleTimeString()}</span>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
