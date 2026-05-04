/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './components/LanguageContext';
import { ThemeProvider } from './components/ThemeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Booking from './components/Booking';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import OfflineStatus from './components/OfflineStatus';
import ErrorBoundary from './components/ErrorBoundary';
import ChatBot from './components/ChatBot';
import AdminDashboard from './components/AdminDashboard';
import Payment from './components/Payment';
import BookingSuccess from './components/BookingSuccess';

function HomePage() {
  const [preselectedService, setPreselectedService] = React.useState<string | null>(null);

  return (
    <>
      <Header />
      <main className="relative">
        <Hero />
        <Services onBookNow={(service: string) => setPreselectedService(service)} />
        <Gallery />
        <Booking preselectedService={preselectedService} />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <ThemeProvider>
          <div className="min-h-screen">
            <ChatBot />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/payment" element={<Payment />} />
              <Route path="/booking-success" element={<BookingSuccess />} />
            </Routes>
            <OfflineStatus />
          </div>
        </ThemeProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}

export default App;
