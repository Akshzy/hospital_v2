"use client";
import React from 'react';
import { Star } from 'lucide-react';

const googleReviews = [
  {
    id: 1,
    name: "Aravind R. (Parent)",
    category: "Autism Support",
    stars: 5,
    date: "2 weeks ago",
    text: "Our search for support for our son brought us to Sunethri. The SuPrA protocol has made a profound difference. The sensory diet, classical herbs, and music therapy have helped him settle down and communicate. Vaidya Prasad and Vaidya Sheniya are incredibly gentle and expert."
  },
  {
    id: 2,
    name: "Madhavan K. N.",
    category: "Ayurvedic Eye Care",
    stars: 5,
    date: "1 month ago",
    text: "I underwent Netra Chikitsa (Tarpana and Netra Dhara) at Sunethri for degenerative retinal issues. The care was absolute, classical, and evidence-guided. My visual fields have stabilized significantly. Highly recommend their ocular department."
  },
  {
    id: 3,
    name: "Dr. Elizabeth Thomas",
    category: "Inpatient Care",
    stars: 5,
    date: "3 weeks ago",
    text: "The inpatient stay in Thrissur is a sanctuary of peace. From the custom Sattvic food to the daily therapies by traditional therapists, everything is aligned for deep healing. The doctors focus on clinical reasoning rather than generic packages. Truly ethical medicine."
  }
];

export default function ReviewsSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      
      {/* Reviews Section Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <span style={{ fontSize: '0.85rem', color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: '600', display: 'block', marginBottom: '8px' }}>
            ⭐ Patient Stories
          </span>
          <h2 style={{ fontSize: '2.2rem', color: 'var(--color-text-light)', fontWeight: '700', fontFamily: 'var(--font-heading)', margin: 0 }}>
            Google Reviews & Testimonials
          </h2>
        </div>
        
        {/* Google Badge Summary */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '12px', 
          background: 'rgba(89, 116, 95, 0.08)',
          border: '1px solid rgba(89, 116, 95, 0.15)',
          padding: '10px 18px', 
          borderRadius: '16px' 
        }}>
          <div style={{ fontSize: '1.4rem', fontWeight: '700', color: 'var(--color-text-light)', lineHeight: '1' }}>
            4.8
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <div style={{ display: 'flex', color: '#ffb300' }}>
              {[...Array(5)].map((_, i) => <Star key={i} size={13} fill="#ffb300" stroke="none" />)}
            </div>
            <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', fontWeight: '600' }}>
              Based on 72 Google Reviews
            </span>
          </div>
        </div>
      </div>

      {/* Grid of Google Reviews */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        {googleReviews.map((review, index) => (
          <div 
            key={review.id} 
            className="glass-panel google-review-card" 
            style={{ 
              padding: '24px', 
              border: '1px solid var(--glass-border)', 
              display: 'flex', 
              flexDirection: 'column', 
              justifyContent: 'space-between',
              animationDelay: `${index * 150}ms`
            }}
          >
            {/* Card Top: Stars and Google Logo Indicator */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div className="review-stars" style={{ display: 'flex', color: '#ffb300', gap: '3px' }}>
                {[...Array(review.stars)].map((_, i) => <Star key={i} size={15} fill="#ffb300" stroke="none" style={{ transitionDelay: `${i * 30}ms` }} />)}
              </div>
              <span style={{ 
                fontSize: '0.72rem', 
                color: 'rgba(89, 116, 95, 0.7)', 
                fontWeight: '700', 
                background: 'rgba(89, 116, 95, 0.08)',
                padding: '2px 8px',
                borderRadius: '8px',
                letterSpacing: '0.05em',
                textTransform: 'uppercase'
              }}>
                Google
              </span>
            </div>

            {/* Card Body: Quote */}
            <p style={{ 
              fontSize: '0.92rem', 
              color: 'var(--color-text-muted)', 
              lineHeight: '1.65', 
              marginBottom: '20px', 
              flex: '1',
              fontStyle: 'italic'
            }}>
              &ldquo;{review.text}&rdquo;
            </p>

            {/* Card Footer: Name and Category */}
            <div style={{ borderTop: '1px solid rgba(89, 116, 95, 0.1)', paddingTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ fontSize: '0.95rem', color: 'var(--color-text-light)', margin: '0 0 2px 0', fontWeight: '600' }}>
                  {review.name}
                </h4>
                <span style={{ fontSize: '0.78rem', color: 'var(--color-primary)', fontWeight: '600' }}>
                  {review.category}
                </span>
              </div>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', fontWeight: '500' }}>
                {review.date}
              </span>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
