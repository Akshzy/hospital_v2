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

  return (
    <header className="header">
      <Link href="/" className="logo" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <img src="/images/sunethri_logo.png" alt="Sunethri Logo" style={{ height: '42px', width: 'auto' }} />
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
          <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--color-text-light)', letterSpacing: '-0.02em' }}>Sunethri</span>
          <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-primary)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Ayurveda</span>
        </div>
      </Link>
      
      <nav className="nav glass-panel" style={{ padding: '6px 12px', borderRadius: '30px' }}>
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
          className="btn-primary" 
          style={{ padding: '8px 20px', fontSize: '0.9rem' }}
          onClick={() => openBooking()}
          id="btn-header-book"
        >
          Consult Now
        </button>
      </div>
    </header>
  );
}
