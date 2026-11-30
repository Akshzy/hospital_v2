"use client";
import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, X } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';

export default function BookingModal() {
  const { isOpen, serviceName, closeBooking } = useBooking();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    department: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const department = formData.department || serviceName || 'General Ayurveda';
      const subject = `Consultation request: ${department}`;
      const body = [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Phone: ${formData.phone}`,
        `Preferred date: ${formData.date}`,
        `Specialty / therapy: ${department}`,
        '',
        'Notes:',
        formData.notes || 'None provided'
      ].join('\n');

      window.location.href = `mailto:info@sunethriayurveda.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('success');
    } catch (err) {
      console.error('Unable to prepare booking email:', err);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') closeBooking();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [closeBooking]);

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} onClick={closeBooking} role="presentation">
      <div 
        className="modal-content glass-panel" 
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        style={{ border: '1px solid rgba(255,255,255,0.2)' }}
      >
        <div 
          className="modal-header" 
          style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            padding: '24px 32px 16px 32px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            background: 'rgba(255, 255, 255, 0.03)'
          }}
        >
          <h3 id="booking-title" style={{ fontSize: '1.4rem', color: 'var(--color-text-light)' }}>
            Schedule Consultation
          </h3>
          <button 
            onClick={closeBooking}
            aria-label="Close booking form"
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--color-text-muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-body" style={{ background: 'var(--color-bg-dark)', color: 'var(--color-text-light)' }}>
          {status === 'success' ? (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <CheckCircle2 size={64} style={{ color: 'var(--color-primary)', marginBottom: '16px' }} />
              <h4 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Booking Email Prepared</h4>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', marginBottom: '24px' }}>
                Your email app should now be open with the consultation details filled in. Review the message and send it to complete your request.
              </p>
              <button className="btn-primary" onClick={closeBooking}>Done</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {status === 'error' && (
                <div style={{ 
                  background: 'rgba(255, 107, 107, 0.15)', 
                  border: '1px solid #ff6b6b', 
                  color: '#ff6b6b', 
                  padding: '12px', 
                  borderRadius: '8px', 
                  fontSize: '0.9rem', 
                  marginBottom: '20px'
                }}>
                  We could not open your email app. Please email info@sunethriayurveda.org or call +91 99477 67386.
                </div>
              )}

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '6px' }}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Sunethri Patient"
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    background: 'rgba(244, 241, 233, 0.85)',
                    border: '1px solid var(--glass-border)',
                    color: 'var(--color-text-light)',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
                />
              </div>

              <div className="form-row">
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '6px' }}>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      background: 'rgba(244, 241, 233, 0.85)',
                      border: '1px solid var(--glass-border)',
                      color: 'var(--color-text-light)',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '6px' }}>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      background: 'rgba(244, 241, 233, 0.85)',
                      border: '1px solid var(--glass-border)',
                      color: 'var(--color-text-light)',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div className="form-row">
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '6px' }}>Preferred Date</label>
                  <input
                    type="date"
                    name="date"
                    required
                  min={new Date().toISOString().split('T')[0]}
                    value={formData.date}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      background: 'rgba(244, 241, 233, 0.85)',
                      border: '1px solid var(--glass-border)',
                      color: 'var(--color-text-light)',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '6px' }}>Specialty / Therapy</label>
                  <select
                    name="department"
                    value={formData.department || serviceName || 'General Ayurveda'}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      background: 'rgba(244, 241, 233, 0.85)',
                      border: '1px solid var(--glass-border)',
                      color: 'var(--color-text-light)',
                      fontSize: '0.95rem',
                      outline: 'none',
                      height: '42px'
                    }}
                  >
                    <option value="General Ayurveda">General Ayurveda</option>
                    <option value="Ayurvedic Eye Care (Netra Chikitsa)">Ayurvedic Eye Care (Netra Chikitsa)</option>
                    <option value="Autism & Neurodevelopmental Support">Autism & Neurodevelopmental Support</option>
                    <option value="Palliative and Chronic Care">Palliative and Chronic Care</option>
                    <option value="Women’s Health & Pediatric Care">Women’s Health & Pediatric Care</option>
                    <option value="Support & Foundation Inquiry">Support & Foundation Inquiry</option>
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '6px' }}>Special Health Notes (Optional)</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Describe symptoms, medical history, or specific requests..."
                  rows="3"
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    background: 'rgba(244, 241, 233, 0.85)',
                    border: '1px solid var(--glass-border)',
                    color: 'var(--color-text-light)',
                    fontSize: '0.95rem',
                    outline: 'none',
                    resize: 'none'
                  }}
                />
              </div>

              <div className="form-row-actions">
                <button 
                  type="button" 
                  className="btn-more" 
                  onClick={closeBooking} 
                  disabled={loading}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn-primary" 
                  disabled={loading}
                >
                  {loading ? 'Submitting...' : 'Confirm Request'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
