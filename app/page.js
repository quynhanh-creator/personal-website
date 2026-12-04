'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  POSTS, PROJECTS, CATS, EMAIL, GITHUB, LINKEDIN,
  TAGS, PROJECT_COLORS, GALLERY_TINTS, HERO_ICONS,
} from './data';

// Views are addressed by the URL hash so links can be shared and the
// browser's back button works: #writing, #post-p1, #projects, #project-j1.
function parseHash(hash) {
  const h = (hash || '').replace(/^#/, '');
  if (h === 'writing' || h === 'projects') return { page: h };
  if (h.startsWith('post-')) return { page: 'post', id: h.slice(5) };
  if (h.startsWith('project-')) return { page: 'project', id: h.slice(8) };
  return { page: 'home' };
}

function Accent({ text, word }) {
  const i = word ? text.indexOf(word) : -1;
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <span className="it">{word}</span>
      {text.slice(i + word.length)}
    </>
  );
}

function Contacts({ onEmail }) {
  return (
    <>
      <a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
      <span className="dot" aria-hidden="true">·</span>
      <a href={`mailto:${EMAIL}`} onClick={onEmail}>Email</a>
      <span className="dot" aria-hidden="true">·</span>
      <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
    </>
  );
}

function Shell({ onEmail, children }) {
  return (
    <div className="page view">
      <header className="top">
        <a className="pill" href="#">← Home</a>
      </header>
      {children}
      <footer className="foot"><Contacts onEmail={onEmail} /></footer>
    </div>
  );
}

function Home({ onSip }) {
  return (
    <div className="stage view">
      <div className="sip">
        <button type="button" className="cta" onClick={onSip}>Have a sip? <span className="arr">→</span></button>
      </div>
      {HERO_ICONS.map((ic) => (
        <img
          key={ic.name}
          className="sc"
          src={`/3d/${ic.name}.png`}
          alt=""
          style={{
            left: `${ic.left}%`, top: `${ic.top}%`, width: `${ic.width}vw`, animationDelay: `${ic.delay}s`,
            '--ml': ic.m[0], '--mt': ic.m[1], '--mw': ic.m[2],
          }}
        />
      ))}
      <h1 className="hi h">Hi, I&apos;m <span className="it">Quynh Anh.</span></h1>
      <div className="me"><img src="/portrait.jpg" alt="Ảnh chân dung Quỳnh Anh" /></div>
      <div className="bigs">
        <a className="big bl" href="#writing">
          <small style={{ color: '#6B65F5' }}>01 · {POSTS.length} bài viết</small>
          <b>Writing <span className="arr l">←</span></b>
        </a>
        <a className="big br" href="#projects">
          <small style={{ color: '#F45B25' }}>02 · {PROJECTS.length} projects</small>
          <b>Projects <span className="arr">→</span></b>
        </a>
      </div>
      <nav className="contact" aria-label="Liên hệ"><Contacts onEmail={onSip} /></nav>
    </div>
  );
}

function Writing({ cat, setCat }) {
  const list = POSTS.filter((p) => cat === 'Tất cả' || p.cat === cat);
  return (
    <main className="wrap" style={{ maxWidth: 860 }}>
      <div className="cats" role="group" aria-label="Lọc theo chủ đề">
        {CATS.map((c) => (
          <button key={c} type="button" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="list">
        {list.map((p) => (
          <a key={p.id} className="row" href={`#post-${p.id}`}>
            <span className="t">{p.title} <span className="arr">→</span></span>
            <span className="r">{p.read}</span>
          </a>
        ))}
      </div>
    </main>
  );
}

function Post({ post }) {
  const [bg, fg] = TAGS[post.cat] || ['#F5F5F5', '#555555'];
  return (
    <article className="wrap post" style={{ maxWidth: 680 }}>
      <a className="back" href="#writing">← Writing</a><br />
      <span className="tag" style={{ background: bg, color: fg }}>{post.cat}</span>
      <h1 className="h"><Accent text={post.title} word={post.accent} /></h1>
      <p className="m">{post.read}</p>
      {post.body.map((t, i) => <p key={i} className="b">{t}</p>)}
    </article>
  );
}

function Projects() {
  return (
    <main className="wrap" style={{ maxWidth: 1000 }}>
      <p className="lead h">A few things <span className="it">I&apos;ve made.</span></p>
      <div className="grid">
        {PROJECTS.map((p, i) => {
          const [bg, fg] = PROJECT_COLORS[i % PROJECT_COLORS.length];
          return (
            <a key={p.id} className="card" href={`#project-${p.id}`}>
              <div className="thumbw">
                <div className="thumb" style={{ background: bg, color: fg }}><span className="lbl">{p.name} — thumbnail</span></div>
              </div>
              <span className="n">{p.name}<span className="arr">→</span></span>
            </a>
          );
        })}
      </div>
    </main>
  );
}

function Project({ index }) {
  const p = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const [bg, fg] = PROJECT_COLORS[index % PROJECT_COLORS.length];
  return (
    <article className="wrap case" style={{ maxWidth: 920 }}>
      <a className="back" href="#projects">← Projects</a>
      <div className="cover" style={{ background: bg, color: fg }}><span className="lbl">{p.name} — cover image</span></div>
      <h1 className="h"><span className="it">{p.name}</span></h1>
      <p className="s">{p.sub}</p>
      <p className="d">{p.desc}</p>
      <div className="gal">
        {p.gallery.map((g, k) => {
          const [tb, tf] = GALLERY_TINTS[k % GALLERY_TINTS.length];
          return <div key={k} style={{ background: tb, color: tf }}><span className="lbl">{g}</span></div>;
        })}
      </div>
      <div className="next">
        <a className="cta" href={`#project-${next.id}`} style={{ color: '#fff' }}>Tiếp: {next.name} <span className="arr">→</span></a>
      </div>
    </article>
  );
}

function SipModal({ onClose }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    try { navigator.clipboard.writeText(EMAIL).catch(() => {}); } catch (e) {}
    setCopied(true);
  };
  return (
    <div className="ov" onClick={onClose}>
      <div className="dlg" role="dialog" aria-modal="true" aria-labelledby="sip-title" onClick={(e) => e.stopPropagation()}>
        <img className="cup" src="/3d/cup.png" alt="" />
        <button className="x" type="button" aria-label="Đóng" onClick={onClose}>×</button>
        <h3 id="sip-title" className="h">Have a <span className="it">sip?</span></h3>
        <p>Hey, I love talking with you guys! So if you wanna have a sip, drop me a message &lt;3</p>
        <div className="mail">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <button type="button" onClick={copy}>{copied ? 'Đã copy ✓' : 'Copy'}</button>
        </div>
      </div>
    </div>
  );
}

export default function Site() {
  const [route, setRoute] = useState({ page: 'home' });
  const [cat, setCat] = useState('Tất cả');
  const [sip, setSip] = useState(false);

  useEffect(() => {
    const sync = (scroll) => {
      setRoute(parseHash(window.location.hash));
      setSip(false);
      if (scroll) window.scrollTo(0, 0);
    };
    sync(false);
    const onHash = () => sync(true);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (!sip) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setSip(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [sip]);

  const openSip = useCallback((e) => { if (e) e.preventDefault(); setSip(true); }, []);
  const closeSip = useCallback(() => setSip(false), []);

  let view;
  if (route.page === 'writing') {
    view = <Shell onEmail={openSip}><Writing cat={cat} setCat={setCat} /></Shell>;
  } else if (route.page === 'post') {
    const post = POSTS.find((p) => p.id === route.id);
    view = <Shell onEmail={openSip}>{post ? <Post post={post} /> : <Writing cat={cat} setCat={setCat} />}</Shell>;
  } else if (route.page === 'projects') {
    view = <Shell onEmail={openSip}><Projects /></Shell>;
  } else if (route.page === 'project') {
    const i = PROJECTS.findIndex((p) => p.id === route.id);
    view = <Shell onEmail={openSip}>{i >= 0 ? <Project index={i} /> : <Projects />}</Shell>;
  } else {
    view = <Home onSip={openSip} />;
  }

  return (
    <>
      <div className="route" key={route.page + (route.id || "")}>{view}</div>
      {sip && <SipModal onClose={closeSip} />}
    </>
  );
}
