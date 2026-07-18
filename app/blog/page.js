"use client";
import React, { useState, useEffect } from 'react';
import { Search, BookOpen, PenTool, Lock, LogOut, ChevronRight, ArrowLeft, Trash2 } from 'lucide-react';

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [readingPost, setReadingPost] = useState(null);

  // Admin States
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [loginError, setLoginError] = useState('');

  // New Post Form States
  const [newPost, setNewPost] = useState({
    title: '',
    subheading: '',
    category: 'Clinical Wisdom',
    content: ''
  });
  const [publishStatus, setPublishStatus] = useState(null); // 'success' | 'error' | null
  const [loading, setLoading] = useState(false);

  // Fetch posts on mount
  useEffect(() => {
    async function loadPosts() {
      try {
        const response = await fetch('/api/posts');
        const data = await response.json();
        if (data.success) {
          setPosts(data.posts);
        }
      } catch (err) {
        console.error('Error fetching blog posts:', err);
      }
    }
    loadPosts();

    // Recover admin session if exists
    if (sessionStorage.getItem('sunethri_admin') === 'true') {
      setIsAdmin(true);
    }
  }, []);

  // Filter posts
  const filteredPosts = posts.filter(post => {
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.subheading.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Extract unique categories
  const categories = ['All', ...new Set(posts.map(p => p.category))];

  // Handle Admin Authentication
  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (passcode === 'sunethri123') {
      setIsAdmin(true);
      setShowLogin(false);
      setLoginError('');
      sessionStorage.setItem('sunethri_admin', 'true');
    } else {
      setLoginError('Invalid administrative passcode.');
    }
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    sessionStorage.removeItem('sunethri_admin');
  };

  // Handle Blog Post Submission
  const handlePublish = async (e) => {
    e.preventDefault();
    if (!newPost.title || !newPost.subheading || !newPost.content) {
      setPublishStatus('error');
      return;
    }

    setLoading(true);
    setPublishStatus(null);

    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newPost,
          password: 'sunethri123'
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setPublishStatus('success');
        setPosts(prev => [data.post, ...prev]); // Add to local posts array immediately
        setNewPost({
          title: '',
          subheading: '',
          category: 'Clinical Wisdom',
          content: ''
        });
      } else {
        throw new Error(data.error || 'Failed to publish post');
      }
    } catch (err) {
      console.error('Publish error:', err);
      setPublishStatus('error');
    } finally {
      setLoading(false);
    }
  };

  // Handle Post Deletion
  const handleDeletePost = async (id) => {
    if (!window.confirm("Are you sure you want to delete this administrative entry? This action is permanent.")) {
      return;
    }

    try {
      const response = await fetch(`/api/posts?id=${id}&password=sunethri123`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setPosts(prev => prev.filter(post => post.id !== id));
        if (readingPost && readingPost.id === id) {
          setReadingPost(null);
        }
      } else {
        alert(data.error || 'Failed to delete the post.');
      }
    } catch (err) {
      console.error('Delete error:', err);
      alert('Network error. Unable to connect to backend.');
    }
  };

  return (
    <div className="research-dashboard">
      
      {/* Blog Page Header */}
      {!readingPost && (
        <div className="research-header">
          <span style={{ fontSize: '0.85rem', color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: '600', display: 'block', marginBottom: '8px' }}>
            ✍️ Administrative Journal
          </span>
          <h2 style={{ fontSize: '2.4rem', color: 'var(--color-text-light)', marginBottom: '12px', fontWeight: '700', fontFamily: 'var(--font-heading)' }}>
            Sunethri Blog & Thoughts
          </h2>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--color-primary)', fontStyle: 'italic', marginBottom: '20px', fontWeight: '500' }}>
            Clinical Insights and Ayurvedic Reflections by Vaidya M. Prasad
          </h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1.02rem', lineHeight: '1.7', margin: 0 }}>
            Read through our therapeutic logs, conceptual essays, and case narratives compiled directly from our medical staff and administrators.
          </p>
        </div>
      )}

      {/* Mode A: Detailed Read View */}
      {readingPost ? (
        <div style={{ animation: 'fadeIn 0.3s ease' }}>
          <div style={{ display: 'flex', justifyContext: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px', marginBottom: '32px' }}>
            <button 
              onClick={() => setReadingPost(null)}
              style={{ 
                background: 'transparent', 
                border: 'none', 
                color: 'var(--color-primary)', 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '8px', 
                cursor: 'pointer', 
                fontSize: '0.95rem',
                fontWeight: '600',
                padding: 0
              }}
            >
              <ArrowLeft size={18} /> Back to Journal Index
            </button>

            {isAdmin && (
              <button 
                onClick={() => handleDeletePost(readingPost.id)}
                style={{ 
                  background: 'rgba(255, 107, 107, 0.08)', 
                  border: '1px solid rgba(255, 107, 107, 0.15)', 
                  borderRadius: '12px',
                  color: '#ff6b6b', 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  cursor: 'pointer', 
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  padding: '10px 20px'
                }}
              >
                <Trash2 size={16} /> Delete Article
              </button>
            )}
          </div>

          <article style={{ maxWidth: '750px', margin: '0 auto' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '16px' }}>
              <span className="research-tag-focus">{readingPost.category}</span>
              <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>{readingPost.date}</span>
            </div>
            
            <h1 style={{ 
              fontSize: '2.4rem', 
              color: 'var(--color-text-light)', 
              fontFamily: 'var(--font-heading)', 
              fontWeight: '700', 
              lineHeight: '1.25',
              marginBottom: '12px' 
            }}>
              {readingPost.title}
            </h1>
            
            <h2 style={{ 
              fontSize: '1.3rem', 
              color: 'var(--color-primary)', 
              fontStyle: 'italic', 
              fontWeight: '500',
              lineHeight: '1.45',
              marginBottom: '32px',
              borderBottom: '1px solid rgba(89, 116, 95, 0.15)',
              paddingBottom: '20px'
            }}>
              {readingPost.subheading}
            </h2>

            <div style={{ 
              color: 'var(--color-text-muted)', 
              fontSize: '1.05rem', 
              lineHeight: '1.85', 
              whiteSpace: 'pre-wrap' 
            }}>
              {readingPost.content}
            </div>
          </article>
        </div>
      ) : (
        /* Mode B: Feed & Layout View */
        <div className="research-layout">
          
          {/* Left Column: Navigation, Category Filters, and Admin Login */}
          <div className="research-sidebar">
            
            {/* Search */}
            <div>
              <div className="sidebar-links-title">Search Journal</div>
              <div className="search-container" style={{ width: '100%' }}>
                <Search className="search-icon" style={{ left: '14px', top: '13px' }} />
                <input
                  type="text"
                  placeholder="Search articles..."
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

            {/* Category Filter */}
            <div style={{ borderTop: '1px solid rgba(89, 116, 95, 0.1)', paddingTop: '20px' }}>
              <div className="sidebar-links-title">Categories</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {categories.map((cat, idx) => (
                  <div 
                    key={idx} 
                    className={`sidebar-link-item ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </div>
                ))}
              </div>
            </div>

            {/* Admin Control Center */}
            <div style={{ borderTop: '1px solid rgba(89, 116, 95, 0.1)', paddingTop: '20px' }}>
              {isAdmin ? (
                <div>
                  <div className="sidebar-links-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-primary)' }}>
                    <PenTool size={14} /> Admin Access Unlocked
                  </div>
                  <button 
                    onClick={handleAdminLogout}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '8px', 
                      background: 'rgba(255, 107, 107, 0.08)',
                      border: '1px solid rgba(255, 107, 107, 0.15)',
                      borderRadius: '12px',
                      color: '#ff6b6b',
                      padding: '10px 16px',
                      width: '100%',
                      cursor: 'pointer',
                      fontSize: '0.88rem',
                      fontWeight: '500',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <LogOut size={14} /> Lock Admin Panel
                  </button>
                </div>
              ) : showLogin ? (
                <form onSubmit={handleAdminLogin} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div className="sidebar-links-title">Administrative Login</div>
                  <input 
                    type="password" 
                    placeholder="Enter Passcode..."
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    style={{ 
                      width: '100%', 
                      padding: '10px 14px', 
                      borderRadius: '12px', 
                      border: '1px solid var(--glass-border)', 
                      background: 'rgba(244, 241, 233, 0.85)',
                      color: 'var(--color-text-light)',
                      fontSize: '0.9rem',
                      outline: 'none'
                    }}
                    required
                  />
                  {loginError && <p style={{ color: '#ff6b6b', fontSize: '0.75rem', margin: 0 }}>{loginError}</p>}
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button 
                      type="submit" 
                      className="btn-primary" 
                      style={{ flex: 1, padding: '8px 0', fontSize: '0.85rem' }}
                    >
                      Login
                    </button>
                    <button 
                      type="button" 
                      onClick={() => { setShowLogin(false); setLoginError(''); }}
                      className="btn-more" 
                      style={{ flex: 1, padding: '8px 0', fontSize: '0.85rem' }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <button 
                  onClick={() => setShowLogin(true)}
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    gap: '8px', 
                    background: 'rgba(89, 116, 95, 0.08)',
                    border: '1px solid rgba(89, 116, 95, 0.15)',
                    borderRadius: '12px',
                    color: 'var(--color-primary)',
                    padding: '10px 16px',
                    width: '100%',
                    cursor: 'pointer',
                    fontSize: '0.88rem',
                    fontWeight: '600',
                    transition: 'all 0.3s ease'
                  }}
                  className="admin-access-btn"
                >
                  <Lock size={14} /> Administrative Access
                </button>
              )}
            </div>

          </div>

          {/* Right Column: Blog Feed OR Admin Writing Editor */}
          <div className="research-feed">
            {isAdmin ? (
              /* Administrative Writer Portal */
              <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                <div className="glass-panel" style={{ padding: '32px', borderRadius: '20px', border: '1px solid var(--glass-border)' }}>
                  <h3 style={{ fontSize: '1.4rem', color: 'var(--color-text-light)', marginBottom: '4px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <PenTool size={20} className="text-primary" /> Publish Administrative Thought
                  </h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.88rem', marginBottom: '24px' }}>
                    Write and distribute reflections, clinical insights, or official updates to visitors.
                  </p>

                  {publishStatus === 'success' && (
                    <div style={{ background: 'rgba(89, 116, 95, 0.12)', border: '1px solid var(--color-primary)', color: 'var(--color-primary)', padding: '14px', borderRadius: '12px', marginBottom: '20px', fontSize: '0.9rem' }}>
                      ✔ Blog entry published successfully and visible to visitors.
                    </div>
                  )}
                  {publishStatus === 'error' && (
                    <div style={{ background: 'rgba(255, 107, 107, 0.15)', border: '1px solid #ff6b6b', color: '#ff6b6b', padding: '14px', borderRadius: '12px', marginBottom: '20px', fontSize: '0.9rem' }}>
                      ✖ Publication failed. Please check form validation and server connectivity.
                    </div>
                  )}

                  <form onSubmit={handlePublish} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '6px', fontWeight: '600' }}>Article Title</label>
                      <input 
                        type="text" 
                        placeholder="e.g., Clinical Experience in Panchakarma Stays"
                        value={newPost.title}
                        onChange={(e) => setNewPost(prev => ({ ...prev, title: e.target.value }))}
                        style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(244, 241, 233, 0.85)', color: 'var(--color-text-light)', fontSize: '0.95rem', outline: 'none' }}
                        required
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '6px', fontWeight: '600' }}>Subheading / Short Excerpt</label>
                      <input 
                        type="text" 
                        placeholder="e.g., Formulating clinical observations based on 100 observational cases"
                        value={newPost.subheading}
                        onChange={(e) => setNewPost(prev => ({ ...prev, subheading: e.target.value }))}
                        style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(244, 241, 233, 0.85)', color: 'var(--color-text-light)', fontSize: '0.95rem', outline: 'none' }}
                        required
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '6px', fontWeight: '600' }}>Category</label>
                        <select 
                          value={newPost.category}
                          onChange={(e) => setNewPost(prev => ({ ...prev, category: e.target.value }))}
                          style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(244, 241, 233, 0.85)', color: 'var(--color-text-light)', fontSize: '0.95rem', outline: 'none', height: '45px' }}
                        >
                          <option value="Clinical Wisdom">Clinical Wisdom</option>
                          <option value="Autism Insights">Autism Insights</option>
                          <option value="Ophthalmic Care">Ophthalmic Care</option>
                          <option value="Ashram Reflections">Ashram Reflections</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '6px', fontWeight: '600' }}>Article Content</label>
                      <textarea 
                        placeholder="Write your clinical notes or reflections here..."
                        value={newPost.content}
                        onChange={(e) => setNewPost(prev => ({ ...prev, content: e.target.value }))}
                        rows="12"
                        style={{ width: '100%', padding: '14px 16px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(244, 241, 233, 0.85)', color: 'var(--color-text-light)', fontSize: '0.95rem', outline: 'none', resize: 'vertical', lineHeight: '1.6' }}
                        required
                      />
                    </div>

                    <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                      <button 
                        type="submit" 
                        className="btn-primary" 
                        style={{ flex: 1, padding: '12px 0', fontSize: '0.95rem' }}
                        disabled={loading}
                      >
                        {loading ? 'Publishing...' : 'Publish Thought'}
                      </button>
                      <button 
                        type="button" 
                        onClick={() => handleAdminLogout()}
                        className="btn-more" 
                        style={{ flex: 1, padding: '12px 0', fontSize: '0.95rem' }}
                        disabled={loading}
                      >
                        Lock Dashboard
                      </button>
                    </div>
                  </form>
                </div>

                {/* Direct Blog Management list inside the Admin Page */}
                <div className="glass-panel" style={{ padding: '32px', borderRadius: '20px', border: '1px solid var(--glass-border)' }}>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--color-text-light)', marginBottom: '6px', fontWeight: '600' }}>
                    Manage Published Articles
                  </h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginBottom: '20px' }}>
                    Quickly delete previously published thoughts from the registry.
                  </p>
                  
                  {posts.length === 0 ? (
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', textAlign: 'center', margin: '20px 0' }}>No articles published yet.</p>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {posts.map((post) => (
                        <div 
                          key={post.id} 
                          style={{ 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            alignItems: 'center', 
                            padding: '14px 18px', 
                            background: 'rgba(255, 255, 255, 0.02)', 
                            borderRadius: '12px',
                            border: '1px solid rgba(255, 255, 255, 0.04)',
                            gap: '16px'
                          }}
                        >
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', overflow: 'hidden' }}>
                            <span style={{ fontSize: '0.95rem', color: 'var(--color-text-light)', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {post.title}
                            </span>
                            <span style={{ fontSize: '0.75rem', color: 'var(--color-primary)', fontWeight: '500' }}>
                              {post.category} • {post.date}
                            </span>
                          </div>
                          
                          <button 
                            onClick={() => handleDeletePost(post.id)}
                            style={{ 
                              background: 'rgba(255, 107, 107, 0.08)', 
                              border: '1px solid rgba(255, 107, 107, 0.15)', 
                              borderRadius: '8px', 
                              color: '#ff6b6b', 
                              padding: '6px 12px', 
                              cursor: 'pointer', 
                              fontSize: '0.8rem', 
                              fontWeight: '600',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              flexShrink: 0
                            }}
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Blog Feed List */
              filteredPosts.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px', background: 'rgba(0,0,0,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                  <p style={{ color: 'var(--color-text-muted)' }}>No journal articles found matching "{searchQuery}"</p>
                </div>
              ) : (
                filteredPosts.map((post) => (
                  <div 
                    key={post.id} 
                    className="research-project-card"
                  >
                    <div className="research-project-meta">
                      <span className="research-tag-focus">{post.category}</span>
                      <span className="research-tag-status" style={{ background: 'transparent', border: 'none', padding: 0 }}>{post.date}</span>
                    </div>

                    <h3 className="research-project-title">
                      {post.title}
                    </h3>

                    <p style={{ fontSize: '1.05rem', color: 'var(--color-primary)', fontStyle: 'italic', marginBottom: '14px', fontWeight: '500', lineHeight: '1.45' }}>
                      {post.subheading}
                    </p>

                    <p className="research-project-abstract" style={{ 
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      marginBottom: '16px'
                    }}>
                      {post.content}
                    </p>

                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <button 
                        onClick={() => setReadingPost(post)}
                        style={{ 
                          background: 'transparent', 
                          border: 'none', 
                          color: 'var(--color-primary)', 
                          display: 'inline-flex', 
                          alignItems: 'center', 
                          gap: '6px', 
                          cursor: 'pointer', 
                          fontSize: '0.9rem',
                          fontWeight: '600',
                          padding: 0
                        }}
                        className="read-thought-btn"
                      >
                        Read Full Article <ChevronRight size={16} />
                      </button>

                      {isAdmin && (
                        <button 
                          onClick={() => handleDeletePost(post.id)}
                          style={{ 
                            background: 'transparent', 
                            border: 'none', 
                            color: '#ff6b6b', 
                            display: 'inline-flex', 
                            alignItems: 'center', 
                            gap: '4px', 
                            cursor: 'pointer', 
                            fontSize: '0.9rem',
                            fontWeight: '600',
                            padding: '0 8px',
                            marginLeft: '24px'
                          }}
                          className="delete-thought-btn"
                        >
                          <Trash2 size={16} /> Delete Article
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )
            )}
          </div>

        </div>
      )}

    </div>
  );
}
