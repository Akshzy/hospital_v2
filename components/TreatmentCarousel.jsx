"use client";
import React, { useEffect, useRef, useState } from 'react';
import { Calendar, Clock, DollarSign, X } from 'lucide-react';
import { treatments } from '@/lib/data';
import { useBooking } from '@/context/BookingContext';

export default function TreatmentCarousel() {
  const { openBooking } = useBooking();
  const [selectedTreatment, setSelectedTreatment] = useState(null);
  const scrollerRef = useRef(null);

  // IntersectionObserver Fallback for snapping detection (Firefox/Safari support)
  useEffect(() => {
    // Check if browser natively supports CSS scroll-driven animations and scroll-state container queries
    const supportsScrollDriven = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
    const supportsScrollState = CSS.supports('container-type', 'scroll-state');

    // If both are supported natively in CSS, we don't need the JS fallback
    if (supportsScrollDriven && supportsScrollState) {
      return;
    }

    const scroller = scrollerRef.current;
    if (!scroller) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('js-snapped', entry.isIntersecting);
        });
      },
      {
        root: scroller,
        // Card is considered centered (snapped) when inside the center 2% of the scroller area
        rootMargin: '0px -48%'
      }
    );

    const items = scroller.querySelectorAll('.entry');
    items.forEach((item) => observer.observe(item));

    return () => {
      items.forEach((item) => observer.unobserve(item));
    };
  }, []);

  return (
    <div className="scroller-container">
      <div className="scroller" ref={scrollerRef}>
        {treatments.map((treatment) => (
          <div className="entry" key={treatment.id}>
            <div className="treatment-card">
              <img src={treatment.image} alt={treatment.title} />
              <div className="subtitle">{treatment.subtitle}</div>
              <h3>{treatment.title}</h3>
              <p>{treatment.description}</p>
              <button
                className="btn-more"
                onClick={() => setSelectedTreatment(treatment)}
                id={`btn-read-${treatment.id}`}
              >
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Details Lightbox / Pop-Up */}
      {selectedTreatment && (
        <div className="modal-overlay open" onClick={() => setSelectedTreatment(null)}>
          <div 
            className="modal-content glass-panel" 
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '600px', border: '1px solid var(--glass-border)' }}
          >
            <div style={{ position: 'relative' }}>
              <img 
                src={selectedTreatment.image} 
                alt={selectedTreatment.title} 
                style={{ width: '100%', height: '240px', objectFit: 'cover' }}
              />
              <button 
                onClick={() => setSelectedTreatment(null)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: 'rgba(0, 0, 0, 0.6)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  cursor: 'pointer'
                }}
              >
                <X size={18} />
              </button>
            </div>
            
            <div className="modal-body" style={{ background: 'var(--color-bg-dark)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-primary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {selectedTreatment.subtitle}
                  </span>
                  <h3 style={{ fontSize: '1.8rem', marginTop: '2px', color: 'var(--color-text-light)' }}>
                    {selectedTreatment.title}
                  </h3>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                    <Clock size={14} style={{ color: 'var(--color-primary)' }} />
                    <span>{selectedTreatment.duration}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '2px', fontSize: '1.1rem', color: 'var(--color-primary)', fontWeight: '600' }}>
                    <DollarSign size={16} />
                    <span>{selectedTreatment.price.replace('$', '')}</span>
                  </div>
                </div>
              </div>

              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', marginBottom: '24px', lineHeight: '1.6' }}>
                {selectedTreatment.description}
              </p>

              <div style={{ marginBottom: '28px' }}>
                <h4 style={{ color: 'var(--color-text-light)', fontSize: '1.05rem', marginBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '6px' }}>
                  Therapy Benefits
                </h4>
                <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
                  {selectedTreatment.benefits.map((benefit, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '8px' }}>
                      <span style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>✓</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  className="btn-primary" 
                  style={{ flex: 1 }}
                  onClick={() => {
                    setSelectedTreatment(null);
                    openBooking(selectedTreatment.title);
                  }}
                  id={`btn-modal-book-${selectedTreatment.id}`}
                >
                  Book Session
                </button>
                <button 
                  className="btn-more" 
                  onClick={() => setSelectedTreatment(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
