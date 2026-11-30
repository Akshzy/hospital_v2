"use client";
import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Calendar, ChevronLeft, ChevronRight, Clock, DollarSign, X } from 'lucide-react';
import { treatments } from '@/lib/data';
import { useBooking } from '@/context/BookingContext';

export default function TreatmentCarousel() {
  const { openBooking } = useBooking();
  const [selectedTreatment, setSelectedTreatment] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const scrollerRef = useRef(null);
  const activeIndexRef = useRef(0);
  const directionRef = useRef(1); // 1 = forward, -1 = backward

  const scrollToIndex = useCallback((index) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const items = scroller.querySelectorAll('.entry');
    if (items.length > index) {
      const targetCard = items[index];
      const scrollerWidth = scroller.clientWidth;
      const cardWidth = targetCard.offsetWidth;
      const cardLeft = targetCard.offsetLeft;
      const targetScrollLeft = cardLeft - (scrollerWidth / 2) + (cardWidth / 2);

      scroller.scrollTo({ left: targetScrollLeft, behavior: 'smooth' });
      setActiveIndex(index);
    }
  }, []);

  // Keep the ref updated with the active state index
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  // Track active slide index on scroll/snap
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const items = scroller.querySelectorAll('.entry');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('js-snapped', entry.isIntersecting);
          if (entry.isIntersecting) {
            const index = Array.from(items).indexOf(entry.target);
            if (index !== -1) {
              setActiveIndex(index);
            }
          }
        });
      },
      {
        root: scroller,
        rootMargin: '0px -48%' // detect when card is centered
      }
    );

    items.forEach((item) => observer.observe(item));

    return () => {
      items.forEach((item) => observer.unobserve(item));
    };
  }, []);

  // Stable Auto-slide timer (every 4 seconds) with ping-pong (bounce) cycle
  useEffect(() => {
    if (isInteracting) return;

    const interval = setInterval(() => {
      const currIndex = activeIndexRef.current;
      const totalSlides = treatments.length;

      // Determine sliding direction
      let dir = directionRef.current;
      if (currIndex >= totalSlides - 1) {
        dir = -1;
        directionRef.current = -1;
      } else if (currIndex <= 0) {
        dir = 1;
        directionRef.current = 1;
      }

      const nextIndex = currIndex + dir;
      if (nextIndex >= 0 && nextIndex < totalSlides) {
        scrollToIndex(nextIndex);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [isInteracting, scrollToIndex]);

  return (
    <div className="scroller-container">
      {/* Navigation Arrows */}
      <button 
        className="arrow-btn left" 
        onClick={() => {
          setIsInteracting(true);
          const nextIndex = Math.max(0, activeIndex - 1);
          scrollToIndex(nextIndex);
        }}
        aria-label="Previous Therapy"
      >
        <ChevronLeft size={24} />
      </button>

      <button 
        className="arrow-btn right" 
        onClick={() => {
          setIsInteracting(true);
          const nextIndex = Math.min(treatments.length - 1, activeIndex + 1);
          scrollToIndex(nextIndex);
        }}
        aria-label="Next Therapy"
      >
        <ChevronRight size={24} />
      </button>

      <div 
        className="scroller" 
        ref={scrollerRef}
        onMouseEnter={() => setIsInteracting(true)}
        onMouseLeave={() => setIsInteracting(false)}
        onTouchStart={() => setIsInteracting(true)}
        onTouchEnd={() => setIsInteracting(false)}
      >
        {treatments.map((treatment, idx) => {
          const isCenter = idx === activeIndex;
          const isLeft = idx < activeIndex;
          const isRight = idx > activeIndex;
          let positionClass = '';
          if (isCenter) positionClass = 'js-snapped';
          else if (isLeft) positionClass = 'slide-left';
          else if (isRight) positionClass = 'slide-right';

          return (
            <div className={`entry ${positionClass}`} key={treatment.id}>
              <div className="treatment-card">
                <Image src={treatment.image} alt={treatment.title} width={600} height={400} sizes="(max-width: 768px) 85vw, 420px" />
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
          );
        })}
      </div>

      {/* Dot Indicators */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '24px' }}>
        {treatments.map((_, idx) => (
          <button
            key={idx}
            onClick={() => scrollToIndex(idx)}
            style={{
              width: activeIndex === idx ? '24px' : '8px',
              height: '8px',
              borderRadius: '4px',
              background: activeIndex === idx ? 'var(--color-primary)' : 'rgba(89, 116, 95, 0.25)',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            aria-label={`Go to slide ${idx + 1}`}
          />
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
              <Image
                src={selectedTreatment.image} 
                alt={selectedTreatment.title} 
                width={600}
                height={240}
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
