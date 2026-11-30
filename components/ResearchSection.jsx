"use client";
import React, { useState, useRef } from 'react';
import { Search, BookOpen, ExternalLink } from 'lucide-react';
import ExpandableText from '@/components/ExpandableText';
import { researchPapers } from '@/lib/data';

export default function ResearchSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const projectRefs = useRef({});

  const filteredPapers = researchPapers.filter((paper) => {
    const query = searchQuery.toLowerCase();
    return (
      paper.title.toLowerCase().includes(query) ||
      paper.focus.toLowerCase().includes(query) ||
      paper.methodology.toLowerCase().includes(query) ||
      paper.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  });

  const scrollToProject = (id) => {
    const element = projectRefs.current[id];
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="research-dashboard">
      
      {/* Unified Research Header */}
      <div className="research-header">
        <span style={{ fontSize: '0.85rem', color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: '600', display: 'block', marginBottom: '8px' }}>
          🔬 Clinical Registry & Validation
        </span>
        <h2 className="dashboard-title">
          Research & Publications
        </h2>
        <h3 className="dashboard-subtitle">
          Practice-Based Research That Grows from the Bedside
        </h3>
        
        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.02rem', lineHeight: '1.7', margin: 0 }}>
          Sunethri believes in meaningful research rooted in real-life patient care. Many of our therapies are backed by case series, observational studies, and community data. We welcome collaborative research.
        </p>
      </div>

      {/* Main Dashboard Layout */}
      <div className="research-layout">
        
        {/* Left Column: Search & Quick Navigation */}
        <div className="research-sidebar">
          <div>
            <div className="sidebar-links-title">Search Directory</div>
            <div className="search-container" style={{ width: '100%' }}>
              <Search className="search-icon" style={{ left: '14px', top: '13px' }} />
              <input
                type="text"
                placeholder="Search focus or tags..."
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

          <div className="sidebar-projects-list" style={{ borderTop: '1px solid rgba(89, 116, 95, 0.1)', paddingTop: '20px' }}>
            <div className="sidebar-links-title">Clinical Projects</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {filteredPapers.map((paper, index) => (
                <React.Fragment key={paper.id}>
                  <div 
                    className="sidebar-link-item"
                    onClick={() => scrollToProject(paper.id)}
                  >
                    {paper.title.replace('Effect of ', '').replace('Clinical Outcomes of ', '')}
                  </div>
                  {index < filteredPapers.length - 1 && (
                    <div style={{ height: '1px', background: 'rgba(89, 116, 95, 0.08)', margin: '2px 8px' }} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Research Feed */}
        <div className="research-feed">
          {filteredPapers.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', background: 'rgba(0,0,0,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
              <p style={{ color: 'var(--color-text-muted)' }}>No clinical projects found matching &ldquo;{searchQuery}&rdquo;</p>
            </div>
          ) : (
            filteredPapers.map((paper) => (
              <div 
                key={paper.id} 
                className="research-project-card"
                ref={(el) => (projectRefs.current[paper.id] = el)}
              >
                <div className="research-project-meta">
                  <span className="research-tag-focus">{paper.focus}</span>
                  <span className="research-tag-status">{paper.status}</span>
                </div>

                <h3 className="research-project-title">
                  {paper.title}
                </h3>

                <p style={{ fontSize: '0.9rem', color: 'var(--color-primary)', fontStyle: 'italic', marginBottom: '12px', fontWeight: '500' }}>
                  Methodology: {paper.methodology}
                </p>

                <ExpandableText maxLines={3} style={{ marginBottom: '16px' }}>
                  <p className="research-project-abstract" style={{ marginBottom: 0 }}>
                    {paper.abstract}
                  </p>
                </ExpandableText>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {paper.tags.map((tag, idx) => (
                      <span 
                        key={idx} 
                        style={{ 
                          fontSize: '0.75rem', 
                          background: 'rgba(89, 116, 95, 0.06)', 
                          border: '1px solid rgba(89, 116, 95, 0.1)', 
                          padding: '3px 10px', 
                          borderRadius: '12px',
                          color: 'var(--color-text-muted)'
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

      </div>

    </div>
  );
}
