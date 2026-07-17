"use client";
import React from 'react';
import { usePathname } from 'next/navigation';
import { BookingProvider } from '@/context/BookingContext';
import Header from './Header';
import BookingModal from './BookingModal';

export default function ThemeWrapper({ children }) {
  const pathname = usePathname();

  // Determine background styling class
  const isStoneBg = ['/research', '/contacts'].some(path => pathname === path || pathname.startsWith(path + '/'));
  const bgClass = isStoneBg ? 'bg-stone' : 'bg-resort';

  return (
    <BookingProvider>
      <div className={`app-container ${bgClass}`}>
        {/* Atmospheric Volumetric Sunlight Flare */}
        <div className="sunlight-glow" />

        {/* Decorative Botanical Borders */}
        <div className="botanical-border border-top-left" />
        <div className="botanical-border border-top-right" />
        <div className="botanical-border border-bottom-left" />
        <div className="botanical-border border-bottom-right" />

        <Header />

        <main style={{ flex: 1, zIndex: 2 }}>
          {children}
        </main>

        <footer style={{ 
          borderTop: '1px solid var(--glass-border)', 
          padding: '30px 40px', 
          textAlign: 'center',
          background: 'rgba(4, 20, 17, 0.4)',
          zIndex: 5
        }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
            © {new Date().getFullYear()} Sunethri Ayurvedic Treatment & Research Center. All rights reserved. 
            Bridging ancient sciences with modern evidence-based clinical medicine.
          </p>
        </footer>

        <BookingModal />
      </div>
    </BookingProvider>
  );
}
