import React, { useEffect, useState } from 'react';
import { BookOpen, FileText, Search } from 'lucide-react';

export default function ResearchSection() {
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedPaper, setExpandedPaper] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5005/api/research')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch research from API');
        return res.json();
      })
      .then((data) => {
        setPapers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.warn('API connection failed. Falling back to local static mock research papers.', err);
        const localMock = [
          {
            id: 'paper-01',
            title: 'Clinical Efficacy of Brahmi Ghritha in Age-Related Memory Impairment',
            authors: 'Dr. S. Nair, Dr. R. Verma',
            journal: 'International Journal of Ayurvedic Research',
            year: 2025,
            abstract: 'This randomized double-blind clinical trial evaluates the impact of traditional Brahmi Ghritha formulations on mild cognitive impairment (MCI) in elderly patients over a 6-month period, demonstrating a 34% increase in memory retrieval scores.',
            tags: ['Brain Health', 'Brahmi', 'Clinical Trial']
          },
          {
            id: 'paper-02',
            title: 'Doshic Imbalances in Modern Metabolic Disorders: A Panchakarma Case Study',
            authors: 'Dr. A. Kurup',
            journal: 'Ayurveda & Integrative Medicine Quarterly',
            year: 2026,
            abstract: 'An investigation into how Virechana (purgation therapy) protocols affect lipid profiles and insulin sensitivity in patients diagnosed with metabolic syndrome, showing significant reduction in systemic inflammatory markers.',
            tags: ['Panchakarma', 'Metabolic Health', 'Detox']
          },
          {
            id: 'paper-03',
            title: 'Adaptogenic Profile of Ashwagandha (Withania somnifera) in Chronic Stress Management',
            authors: 'Dr. S. Nair, Dr. K. Patel',
            journal: 'Herbal Medicine and Phytotherapy Today',
            year: 2024,
            abstract: 'A molecular-level study examining how standardized Ashwagandha root extract reduces cortisol levels and dampens the hypothalamic-pituitary-adrenal (HPA) axis under chronic environmental stressors.',
            tags: ['Ashwagandha', 'Stress', 'Adaptogens']
          }
        ];
        setPapers(localMock);
        setLoading(false);
      });
  }, []);

  const filteredPapers = papers.filter((paper) => {
    const query = searchQuery.toLowerCase();
    return (
      paper.title.toLowerCase().includes(query) ||
      paper.abstract.toLowerCase().includes(query) ||
      paper.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  });

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 20px 60px 20px' }}>
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          flexWrap: 'wrap',
          gap: '20px',
          marginBottom: '32px'
        }}
      >
        <div>
          <h2 style={{ fontSize: '2.2rem', color: 'var(--color-text-light)', marginBottom: '8px' }}>
            Research & Clinical Archives
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
            Bridging age-old Ayurvedic wisdom with modern evidence-based clinical studies.
          </p>
        </div>
        
        {/* Section Search bar */}
        <div className="search-container" style={{ width: '280px' }}>
          <Search className="search-icon" style={{ left: '14px', top: '13px' }} />
          <input
            type="text"
            placeholder="Search papers, herbs or tags..."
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

      {loading ? (
        <p style={{ textAlign: 'center', color: 'var(--color-primary)' }}>Loading research papers...</p>
      ) : filteredPapers.length === 0 ? (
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
                  border: isExpanded ? '1px solid rgba(138, 242, 210, 0.4)' : '1px solid var(--glass-border)',
                  transition: 'var(--transition-smooth)'
                }}
              >
                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div 
                    style={{ 
                      background: 'rgba(138, 242, 210, 0.1)', 
                      color: 'var(--color-primary)', 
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
