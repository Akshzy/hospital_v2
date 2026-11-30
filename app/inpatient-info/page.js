"use client";
import React from 'react';
import Image from 'next/image';
import { useBooking } from '@/context/BookingContext';
import { Activity, Leaf, Compass, Users } from 'lucide-react';

const offers = [
  {
    icon: Activity,
    text: 'Daily therapies by trained therapists'
  },
  {
    icon: Leaf,
    text: 'Special Ayurvedic diet based on diagnosis'
  },
  {
    icon: Compass,
    text: 'Lifestyle alignment with dinacharya and ritucharya'
  },
  {
    icon: Users,
    text: 'Guidance for caregivers and parents'
  }
];

const guidelines = [
  'Admission Guidelines',
  'What to Bring',
  'Diet Rules & Timings',
  'Ashram Etiquette',
  'Discharge Process'
];

export default function InpatientInfoPage() {
  const { openBooking } = useBooking();

  return (
    <section style={{ maxWidth: '950px', margin: '20px auto 60px auto', padding: '0 20px' }}>
      
      {/* Cohesive Grand Canvas Wrapper */}
      <div className="glass-panel" style={{ padding: '48px', borderRadius: '28px', border: '1px solid var(--glass-border)' }}>
        
        {/* Header Block */}
        <div style={{ borderBottom: '1px solid rgba(89, 116, 95, 0.15)', paddingBottom: '32px', marginBottom: '40px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: '600', display: 'block', marginBottom: '8px' }}>
            🏡 Inpatient Guidelines
          </span>
          <h2 style={{ fontSize: '2.4rem', color: 'var(--color-text-light)', marginBottom: '12px', fontWeight: '700', fontFamily: 'var(--font-heading)' }}>
            Inpatient Info & Guidelines
          </h2>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--color-primary)', fontStyle: 'italic', marginBottom: '20px', fontWeight: '500' }}>
            A Healing Home, Not Just a Hospital Stay
          </h3>
          
          <p style={{ color: 'var(--color-text-light)', fontSize: '1.02rem', lineHeight: '1.75', margin: 0 }}>
            Our inpatient care is carefully designed to support deep healing. All guests are housed in independent rooms with sattvic food, customized therapies, and peaceful surroundings.
          </p>
        </div>

        {/* Info Layout Split */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '48px', marginBottom: '40px' }}>
          
          {/* Left Column: What We Offer */}
          <div>
            <h3 style={{ fontSize: '1.4rem', color: 'var(--color-text-light)', marginBottom: '24px', fontFamily: 'var(--font-heading)', fontWeight: '600' }}>
              What We Offer
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {offers.map((offer, idx) => {
                const IconComp = offer.icon;
                return (
                  <div key={idx} style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                    <div style={{ 
                      background: 'rgba(89, 116, 95, 0.1)', 
                      color: 'var(--color-primary)', 
                      borderRadius: '50%', 
                      width: '36px', 
                      height: '36px', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <IconComp size={18} />
                    </div>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.98rem', margin: 0, fontWeight: '500', lineHeight: '1.4' }}>
                      {offer.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Inpatient Guidelines */}
          <div>
            <h3 style={{ fontSize: '1.4rem', color: 'var(--color-text-light)', marginBottom: '24px', fontFamily: 'var(--font-heading)', fontWeight: '600' }}>
              Inpatient Guidelines
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {guidelines.map((guideline, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span style={{ 
                    color: 'var(--color-accent)', 
                    fontSize: '1rem',
                    lineHeight: '1',
                    display: 'inline-block',
                    marginTop: '-2px'
                  }}>
                    🔸
                  </span>
                  <span style={{ 
                    color: 'var(--color-text-light)', 
                    fontSize: '1.02rem', 
                    fontWeight: '600',
                    fontFamily: 'var(--font-heading)'
                  }}>
                    {guideline}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Campus Facilities & Play Areas Section */}
        <div style={{ borderTop: '1px solid rgba(89, 116, 95, 0.15)', paddingTop: '40px', marginTop: '40px' }}>
          <h3 style={{ fontSize: '1.4rem', color: 'var(--color-text-light)', marginBottom: '8px', fontFamily: 'var(--font-heading)', fontWeight: '600' }}>
            Campus Facilities & Play Areas
          </h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', marginBottom: '28px' }}>
            We provide dedicated spaces to ensure comfort, play, and reading opportunities for patients and families during their healing journey.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            
            {/* Facility 1: Playground */}
            <div className="glass-panel" style={{ overflow: 'hidden', padding: 0, border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
                <Image
                  src="/images/children_playground.jpg" 
                  alt="Children Play Park" 
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  className="facility-img"
                />
              </div>
              <div style={{ padding: '20px' }}>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--color-text-light)', marginBottom: '6px', fontWeight: '600' }}>
                  Children&apos;s Play Park
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-primary)', fontWeight: '600', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Outdoor Recreation (Under 12)
                </p>
                <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', lineHeight: '1.5', margin: 0 }}>
                  A playground model small park designed for children below 12 years of age, offering a safe, open-air environment surrounded by natural greenery to support sensory integration and physical play.
                </p>
              </div>
            </div>

            {/* Facility 2: Indoor Library & Play Area */}
            <div className="glass-panel" style={{ overflow: 'hidden', padding: 0, border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
                <Image
                  src="/images/play_area_library.jpg" 
                  alt="Indoor Play Area and Library" 
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  className="facility-img"
                />
              </div>
              <div style={{ padding: '20px' }}>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--color-text-light)', marginBottom: '6px', fontWeight: '600' }}>
                  Indoor Play Area & Library
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-primary)', fontWeight: '600', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Recreational Library & Lounge
                </p>
                <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', lineHeight: '1.5', margin: 0 }}>
                  A quiet indoor play area equipped with a small, curated library of reading materials for patients and caregivers to relax and read.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* CTA Inpatient Booking */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '48px', borderTop: '1px solid rgba(89, 116, 95, 0.15)', paddingTop: '40px' }}>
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
