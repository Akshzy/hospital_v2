"use client";
import React, { useState } from 'react';
import { BookOpen, FileText, Search } from 'lucide-react';
import { researchPapers } from '@/lib/data';

export default function ResearchSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedPaper, setExpandedPaper] = useState(null);

  const filteredPapers = researchPapers.filter((paper) => {
    const query = searchQuery.toLowerCase();
    return (
      paper.title.toLowerCase().includes(query) ||
      paper.abstract.toLowerCase().includes(query) ||
      paper.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  });

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 20px 60px 20px' }}>
      
      {/* Intro Header Section */}
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '24px', marginBottom: '48px', border: '1px solid var(--glass-border)' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: '600', display: 'block', marginBottom: '8px' }}>
          🔬 Scientific Validation
        </span>
        <h2 style={{ fontSize: '2.2rem', color: 'var(--color-text-light)', marginBottom: '8px', fontWeight: '700', fontFamily: 'var(--font-heading)' }}>
          Research & Publications
        </h2>
        <h3 style={{ fontSize: '1.25rem', color: 'var(--color-primary)', fontStyle: 'italic', marginBottom: '24px', fontWeight: '500' }}>
          Practice-Based Research That Grows from the Bedside
        </h3>
        
        <p style={{ color: 'var(--color-text-light)', fontSize: '1.02rem', lineHeight: '1.7', marginBottom: '20px' }}>
          Sunethri believes in meaningful research rooted in real-life patient care. Our projects include:
        </p>

        {/* List of active projects with nice custom markers */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '14px', marginBottom: '28px' }}>
          {[
            "Effect of Nasya and Head Oiling in Sleep of Palliative Patients",
            "Gut-Health Protocols for Children with Autism",
            "Role of Ayurvedic Eye Therapies in Retinal Degeneration",
            "Ayurvedic Management of Chemotherapy-Related Fatigue",
            "Clinical Outcomes of SuPrA Protocol in Autism Care"
          ].map((project, idx) => (
            <div key={idx} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <div style={{ 
                background: 'rgba(89, 116, 95, 0.12)', 
                color: 'var(--color-primary)', 
                borderRadius: '50%', 
                width: '24px', 
                height: '24px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                flexShrink: 0,
                fontSize: '0.8rem',
                fontWeight: 'bold',
                marginTop: '2px'
              }}>
                ✓
              </div>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.98rem', lineHeight: '1.5', margin: 0, fontWeight: '500' }}>
                {project}
              </p>
            </div>
          ))}
        </div>

        {/* Highlighted Footer Callout */}
        <div style={{ 
          background: 'rgba(89, 116, 95, 0.05)', 
          borderLeft: '4px solid var(--color-primary)',
          padding: '16px 20px', 
          borderRadius: '0 12px 12px 0'
        }}>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: '1.6', margin: 0 }}>
            Many of our therapies are backed by case series, observational studies, and community data. <strong>We welcome collaborative research.</strong>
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
            Clinical Publication Search
          </h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.88rem', margin: 0 }}>
            Search specific peer-reviewed papers and study abstracts.
          </p>
        </div>
        
        {/* Section Search bar */}
        <div className="search-container" style={{ width: '280px' }}>
          <Search className="search-icon" style={{ left: '14px', top: '13px' }} />
          <input
            type="text"
            placeholder="Search papers or tags..."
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
          <p style={{ color: 'var(--color-text-muted)' }}>No publications found matching "{searchQuery}"</p>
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
                  padding: '24px', 
                  border: isExpanded ? '1px solid var(--color-primary)' : '1px solid var(--glass-border)',
                  transition: 'var(--transition-smooth)'
                }}
              >
                <div className="research-card-inner">
                  <div 
                    style={{ 
                      background: 'rgba(89, 116, 95, 0.1)', 
                      color: 'var(--color-accent)', 
                      padding: '12px', 
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <BookOpen size={24} />
                  </div>

                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '8px' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--color-primary)', fontWeight: '600', textTransform: 'uppercase' }}>
                        {paper.journal} ({paper.year})
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.25rem', marginBottom: '6px', color: 'var(--color-text-light)' }}>
                      {paper.title}
                    </h3>
                    
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '12px', fontWeight: '500' }}>
                      Authors: {paper.authors}
                    </p>

                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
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
                          marginTop: '16px', 
                          paddingTop: '16px', 
                          borderTop: '1px solid rgba(255,255,255,0.1)',
                          animation: 'fadeIn 0.3s ease'
                        }}
                      >
                        <h4 style={{ fontSize: '0.95rem', color: 'var(--color-text-light)', marginBottom: '8px' }}>Study Abstract</h4>
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
                          {paper.abstract}
                        </p>
                        <button 
                          className="btn-more" 
                          onClick={() => setExpandedPaper(null)}
                          style={{ marginTop: '16px', padding: '6px 16px', fontSize: '0.8rem' }}
                        >
                          Collapse Abstract
                        </button>
                      </div>
                    ) : (
                      <button 
                        className="btn-more" 
                        onClick={() => setExpandedPaper(paper.id)}
                        style={{ padding: '6px 16px', fontSize: '0.8rem' }}
                      >
                        View Abstract & Details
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
