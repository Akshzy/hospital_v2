"use client";
import React from 'react';
import Link from 'next/link';
import { useBooking } from '@/context/BookingContext';
import DepartmentsSection from '@/components/DepartmentsSection';

export default function Home() {
  const { openBooking } = useBooking();

  const scrollToDepartments = () => {
    const section = document.getElementById('departments-section');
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
            onClick={scrollToDepartments}
            style={{ padding: '12px 30px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            Explore Now ➜
          </button>
        </div>
      </section>

      {/* About Us Section */}
      <section className="about-grid">
        <div className="about-image-collage">
          <div className="about-collage-img primary">
            <img src="/images/sunethri_building.jpg" alt="Sunethri Ayurvedashram Building" />
          </div>
          <div className="about-collage-img secondary">
            <img src="/images/sunethri_building_wide.jpg" alt="Ayurvedic Ashram Sanctuary Wide View" />
          </div>
        </div>
        <div className="about-content">
          <span className="about-badge">🌿 About Us</span>
          <h2 className="about-heading">Where Healing is Rooted in Truth, Care, and Tradition</h2>
          <p className="about-text">
            Sunethri Ayurvedashram and Research Centre (SARC) is a classical Ayurveda healing center founded in 2006 by Vaidya M. Prasad and Vaidya Sheniya Varma. Nestled in the serene village of Mathikkunnu near the ancient Trikkur Mahadeva Cave Temple, Sunethri is more than a hospital — it is a sacred space for transformative living.
          </p>
          <p className="about-text">
            From a humble beginning in a rented space, Sunethri has grown into a full-fledged Ayurvedic ashram offering personalized treatments, immersive inpatient care, and compassionate attention for those in need — especially children with autism, individuals with chronic eye diseases, and patients undergoing palliative care.
          </p>
          <p className="about-text">
            Here, Ayurveda is practiced not as a label, but as a lived experience — rooted in yukti, dravya, and samskara — and guided by a vision of ethical, patient-first healing. Our practice emphasizes lifestyle changes, mind-body balance, sattvic food, music therapy, and spiritual anchoring.
          </p>
        </div>
      </section>

      {/* Departments Section */}
      <section id="departments-section" style={{ margin: '60px 0' }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '2.2rem', color: 'var(--color-text-light)' }}>👁️ Departments</h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.98rem', maxWidth: '600px', margin: '0 auto' }}>
            Explore our specialized classical healing departments guided by clinical research and traditional expertise.
          </p>
        </div>
        <DepartmentsSection />
      </section>
    </>
  );
}
