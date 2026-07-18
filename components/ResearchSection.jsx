"use client";
import React, { useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import { researchPapers } from '@/lib/data';

export default function ResearchSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedPaper, setExpandedPaper] = useState(null);

  const filteredPapers = researchPapers.filter((paper) => {
    const query = searchQuery.toLowerCase();
    return (
      paper.title.toLowerCase().includes(query) ||
      paper.focus.toLowerCase().includes(query) ||
      paper.methodology.toLowerCase().includes(query) ||
      paper.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  });

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 20px 60px 20px' }}>
      
      {/* Intro Header Section */}
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '24px', marginBottom: '48px', border: '1px solid var(--glass-border)' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: '600', display: 'block', marginBottom: '8px' }}>
          🔬 Clinical Validation
        </span>
        <h2 style={{ fontSize: '2.2rem', color: 'var(--color-text-light)', marginBottom: '8px', fontWeight: '700', fontFamily: 'var(--font-heading)' }}>
          Research & Publications
        </h2>
        <h3 style={{ fontSize: '1.25rem', color: 'var(--color-primary)', fontStyle: 'italic', marginBottom: '24px', fontWeight: '500' }}>
          Practice-Based Research That Grows from the Bedside
        </h3>
        
        <div style={{ 
          background: 'rgba(89, 116, 95, 0.04)', 
          borderLeft: '4px solid var(--color-primary)',
          padding: '18px 24px', 
          borderRadius: '0 16px 16px 0'
        }}>
          <p style={{ color: 'var(--color-text-light)', fontSize: '1.02rem', lineHeight: '1.75', margin: 0 }}>
            Sunethri believes in meaningful research rooted in real-life patient care. Many of our therapies are backed by case series, observational studies, and community data. <strong>We welcome collaborative research.</strong>
          </p>
        </div>
      </div>

      {/* Interactive Publication Archives */}
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          flexWrap: 'wrap',
          gap: '20px',
          marginBottom: '32px',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          paddingTop: '32px'
        }}
      >
        <div>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--color-text-light)', marginBottom: '6px', fontFamily: 'var(--font-heading)' }}>
            Clinical Registry & Active Projects
          </h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.88rem', margin: 0 }}>
            Search specific peer-reviewed papers, clinical trials, and study abstracts.
          </p>
        </div>
        
        {/* Section Search bar */}
        <div className="search-container" style={{ width: '280px' }}>
          <Search className="search-icon" style={{ left: '14px', top: '13px' }} />
          <input
            type="text"
            placeholder="Search projects or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
            style={{ 
              width: '100%', 
              padding: '10px 16px 10px 40px',
              borderRadius: '24px' 
            }}
          />
        </div>
      </div>

      {filteredPapers.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
          <p style={{ color: 'var(--color-text-muted)' }}>No research projects found matching "{searchQuery}"</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {filteredPapers.map((paper) => {
            const isExpanded = expandedPaper === paper.id;
            return (
              <div 
                key={paper.id} 
                className="glass-panel"
                style={{ 
                  padding: '28px', 
                  border: isExpanded ? '1px solid var(--color-primary)' : '1px solid var(--glass-border)',
                  transition: 'var(--transition-smooth)'
                }}
              >
                <div className="research-card-inner" style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
                  <div 
                    style={{ 
                      background: 'rgba(89, 116, 95, 0.1)', 
                      color: 'var(--color-primary)', 
                      padding: '14px', 
                      borderRadius: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <BookOpen size={24} />
                  </div>

                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '8px' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--color-primary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {paper.focus}
                      </span>
                      <span style={{ 
                        fontSize: '0.75rem', 
                        background: 'rgba(89, 116, 95, 0.08)', 
                        border: '1px solid rgba(89, 116, 95, 0.15)',
                        padding: '3px 10px', 
                        borderRadius: '20px',
                        color: 'var(--color-primary)',
                        fontWeight: '600'
                      }}>
                        {paper.status}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.4rem', marginBottom: '12px', color: 'var(--color-text-light)', fontWeight: '600', fontFamily: 'var(--font-heading)' }}>
                      {paper.title}
                    </h3>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '6px', marginBottom: '16px', fontSize: '0.9rem' }}>
                      <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>
                        <strong style={{ color: 'var(--color-text-light)' }}>Investigators:</strong> {paper.investigators}
                      </p>
                      <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>
                        <strong style={{ color: 'var(--color-text-light)' }}>Methodology:</strong> {paper.methodology}
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                      {paper.tags.map((tag, idx) => (
                        <span 
                          key={idx} 
                          style={{ 
                            fontSize: '0.75rem', 
                            background: 'rgba(255,255,255,0.06)', 
                            border: '1px solid rgba(255,255,255,0.1)', 
                            padding: '3px 10px', 
                            borderRadius: '12px',
                            color: 'var(--color-text-muted)'
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {isExpanded ? (
                      <div 
                        style={{ 
                          marginTop: '20px', 
                          paddingTop: '20px', 
                          borderTop: '1px solid rgba(255,255,255,0.1)',
                          animation: 'fadeIn 0.3s ease'
                        }}
                      >
                        <h4 style={{ fontSize: '0.95rem', color: 'var(--color-text-light)', marginBottom: '8px', fontWeight: '600' }}>Study Abstract</h4>
                        <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', lineHeight: '1.7' }}>
                          {paper.abstract}
                        </p>
                        <button 
                          className="btn-more" 
                          onClick={() => setExpandedPaper(null)}
                          style={{ marginTop: '20px', padding: '8px 20px', fontSize: '0.85rem' }}
                        >
                          Collapse Abstract
                        </button>
                      </div>
                    ) : (
                      <button 
                        className="btn-more" 
                        onClick={() => setExpandedPaper(paper.id)}
                        style={{ padding: '8px 20px', fontSize: '0.85rem' }}
                      >
                        View Study Abstract
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
