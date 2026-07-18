"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useBooking } from '@/context/BookingContext';

export default function Header() {
  const pathname = usePathname();
  const { openBooking } = useBooking();

  // Helper to determine if link is active
  const isActive = (path) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  const handleAnchorClick = (e, id) => {
    if (pathname === '/') {
      e.preventDefault();
      const element = document.getElementById(id);
      if (element) {
        // Adjust scroll offset slightly to clear the sticky header
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: elementPosition - offset,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <header className="header">
      {/* Top Main Row */}
      <div className="header-top-row">
        <Link href="/" className="logo" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img src="/images/sunethri_logo.png" alt="Sunethri Logo" style={{ height: '42px', width: 'auto' }} />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--color-text-light)', letterSpacing: '-0.02em' }}>Sunethri</span>
            <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-primary)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Ayurveda</span>
          </div>
        </Link>
        
        {/* Desktop Navigation (Hidden on Mobile) */}
        <nav className="nav desktop-nav glass-panel" style={{ padding: '6px 12px', borderRadius: '30px' }}>
          <Link href="/" className={`glass-nav-item ${isActive('/') ? 'active' : ''}`}>
            Home
          </Link>
          <Link href="/research" className={`glass-nav-item ${isActive('/research') ? 'active' : ''}`}>
            Research
          </Link>
          <Link href="/inpatient-info" className={`glass-nav-item ${isActive('/inpatient-info') ? 'active' : ''}`}>
            Inpatient Info
          </Link>
          <Link href="/blog" className={`glass-nav-item ${isActive('/blog') ? 'active' : ''}`}>
            Blog
          </Link>
          <Link href="/contacts" className={`glass-nav-item ${isActive('/contacts') ? 'active' : ''}`}>
            Contacts
          </Link>
        </nav>

        {/* Consult Button */}
        <button 
          className="btn-primary header-consult-btn" 
          style={{ padding: '8px 20px', fontSize: '0.9rem' }}
          onClick={() => openBooking()}
          id="btn-header-book"
        >
          Consult Now
        </button>
      </div>

      {/* Mobile Sticky Horizontal Navigation Scroll Pills (Visible on Mobile Only) */}
      <nav className="mobile-scroll-pills-nav">
        <Link href="/" className={`mobile-nav-pill ${isActive('/') ? 'active' : ''}`}>
          Home
        </Link>
        <Link href="/research" className={`mobile-nav-pill ${isActive('/research') ? 'active' : ''}`}>
          Research
        </Link>
        <Link href="/inpatient-info" className={`mobile-nav-pill ${isActive('/inpatient-info') ? 'active' : ''}`}>
          Inpatient
        </Link>
        <Link href="/blog" className={`mobile-nav-pill ${isActive('/blog') ? 'active' : ''}`}>
          Blog
        </Link>
        <Link 
          href="/#reviews-section" 
          onClick={(e) => handleAnchorClick(e, 'reviews-section')}
          className="mobile-nav-pill"
        >
          Reviews
        </Link>
        <Link 
          href="/#support-section" 
          onClick={(e) => handleAnchorClick(e, 'support-section')}
          className="mobile-nav-pill"
        >
          Support Us
        </Link>
        <Link href="/contacts" className={`mobile-nav-pill ${isActive('/contacts') ? 'active' : ''}`}>
          Contacts
        </Link>
      </nav>
    </header>
  );
}
