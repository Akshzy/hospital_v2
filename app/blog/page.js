"use client";

import { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, ChevronRight, Search } from 'lucide-react';
import posts from '@/data/posts.json';

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [readingPost, setReadingPost] = useState(null);

  const categories = useMemo(
    () => ['All', ...new Set(posts.map((post) => post.category))],
    []
  );

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      const matchesSearch = !query || [post.title, post.subheading, post.content]
        .some((value) => value.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  if (readingPost) {
    return (
      <main className="research-dashboard">
        <button
          type="button"
          onClick={() => setReadingPost(null)}
          className="text-button"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '32px' }}
        >
          <ArrowLeft size={18} /> Back to journal
        </button>

        <article style={{ maxWidth: '760px', margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '16px' }}>
            <span className="research-tag-focus">{readingPost.category}</span>
            <time style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              {readingPost.date}
            </time>
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 2.8rem)', lineHeight: 1.2, marginBottom: '14px' }}>
            {readingPost.title}
          </h1>
          <p style={{ color: 'var(--color-primary)', fontSize: '1.15rem', lineHeight: 1.55, marginBottom: '28px' }}>
            {readingPost.subheading}
          </p>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '1.05rem', lineHeight: 1.85, whiteSpace: 'pre-wrap' }}>
            {readingPost.content}
          </div>
        </article>
      </main>
    );
  }

  return (
    <main className="research-dashboard">
      <header className="research-header">
        <span style={{ color: 'var(--color-primary)', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          Clinical journal
        </span>
        <h1 className="dashboard-title">Sunethri Blog & Thoughts</h1>
        <p className="dashboard-subtitle">
          Clinical insights and Ayurvedic reflections from the Sunethri team.
        </p>
      </header>

      <div className="research-layout">
        <aside className="research-sidebar" aria-label="Journal filters">
          <div>
            <label className="sidebar-links-title" htmlFor="journal-search">Search journal</label>
            <div className="search-container" style={{ width: '100%' }}>
              <Search className="search-icon" aria-hidden="true" style={{ left: '14px', top: '13px' }} />
              <input
                id="journal-search"
                type="search"
                placeholder="Search articles"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="search-input"
                style={{ width: '100%', padding: '10px 16px 10px 40px', borderRadius: '24px' }}
              />
            </div>
          </div>

          <div style={{ marginTop: '28px' }}>
            <div className="sidebar-links-title">Categories</div>
            <div style={{ display: 'grid', gap: '8px' }}>
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={selectedCategory === category ? 'research-filter active' : 'research-filter'}
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={selectedCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <section aria-live="polite">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '16px', marginBottom: '18px' }}>
            <h2 style={{ margin: 0 }}>Latest articles</h2>
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
              {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'}
            </span>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="glass-panel" style={{ padding: '36px', textAlign: 'center' }}>
              <BookOpen size={34} style={{ color: 'var(--color-primary)', marginBottom: '12px' }} />
              <h3>No matching articles</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>Try another search or category.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '18px' }}>
              {filteredPosts.map((post) => (
                <article key={post.id} className="glass-panel" style={{ padding: '26px' }}>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '12px' }}>
                    <span className="research-tag-focus">{post.category}</span>
                    <time style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem' }}>{post.date}</time>
                  </div>
                  <h3 style={{ fontSize: '1.45rem', marginBottom: '8px' }}>{post.title}</h3>
                  <p style={{ color: 'var(--color-primary)', lineHeight: 1.5, marginBottom: '12px' }}>{post.subheading}</p>
                  <p style={{
                    color: 'var(--color-text-muted)',
                    lineHeight: 1.7,
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}>
                    {post.content}
                  </p>
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => setReadingPost(post)}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', marginTop: '12px' }}
                  >
                    Read article <ChevronRight size={16} />
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
