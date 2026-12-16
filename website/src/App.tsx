import { useState } from 'react';
import { GraduationCap, Mail, Moon, Sun } from 'lucide-react';
import { profile, publications } from './content';

export default function App() {
  const [dark, setDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);

  return (
    <div className="site" data-theme={dark ? 'dark' : 'light'}>
      <header className="header">
        <nav className="frame" aria-label="Main navigation">
          <a href="#about">about</a>
          <a href="#publications">publications</a>
          <a href="#cv">cv</a>
          <button type="button" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={() => setDark(!dark)}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </nav>
      </header>
      <main className="frame">
        <section id="about" aria-labelledby="name" className="intro">
          <h1 id="name"><strong>{profile.name.split(' ')[0]}</strong> {profile.name.split(' ').slice(1).join(' ')}</h1>
          <aside className="profile" aria-label="Contact">
            <img className="portrait" src="/profile.jpg" alt="Euisoo Jung" width={662} height={662} />
            <address className="contacts">
              <a aria-label="Email" title="Email" href={`mailto:${profile.email}`}><Mail /></a>
              <a aria-label="LinkedIn" title="LinkedIn" href={profile.linkedin}><b aria-hidden="true">in</b></a>
              <a aria-label="Google Scholar" title="Google Scholar" href={profile.scholar}><GraduationCap /></a>
            </address>
          </aside>
          <p className="bio">
            {profile.bio}{' I am a member of the '}
            <a href="https://www.kaistdmlab.org/">Data Mining Lab (DM Lab)</a>
            {', advised by '}
            <a href="https://www.kaistdmlab.org/jaegil">Prof. Jae-Gil Lee</a>.
          </p>
        </section>
        <section aria-labelledby="news-title" className="entry">
          <h2 id="news-title">news</h2>
          <dl className="news">
            <div>
              <dt><time dateTime="2026-02">Feb 2026</time></dt>
              <dd>Our paper <a href="#hybridiff">{publications[0].title}</a> was accepted at CVPR 2026! 🎉🥳</dd>
            </div>
          </dl>
        </section>
        <section id="publications" aria-labelledby="publications-title" className="entry">
          <h2 id="publications-title">publications</h2>
          {publications.map((paper) => (
            <article className="publication" key={paper.id} id={paper.id}>
              <div className="publication-preview">
                <span className="badge">{paper.badge}</span>
                <a href={paper.image} aria-label="View full-size Hybridiff figure">
                  <img src={paper.image} width={294} height={168} alt="Comparison of data, pipeline, and hybrid parallel processing for diffusion inference" />
                </a>
              </div>
              <div>
                <h3><a href={paper.pdf}>{paper.title}</a></h3>
                <p className="paper-authors">{paper.authors.map((author, index) => (
                  <span key={author}>{index > 0 && ', '}{author === profile.name ? <strong>{author}</strong> : author}</span>
                ))}</p>
                <p>In <em>{paper.venue}</em>, {paper.year}</p>
                <div className="paper-links"><a href={paper.pdf}>PDF</a><a href={paper.code}>Code</a></div>
              </div>
            </article>
          ))}
        </section>
        <section id="cv" aria-labelledby="cv-title" className="entry">
          <h2 id="cv-title">cv</h2>
          <p>Coming soon.</p>
        </section>
      </main>
      <footer><div className="frame">© Copyright 2026 {profile.name}. Last updated: <time dateTime="2026-12-16">December 16, 2026</time>.</div></footer>
    </div>
  );
}
