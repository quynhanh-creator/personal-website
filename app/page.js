'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { POSTS, PROJECTS, CATS, DEFAULT_TAGLINE, HERO_LINES } from './data';

const EMAIL = 'quynhanh2202ib@gmail.com';

function Footer({ onEmail }) {
  return (
    <footer className="foot">
      <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
      <span className="dot">·</span>
      <a onClick={onEmail}>Email</a>
      <span className="dot">·</span>
      <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    </footer>
  );
}

export default function Home() {
  const [page, setPage] = useState('home');
  const [postId, setPostId] = useState(null);
  const [projectId, setProjectId] = useState(null);
  const [category, setCategory] = useState('Tất cả');
  const [modal, setModal] = useState(false);
  const [copyLabel, setCopyLabel] = useState('sao chép');
  const [heroText, setHeroText] = useState(DEFAULT_TAGLINE);
  const [heroOpacity, setHeroOpacity] = useState(1);

  const pendingHero = useRef(DEFAULT_TAGLINE);
  const heroTimer = useRef(null);

  const go = useCallback((next) => {
    setPage(next.page);
    setPostId(next.postId ?? null);
    setProjectId(next.projectId ?? null);
    try { window.scrollTo(0, 0); } catch (e) {}
  }, []);

  const swapHero = useCallback((text) => {
    if (text === pendingHero.current) return;
    pendingHero.current = text;
    clearTimeout(heroTimer.current);
    setHeroOpacity(0);
    heroTimer.current = setTimeout(() => {
      setHeroText(text);
      setHeroOpacity(1);
    }, 200);
  }, []);

  useEffect(() => () => clearTimeout(heroTimer.current), []);

  const openModal = () => setModal(true);
  const closeModal = () => { setModal(false); setCopyLabel('sao chép'); };
  const copyEmail = (e) => {
    e.stopPropagation();
    try { navigator.clipboard.writeText(EMAIL); } catch (err) {}
    setCopyLabel('đã sao chép ✓');
  };

  const currentPost = POSTS.find((p) => p.id === postId) || { title: '', read: '', body: [] };
  const currentProject = PROJECTS.find((p) => p.id === projectId) || { name: '', sub: '', desc: '', gallery: [] };
  const filteredPosts = POSTS.filter((p) => category === 'Tất cả' || p.cat === category);

  return (
    <>
      {page !== 'home' && (
        <div id="wordmark">
          <a onClick={() => go({ page: 'home' })} style={{ display: 'flex', alignItems: 'center', lineHeight: 0 }}>
            <img className="qa-logo" src="/logo.png" alt="Quynh Anh" />
          </a>
        </div>
      )}

      {/* ============ HOME ============ */}
      {page === 'home' && (
        <div className="home">
          <section>
            <div className="hero-tagline">
              <p style={{ opacity: heroOpacity }}>{heroText}</p>
            </div>

            <div className="hero-video">
              <video autoPlay loop muted playsInline preload="auto">
                <source src="/hero.mp4" type="video/mp4" />
              </video>
              <div className="hotspot" style={{ left: '35.1%', top: '30.3%', width: '24.7%', height: '29.5%' }}
                onMouseEnter={() => swapHero(HERO_LINES[1])} onMouseLeave={() => swapHero(DEFAULT_TAGLINE)} />
              <div className="hotspot" style={{ left: '14.4%', top: '19.1%', width: '25.5%', height: '35.9%' }}
                onMouseEnter={() => swapHero(HERO_LINES[2])} onMouseLeave={() => swapHero(DEFAULT_TAGLINE)} />
              <div className="hotspot" style={{ left: '41.5%', top: '8%', width: '13.5%', height: '11.1%' }}
                onMouseEnter={() => swapHero(HERO_LINES[3])} onMouseLeave={() => swapHero(DEFAULT_TAGLINE)} />
            </div>

            <img className="home-logo qa-logo" src="/logo.png" alt="Quynh Anh" />

            <a className="nav-link underline-y" style={{ top: 32, right: 40, fontSize: 19 }} onClick={openModal}>Have a sip?</a>
            <a className="nav-link underline-y" style={{ bottom: 34, left: 40, fontSize: 20 }} onClick={() => go({ page: 'writing' })}>Writing</a>
            <a className="nav-link underline-y" style={{ bottom: 34, right: 40, fontSize: 20 }} onClick={() => go({ page: 'projects' })}>Projects</a>

            <div className="home-social">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
              <span className="dot">·</span>
              <a onClick={openModal}>Email</a>
              <span className="dot">·</span>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </section>
        </div>
      )}

      {/* ============ WRITING LIST ============ */}
      {page === 'writing' && (
        <div className="page">
          <div className="writing-wrap">
            <div className="cats">
              {CATS.map((c) => (
                <a key={c} className={c === category ? 'active' : ''} onClick={() => setCategory(c)}>{c}</a>
              ))}
            </div>
            {filteredPosts.map((p) => (
              <div key={p.id} className="post-row" onClick={() => go({ page: 'post', postId: p.id })}>
                <span className="title">{p.title}</span>
                <span className="read">{p.read}</span>
              </div>
            ))}
          </div>
          <Footer onEmail={openModal} />
        </div>
      )}

      {/* ============ POST DETAIL ============ */}
      {page === 'post' && (
        <div className="page">
          <article className="article">
            <a className="back" onClick={() => go({ page: 'writing' })}>← Writing</a>
            <h1>{currentPost.title}</h1>
            <div className="meta">{currentPost.read}</div>
            {currentPost.body.map((para, i) => <p key={i}>{para}</p>)}
          </article>
          <Footer onEmail={openModal} />
        </div>
      )}

      {/* ============ PROJECTS GRID ============ */}
      {page === 'projects' && (
        <div className="page">
          <div className="projects-wrap">
            <p className="lead">A few things I&apos;ve made.</p>
            <div className="projects-grid">
              {PROJECTS.map((p) => (
                <div key={p.id} className="proj-card" onClick={() => go({ page: 'project', projectId: p.id })}>
                  <div className="thumb"><span>{p.name} — thumbnail</span></div>
                  <div className="name">{p.name}</div>
                </div>
              ))}
            </div>
          </div>
          <Footer onEmail={openModal} />
        </div>
      )}

      {/* ============ PROJECT CASE STUDY ============ */}
      {page === 'project' && (
        <div className="page">
          <article className="case">
            <a className="back" onClick={() => go({ page: 'projects' })}>← Projects</a>
            <div className="cover"><span>{currentProject.name} — cover image</span></div>
            <h1>{currentProject.name}</h1>
            <div className="sub">{currentProject.sub}</div>
            <p className="desc">{currentProject.desc}</p>
            <div className="gallery">
              {currentProject.gallery.map((g, i) => (
                <div key={i} className="gcell"><span>{g}</span></div>
              ))}
            </div>
          </article>
          <Footer onEmail={openModal} />
        </div>
      )}

      {/* ============ HAVE A SIP MODAL ============ */}
      {modal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <a className="modal-close" onClick={closeModal}>×</a>
            <p>Hey, I love talking with you guys!<br />So if you wanna have a sip, drop me a message &lt;3</p>
            <div className="modal-actions">
              <a className="modal-email" href={`mailto:${EMAIL}`}>Email: {EMAIL}</a>
              <button className="copy-btn" onClick={copyEmail}>{copyLabel}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
