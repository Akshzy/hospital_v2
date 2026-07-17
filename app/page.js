"use client";
import React from 'react';
import Link from 'next/link';
import { useBooking } from '@/context/BookingContext';
import TreatmentCarousel from '@/components/TreatmentCarousel';

export default function Home() {
  const { openBooking } = useBooking();

  const scrollToTherapies = () => {
    const section = document.getElementById('therapies-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Welcome / Hero Banner */}
      <section className="hero">
        <span style={{ 
          fontSize: '0.85rem', 
          color: 'var(--color-accent)', 
          background: 'rgba(0, 174, 239, 0.08)', 
          padding: '6px 16px', 
          borderRadius: '20px',
          border: '1px solid rgba(0, 174, 239, 0.15)',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          marginBottom: '16px',
          fontWeight: '600'
        }}>
          🌲 Ayurvedic Treatment & Research Center
        </span>
        <h2>Healing in Harmony with Nature</h2>
        <p>
          Sunethri blends time-tested Ayurvedic remedies with advanced scientific clinical research. 
          Experience customized panchakarma detox, cognitive therapies, and holistic healing.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <button 
            className="btn-primary" 
            onClick={() => openBooking()}
            id="btn-hero-book"
          >
            Book Appointment
          </button>
          <button 
            className="btn-primary" 
            onClick={scrollToTherapies}
            style={{ padding: '12px 30px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            Explore Now ➜
          </button>
        </div>
      </section>

      {/* Treatment Cards Carousel */}
      <section id="therapies-section" style={{ margin: '40px 0' }}>
        <div style={{ textAlign: 'center', marginBottom: '10px' }}>
          <h2 style={{ fontSize: '2rem', color: 'var(--color-text-light)' }}>Specialized Therapies</h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
            Scroll left or right to discover our traditional herbal healing sessions.
          </p>
        </div>
        <TreatmentCarousel />
      </section>
    </>
  );
}
