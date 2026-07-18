"use client";
import React from 'react';
import { Eye, Brain, Heart, Baby, ArrowRight } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';
import ExpandableText from '@/components/ExpandableText';

const departments = [
  {
    id: 'eye-care',
    icon: Eye,
    subtitle: 'Traditional Ophthalmology',
    title: 'Ayurvedic Eye Care (Netra Chikitsa)',
    desc: 'One of Sunethri’s key specialties, rooted in classical Kerala protocols — for degenerative eye conditions like Retinitis Pigmentosa, Macular Degeneration, Optic Atrophy, and more. Treatments include Tarpana, Putapaka, Nasyam, Lepa, internal medicines, and eye-friendly dietary support.'
  },
  {
    id: 'autism-support',
    icon: Brain,
    subtitle: 'Cognitive & Developmental Health',
    title: 'Autism & Neurodevelopmental Support',
    desc: 'A comprehensive program blending Ayurvedic treatments, sensory diet, music therapy, olfactory desensitization, gut care, and parental support. Sunethri has cared for over 5,000 children with autism — with a gentle, hope-centered, and non-invasive approach.'
  },
  {
    id: 'palliative-care',
    icon: Heart,
    subtitle: 'Pain Management & Comfort',
    title: 'Palliative and Chronic Care',
    desc: 'For patients with cancer, autoimmune conditions, fatigue syndromes, or long-term debility. Focus is placed on sleep, pain relief, digestion, mental calmness, and dignity of life. Classical research-based protocols are available.'
  },
  {
    id: 'womens-health',
    icon: Baby,
    subtitle: 'Gynaecology & Paediatrics',
    title: 'Women’s Health & Pediatric Care',
    desc: 'Classical therapeutic care addressing menstrual irregularities, infertility issues, pregnancy support, postnatal rejuvenation, and pediatric developmental delays in children.'
  }
];

export default function DepartmentsSection() {
  const { openBooking } = useBooking();

  return (
    <div className="departments-grid">
      {departments.map((dept) => {
        const IconComponent = dept.icon;
        return (
          <div className="department-card" key={dept.id}>
            <div className="dept-icon-wrapper">
              <IconComponent size={26} />
            </div>
            <span className="dept-subtitle">{dept.subtitle}</span>
            <h3 className="dept-title">{dept.title}</h3>
            <ExpandableText maxLines={3} style={{ marginBottom: '24px' }}>
              <p className="dept-desc" style={{ marginBottom: 0 }}>{dept.desc}</p>
            </ExpandableText>
            <button
              className="btn-primary"
              style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: '8px',
                width: 'fit-content',
                padding: '10px 24px',
                fontSize: '0.9rem'
              }}
              onClick={() => openBooking(dept.title)}
              id={`btn-dept-book-${dept.id}`}
            >
              Book Consultation <ArrowRight size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
