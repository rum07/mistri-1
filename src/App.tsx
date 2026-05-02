/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LanguageProvider } from './components/LanguageContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Booking from './components/Booking';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import OfflineStatus from './components/OfflineStatus';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <div className="min-h-screen bg-salon-black text-salon-cream">
          <Header />
          <main className="relative">
            <Hero />
            <Services />
            <Gallery />
            <Booking />
          </main>
          <Footer />
          <OfflineStatus />
        </div>
      </LanguageProvider>
    </ErrorBoundary>
  );
}

export default App;
