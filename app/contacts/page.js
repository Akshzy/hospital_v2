"use client";
import React from 'react';
import { Calendar, Mail, MapPin, Phone } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';

export default function ContactsPage() {
  const { openBooking } = useBooking();

  return (
    <section style={{ maxWidth: '850px', margin: '40px auto', padding: '0 20px 60px 20px' }}>
      <h2 className="section-title">Get in Touch</h2>
      <p className="section-subtitle">Reach out to book treatments, consult with our researchers, or visit the center.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        {/* Contact Information Panel */}
        <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <h3 style={{ fontSize: '1.3rem', color: 'var(--color-text-light)', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '8px' }}>
            Contact Information
          </h3>
          
          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <MapPin size={22} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <h4 style={{ fontSize: '0.95rem', color: 'var(--color-text-light)' }}>Our Location</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: '1.5' }}>
                Trikkur Post Office, Mathikkunnu, Ponnukkara, Trikkur, Thrissur, Kerala - 680306
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <Phone size={22} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <h4 style={{ fontSize: '0.95rem', color: 'var(--color-text-light)' }}>Call Inquiries</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>+91 99477 67386 / 099477 67386</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <Mail size={22} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <h4 style={{ fontSize: '0.95rem', color: 'var(--color-text-light)' }}>Email Correspondence</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>info@sunethriayurveda.org</p>
            </div>
          </div>
        </div>

        {/* Working Hours and Location map panel */}
        <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{ fontSize: '1.3rem', color: 'var(--color-text-light)', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '8px' }}>
            Consultation Hours
          </h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
            <span style={{ color: 'var(--color-text-muted)' }}>Monday - Friday</span>
            <span style={{ color: 'var(--color-text-light)', fontWeight: '500' }}>08:00 AM - 06:00 PM</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
            <span style={{ color: 'var(--color-text-muted)' }}>Saturday</span>
            <span style={{ color: 'var(--color-text-light)', fontWeight: '500' }}>09:00 AM - 04:00 PM</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
            <span style={{ color: 'var(--color-text-muted)' }}>Sunday</span>
            <span style={{ color: 'var(--color-primary)', fontWeight: '600' }}>Emergency Only</span>
          </div>
          
          <div style={{ marginTop: '12px' }}>
            <button 
              className="btn-primary" 
              style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
              onClick={() => openBooking()}
            >
              <Calendar size={18} />
              Schedule a Visit
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
