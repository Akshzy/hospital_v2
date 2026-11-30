"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useBooking } from '@/context/BookingContext';
import { Menu, X, Phone, MapPin } from 'lucide-react';

export default function Header() {
  const pathname = usePathname();
  const { openBooking } = useBooking();
  const [menuOpen, setMenuOpen] = useState(false);

  // Prevent body scrolling when mobile navigation drawer is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Helper to determine if link is active
  const isActive = (path) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  const handleMobileNavClick = () => {
    setMenuOpen(false);
  };

  const handleAnchorClick = (e, id) => {
    setMenuOpen(false);
    if (pathname === '/') {
      e.preventDefault();
      const element = document.getElementById(id);
      if (element) {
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
    <>
      <header className="header">
        <Link href="/" className="logo" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Image src="/images/sunethri_logo.png" alt="Sunethri Logo" width={42} height={42} priority />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--color-text-light)', letterSpacing: '-0.02em' }}>Sunethri</span>
            <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-primary)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Ayurveda</span>
          </div>
        </Link>
        
        {/* Desktop Navigation */}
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

        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <button 
            className="btn-primary desktop-only-btn" 
            style={{ padding: '8px 20px', fontSize: '0.9rem' }}
            onClick={() => openBooking()}
            id="btn-header-book"
          >
            Consult Now
          </button>

          {/* Hamburger Menu Toggle (Mobile Only) */}
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="mobile-menu-toggle"
            aria-label="Toggle Menu"
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--color-text-light)',
              cursor: 'pointer',
              padding: '6px',
              display: 'none', // Controlled in CSS for mobile
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Menu size={26} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      <div className={`mobile-nav-overlay ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)}>
        <div className="mobile-nav-content glass-panel" onClick={(e) => e.stopPropagation()}>
          <div className="mobile-nav-header">
            <Link href="/" className="logo" onClick={handleMobileNavClick} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Image src="/images/sunethri_logo.png" alt="Sunethri Logo" width={36} height={36} />
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
                <span style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--color-text-light)', letterSpacing: '-0.02em' }}>Sunethri</span>
                <span style={{ fontSize: '0.7rem', fontWeight: '600', color: 'var(--color-primary)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Ayurveda</span>
              </div>
            </Link>
            <button 
              onClick={() => setMenuOpen(false)}
              style={{ background: 'transparent', border: 'none', color: 'var(--color-text-light)', cursor: 'pointer', padding: '4px' }}
            >
              <X size={24} />
            </button>
          </div>

          <nav className="mobile-nav-links">
            <Link href="/" className={`mobile-nav-link ${isActive('/') ? 'active' : ''}`} onClick={handleMobileNavClick}>
              Home
            </Link>
            <Link href="/research" className={`mobile-nav-link ${isActive('/research') ? 'active' : ''}`} onClick={handleMobileNavClick}>
              Research
            </Link>
            <Link href="/inpatient-info" className={`mobile-nav-link ${isActive('/inpatient-info') ? 'active' : ''}`} onClick={handleMobileNavClick}>
              Inpatient Info
            </Link>
            <Link href="/blog" className={`mobile-nav-link ${isActive('/blog') ? 'active' : ''}`} onClick={handleMobileNavClick}>
              Blog
            </Link>
            <Link 
              href="/#reviews-section" 
              onClick={(e) => handleAnchorClick(e, 'reviews-section')}
              className="mobile-nav-link"
            >
              Reviews
            </Link>
            <Link 
              href="/#support-section" 
              onClick={(e) => handleAnchorClick(e, 'support-section')}
              className="mobile-nav-link"
            >
              Support Us
            </Link>
            <Link href="/contacts" className={`mobile-nav-link ${isActive('/contacts') ? 'active' : ''}`} onClick={handleMobileNavClick}>
              Contacts
            </Link>
          </nav>

          <div className="mobile-nav-footer">
            <button 
              className="btn-primary" 
              style={{ width: '100%', padding: '12px 0', fontSize: '0.98rem', marginBottom: '24px', fontWeight: '600' }}
              onClick={() => { setMenuOpen(false); openBooking(); }}
            >
              Consult Now
            </button>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid rgba(89, 116, 95, 0.1)', paddingTop: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                <Phone size={14} className="text-primary" /> 099477 67386
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.82rem', color: 'var(--color-text-muted)', lineHeight: '1.4' }}>
                <MapPin size={14} className="text-primary" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Trikkur Post Office, Thrissur, Kerala</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
