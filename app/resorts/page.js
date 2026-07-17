"use client";
import React from 'react';
import { useBooking } from '@/context/BookingContext';

export default function ResortsPage() {
  const { openBooking } = useBooking();

  return (
    <section style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px 60px 20px' }}>
      <h2 className="section-title">Sunethri Wellness & Retreat Resorts</h2>
      <p className="section-subtitle">A tranquil sanctuary nestled in lush greenery to accelerate your healing journey.</p>
      
      <div className="glass-panel" style={{ overflow: 'hidden', border: '1px solid var(--glass-border)' }}>
        <img 
          src="/images/herbs_mortar.png" 
          alt="Retreat Garden" 
          className="resort-hero-img"
          style={{ width: '100%', height: '360px', objectFit: 'cover' }}
        />
        <div style={{ padding: '32px' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '12px', color: 'var(--color-text-light)' }}>
            Immersive Eco-Retreat Experience
          </h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', marginBottom: '20px', lineHeight: '1.7' }}>
            Our research center is integrated into a bio-diverse botanical resort. Patients undergoing long-term panchakarma and rejuvenation treatments stay in organic cottages surrounded by streams, medicinal herb gardens, and yoga pavilions. We serve custom-tailored organic sattvic meals based strictly on your dosha diagnosis.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '24px' }}>
            <div style={{ padding: '16px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <h4 style={{ color: 'var(--color-primary)', fontSize: '1rem', marginBottom: '4px' }}>Medicinal Forest</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Over 500 species of therapeutic herbs grown on-site.</p>
            </div>
            <div style={{ padding: '16px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <h4 style={{ color: 'var(--color-primary)', fontSize: '1rem', marginBottom: '4px' }}>Organic Diet</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Customized nutrition plans designed by Ayurvedic doctors.</p>
            </div>
            <div style={{ padding: '16px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <h4 style={{ color: 'var(--color-primary)', fontSize: '1rem', marginBottom: '4px' }}>Yoga & Meditation</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Daily guided breathing and pranayama stress relief.</p>
            </div>
          </div>
          <button className="btn-primary" onClick={() => openBooking('Retreat Inquiry')}>Inquire About Retreat</button>
        </div>
      </div>
    </section>
  );
}
