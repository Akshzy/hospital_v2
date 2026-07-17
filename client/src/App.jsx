import React, { useState, useEffect } from 'react';
import { BookOpen, Calendar, Mail, MapPin, Phone, Search, Sparkles } from 'lucide-react';
import TreatmentCarousel from './components/TreatmentCarousel';
import BookingModal from './components/BookingModal';
import ResearchSection from './components/ResearchSection';

export default function App() {
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'research' | 'resorts' | 'contacts'
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  // Handle SPA routing and browser history syncing
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname.replace(/^\/|\/$/g, ''); // strip leading/trailing slashes
      if (['research', 'resorts', 'contacts'].includes(path)) {
        setActiveTab(path);
      } else {
        setActiveTab('home');
      }
    };

    // Run on startup
    handleLocationChange();

    // Listen to back/forward navigation
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const navigateTo = (tab) => {
    setActiveTab(tab);
    const path = tab === 'home' ? '/' : `/${tab}`;
    window.history.pushState(null, '', path);
  };

  const openBooking = (serviceName = '') => {
    setSelectedService(serviceName);
    setIsBookingOpen(true);
  };

  const closeBooking = () => {
    setIsBookingOpen(false);
    setSelectedService('');
  };

  const bgClass = (activeTab === 'home' || activeTab === 'resorts') ? 'bg-resort' : 'bg-stone';

  return (
    <div className={`app-container ${bgClass}`}>
      {/* Decorative Botanical Borders */}
      <div className="botanical-border border-top-left" />
      <div className="botanical-border border-top-right" />
      <div className="botanical-border border-bottom-left" />
      <div className="botanical-border border-bottom-right" />

      {/* Main Header / Navigation */}
      <header className="header">
        <div className="logo" onClick={() => navigateTo('home')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img src="/images/sunethri_logo.png" alt="Sunethri Logo" style={{ height: '42px', width: 'auto' }} />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--color-text-light)', letterSpacing: '-0.02em' }}>Sunethri</span>
            <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-primary)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Ayurveda</span>
          </div>
        </div>
        
        <nav className="nav glass-panel" style={{ padding: '6px 12px', borderRadius: '30px' }}>
          <button 
            className={`glass-nav-item ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => navigateTo('home')}
          >
            Home
          </button>
          <button 
            className={`glass-nav-item ${activeTab === 'research' ? 'active' : ''}`}
            onClick={() => navigateTo('research')}
          >
            Research
          </button>
          <button 
            className={`glass-nav-item ${activeTab === 'resorts' ? 'active' : ''}`}
            onClick={() => navigateTo('resorts')}
          >
            Resorts
          </button>
          <button 
            className={`glass-nav-item ${activeTab === 'contacts' ? 'active' : ''}`}
            onClick={() => navigateTo('contacts')}
          >
            Contacts
          </button>
        </nav>

        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <button 
            className="btn-primary" 
            style={{ padding: '8px 20px', fontSize: '0.9rem' }}
            onClick={() => openBooking()}
            id="btn-header-book"
          >
            Consult Now
          </button>
        </div>
      </header>

      {/* Page Content Rendering */}
      <main style={{ flex: 1, zIndex: 2 }}>
        {activeTab === 'home' && (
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
                  className="btn-more" 
                  style={{ padding: '12px 30px' }}
                  onClick={() => navigateTo('research')}
                >
                  Explore Research
                </button>
              </div>
            </section>

            {/* Treatment Cards Carousel */}
            <section style={{ margin: '40px 0' }}>
              <div style={{ textAlign: 'center', marginBottom: '10px' }}>
                <h2 style={{ fontSize: '2rem', color: 'var(--color-text-light)' }}>Specialized Therapies</h2>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
                  Scroll left or right to discover our traditional herbal healing sessions.
                </p>
              </div>
              <TreatmentCarousel openBooking={openBooking} />
            </section>
          </>
        )}

        {activeTab === 'research' && (
          <section style={{ padding: '40px 0' }}>
            <ResearchSection />
          </section>
        )}

        {activeTab === 'resorts' && (
          <section style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px 60px 20px' }}>
            <h2 className="section-title">Sunethri Wellness & Retreat Resorts</h2>
            <p className="section-subtitle">A tranquil sanctuary nestled in lush greenery to accelerate your healing journey.</p>
            
            <div className="glass-panel" style={{ overflow: 'hidden', border: '1px solid var(--glass-border)' }}>
              <img 
                src="/images/herbs_mortar.png" 
                alt="Retreat Garden" 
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
        )}

        {activeTab === 'contacts' && (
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
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                      Sunethri Ayurvedic Road, Wellness Valley, Kerala, Pin - 680562, India
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <Phone size={22} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <h4 style={{ fontSize: '0.95rem', color: 'var(--color-text-light)' }}>Call Inquiries</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>+91 487 234 5678 / +91 98765 43210</p>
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
        )}
      </main>

      {/* Footer */}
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

      {/* Appointment Booking Form Modal */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={closeBooking} 
        defaultService={selectedService} 
      />
    </div>
  );
}
