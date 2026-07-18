"use client";
import React, { useState } from 'react';
import { useBooking } from '@/context/BookingContext';
import { Activity, Leaf, Compass, Users, ChevronDown, ChevronUp } from 'lucide-react';

const offers = [
  {
    icon: Activity,
    title: 'Daily Therapies',
    desc: 'Personalized treatments administered by highly trained and experienced traditional therapists.'
  },
  {
    icon: Leaf,
    title: 'Ayurvedic Diet',
    desc: 'Freshly prepared vegetarian organic Sattvic food tailored specifically to your diagnostic profile.'
  },
  {
    icon: Compass,
    title: 'Lifestyle Alignment',
    desc: 'Structured daily routine following Dinacharya (daily regimen) and Ritucharya (seasonal regimen) cycles.'
  },
  {
    icon: Users,
    title: 'Caregiver Support',
    desc: 'Comprehensive guidance and educational counseling for caregivers, parents, and family members.'
  }
];

const guidelines = [
  {
    id: 'admission',
    title: 'Admission Guidelines',
    icon: '📋',
    content: 'Inpatient admissions are structured based on prior clinical assessment. Standard therapeutic stays range from 14 to 28 days for full Panchakarma detox programs. Prior online registration and booking confirmation are mandatory before check-in.'
  },
  {
    id: 'bring',
    title: 'What to Bring',
    icon: '👜',
    content: 'Please bring loose, comfortable cotton clothing, personal hygiene items, valid medical reports, prescriptions, and any ongoing medications. Woolen clothing is recommended during cooler winter months.'
  },
  {
    id: 'diet',
    title: 'Diet Rules & Timings',
    icon: '🍲',
    content: 'Freshly prepared vegetarian organic Sattvic food is served, tailored to your diagnostic needs. Food timings are strictly observed: Breakfast (7:30 AM), Lunch (12:30 PM), and Dinner (6:30 PM). Bringing outside food, snacks, or non-herbal beverages is strictly prohibited.'
  },
  {
    id: 'etiquette',
    title: 'Ashram Etiquette',
    icon: '🧘',
    content: 'Guests are requested to maintain a quiet, meditative, and peaceful atmosphere. Quiet hours start at 9:00 PM. Tobacco, alcohol, and non-prescribed recreational substances are strictly prohibited. Caregivers are encouraged to participate in dinacharya sessions.'
  },
  {
    id: 'discharge',
    title: 'Discharge Process',
    icon: '🤝',
    content: 'Post-treatment discharge includes a comprehensive final consultation with Vaidya Prasad or Vaidya Sheniya Varma, a detailed home-care prescription, dietary instructions, and a follow-up consultation schedule.'
  }
];

export default function InpatientInfoPage() {
  const { openBooking } = useBooking();
  const [openGuideline, setOpenGuideline] = useState(null);

  const toggleGuideline = (id) => {
    setOpenGuideline(openGuideline === id ? null : id);
  };

  return (
    <section style={{ maxWidth: '1000px', margin: '20px auto 60px auto', padding: '0 20px' }}>
      
      {/* Grand Canvas Wrapper */}
      <div className="glass-panel" style={{ padding: '48px', borderRadius: '28px', border: '1px solid var(--glass-border)' }}>
        
        {/* Header Block */}
        <div style={{ borderBottom: '1px solid rgba(89, 116, 95, 0.15)', paddingBottom: '32px', marginBottom: '40px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: '600', display: 'block', marginBottom: '8px' }}>
            🏡 Inpatient Registry & Care
          </span>
          <h2 style={{ fontSize: '2.4rem', color: 'var(--color-text-light)', marginBottom: '12px', fontWeight: '700', fontFamily: 'var(--font-heading)' }}>
            Inpatient Info & Guidelines
          </h2>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--color-primary)', fontStyle: 'italic', marginBottom: '20px', fontWeight: '500' }}>
            A Healing Home, Not Just a Hospital Stay
          </h3>
          
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1.02rem', lineHeight: '1.75', margin: 0 }}>
            Our inpatient care is carefully designed to support deep healing. All guests are housed in independent rooms with sattvic food, customized therapies, and peaceful surroundings.
          </p>
        </div>

        {/* What We Offer Grid */}
        <div style={{ marginBottom: '48px' }}>
          <h3 style={{ fontSize: '1.4rem', color: 'var(--color-text-light)', marginBottom: '24px', fontFamily: 'var(--font-heading)', fontWeight: '600' }}>
            What We Offer
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
            {offers.map((offer, idx) => {
              const IconComp = offer.icon;
              return (
                <div 
                  key={idx} 
                  style={{ 
                    padding: '24px', 
                    background: 'rgba(89, 116, 95, 0.03)', 
                    borderRadius: '16px', 
                    border: '1px solid rgba(89, 116, 95, 0.1)',
                    transition: 'all 0.3s ease'
                  }}
                  className="inpatient-offer-card"
                >
                  <div style={{ color: 'var(--color-primary)', marginBottom: '16px' }}>
                    <IconComp size={28} />
                  </div>
                  <h4 style={{ color: 'var(--color-text-light)', fontSize: '1.05rem', marginBottom: '8px', fontWeight: '600' }}>
                    {offer.title}
                  </h4>
                  <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', lineHeight: '1.5', margin: 0 }}>
                    {offer.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Guidelines Interactive Accordion */}
        <div style={{ borderTop: '1px solid rgba(89, 116, 95, 0.15)', paddingTop: '40px', marginBottom: '40px' }}>
          <h3 style={{ fontSize: '1.4rem', color: 'var(--color-text-light)', marginBottom: '20px', fontFamily: 'var(--font-heading)', fontWeight: '600' }}>
            Admission & Ashram Guidelines
          </h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', marginBottom: '24px' }}>
            Please click any guideline below to expand and read the details.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {guidelines.map((guideline) => {
              const isOpen = openGuideline === guideline.id;
              return (
                <div 
                  key={guideline.id}
                  style={{ 
                    borderRadius: '16px', 
                    border: isOpen ? '1px solid var(--color-primary)' : '1px solid var(--glass-border)',
                    background: isOpen ? 'rgba(244, 241, 233, 0.5)' : 'rgba(244, 241, 233, 0.15)',
                    overflow: 'hidden',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  <div 
                    onClick={() => toggleGuideline(guideline.id)}
                    style={{ 
                      padding: '20px 24px', 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center', 
                      cursor: 'pointer',
                      userSelect: 'none'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <span style={{ fontSize: '1.2rem' }}>{guideline.icon}</span>
                      <span style={{ 
                        fontSize: '1.05rem', 
                        color: 'var(--color-text-light)', 
                        fontWeight: '600',
                        fontFamily: 'var(--font-heading)'
                      }}>
                        {guideline.title}
                      </span>
                    </div>
                    <div>
                      {isOpen ? (
                        <ChevronUp size={18} style={{ color: 'var(--color-primary)' }} />
                      ) : (
                        <ChevronDown size={18} style={{ color: 'var(--color-text-muted)' }} />
                      )}
                    </div>
                  </div>

                  {isOpen && (
                    <div 
                      style={{ 
                        padding: '0 24px 24px 58px', 
                        color: 'var(--color-text-muted)', 
                        fontSize: '0.95rem', 
                        lineHeight: '1.65',
                        animation: 'fadeIn 0.3s ease'
                      }}
                    >
                      {guideline.content}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Inpatient Booking */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '48px' }}>
          <button 
            className="btn-primary" 
            style={{ padding: '14px 40px', fontSize: '1rem' }}
            onClick={() => openBooking('Inpatient Admission Inquiry')}
          >
            Inquire About Inpatient Care
          </button>
        </div>

      </div>

    </section>
  );
}
