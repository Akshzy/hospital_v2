"use client";
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useBooking } from '@/context/BookingContext';
import DepartmentsSection from '@/components/DepartmentsSection';
import ReviewsSection from '@/components/ReviewsSection';
import ExpandableText from '@/components/ExpandableText';
import { Heart, BookOpen, Home as HomeIcon, Users } from 'lucide-react';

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
          Ayurvedic Treatment & Research Center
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
            <Image src="/images/sunethri_building.jpg" alt="Sunethri Ayurvedashram Building" width={700} height={700} sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
          <div className="about-collage-img secondary">
            <Image src="/images/sunethri_building_wide.jpg" alt="Ayurvedic Ashram Sanctuary Wide View" width={700} height={450} sizes="(max-width: 768px) 80vw, 35vw" />
          </div>
        </div>
        <div className="about-content">
          <h2 className="about-title">🌿 About Us</h2>
          <h3 className="about-subheading">Where Healing is Rooted in Truth, Care, and Tradition</h3>
          <ExpandableText maxLines={6}>
            <p className="about-text" style={{ marginBottom: '12px' }}>
              Sunethri Ayurvedashram and Research Centre (SARC) is a classical Ayurveda healing center founded in 2006 by Vaidya M. Prasad and Vaidya Sheniya Varma. Nestled in the serene village of Mathikkunnu near the ancient Trikkur Mahadeva Cave Temple, Sunethri is more than a hospital — it is a sacred space for transformative living.
            </p>
            <p className="about-text" style={{ marginBottom: '12px' }}>
              From a humble beginning in a rented space, Sunethri has grown into a full-fledged Ayurvedic ashram offering personalized treatments, immersive inpatient care, and compassionate attention for those in need — especially children with autism, individuals with chronic eye diseases, and patients undergoing palliative care.
            </p>
            <p className="about-text" style={{ marginBottom: 0 }}>
              Here, Ayurveda is practiced not as a label, but as a lived experience — rooted in yukti, dravya, and samskara — and guided by a vision of ethical, patient-first healing. Our practice emphasizes lifestyle changes, mind-body balance, sattvic food, music therapy, and spiritual anchoring.
            </p>
          </ExpandableText>
        </div>
      </section>

      {/* Departments Section */}
      <section id="departments-section" style={{ margin: '60px 0' }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '2.2rem', color: 'var(--color-text-light)' }}>Departments</h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.98rem', maxWidth: '600px', margin: '0 auto' }}>
            Explore our specialized classical healing departments guided by clinical research and traditional expertise.
          </p>
        </div>
        <DepartmentsSection />
      </section>

      {/* Google Reviews Section */}
      <section id="reviews-section" style={{ margin: '80px 0' }}>
        <ReviewsSection />
      </section>

      {/* Support Us / Sunethri Foundation Section */}
      <section id="support-section" style={{ margin: '80px 0 40px 0' }}>
        <div className="glass-panel" style={{ padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>

            {/* Left Side Info */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: '600', display: 'block', marginBottom: '8px' }}>
                Sunethri Foundation
              </span>
              <h2 style={{ fontSize: '2.2rem', color: 'var(--color-text-light)', marginBottom: '8px', fontWeight: '700', fontFamily: 'var(--font-heading)' }}>
                Support Our Mission
              </h2>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--color-primary)', fontStyle: 'italic', marginBottom: '20px', fontWeight: '500', lineHeight: '1.4' }}>
                Join Hands in Healing. Your Support Changes Lives.
              </h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.98rem', lineHeight: '1.7', marginBottom: '24px' }}>
                Sunethri Foundation enables us to extend treatment for those who can’t afford it — especially children with special needs and palliative care patients.
              </p>

              <div style={{
                background: 'rgba(89, 116, 95, 0.05)',
                borderLeft: '4px solid var(--color-primary)',
                padding: '14px 20px',
                borderRadius: '0 12px 12px 0'
              }}>
                <p style={{ color: 'var(--color-text-light)', fontSize: '0.92rem', margin: 0, fontWeight: '500' }}>
                  All donations are eligible for tax exemption under Section 80G.
                </p>
              </div>
            </div>

            {/* Right Side Grid of Support Ways */}
            <div>
              <h4 style={{ fontSize: '1.05rem', color: 'var(--color-text-light)', marginBottom: '20px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Ways to Support
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
                {[
                  { icon: Heart, text: 'Sponsor a child’s therapy for a month' },
                  { icon: BookOpen, text: 'Donate to our research and training fund' },
                  { icon: HomeIcon, text: 'Provide accommodation or diet support' },
                  { icon: Users, text: 'Offer volunteer service (medical or non-medical)' }
                ].map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <div key={idx} style={{
                      display: 'flex',
                      gap: '14px',
                      alignItems: 'center',
                      padding: '16px',
                      background: 'rgba(255, 255, 255, 0.02)',
                      borderRadius: '12px',
                      border: '1px solid rgba(255,255,255,0.04)'
                    }}>
                      <div style={{
                        background: 'rgba(89, 116, 95, 0.1)',
                        color: 'var(--color-primary)',
                        borderRadius: '50%',
                        width: '32px',
                        height: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        <IconComp size={16} />
                      </div>
                      <span style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', fontWeight: '500' }}>
                        {item.text}
                      </span>
                    </div>
                  );
                })}
              </div>

              <button
                className="btn-primary"
                onClick={() => openBooking('Support & Foundation Inquiry')}
                style={{ width: '100%', marginTop: '24px', padding: '12px 0', fontSize: '0.95rem' }}
              >
                Inquire to Contribute
              </button>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
