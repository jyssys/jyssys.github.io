import { useState } from 'react';
import { Info, GraduationCap, Mail, Moon, Sun } from 'lucide-react';
import { profile, publications } from './content';

function PaperList({ papers }: { papers: typeof publications }) {
  return papers.map((paper) => (
            <article className="publication" key={paper.id} id={paper.id}>
              <div className="publication-preview">
                <span className="badge">{paper.badge} {paper.year}</span>
                <a href={paper.image} aria-label="View full-size Hybridiff figure">
                  <img src={paper.image} width={294} height={168} alt="Comparison of data, pipeline, and hybrid parallel processing for diffusion inference" />
                </a>
              </div>
              <div>
                <h3><a href={paper.pdf}>{paper.title}</a></h3>
                <p className="paper-authors">{paper.authors.map((author, index) => (
                  <span key={author}>{index > 0 && ', '}{author === profile.name ? <strong>{author}</strong> : author}{author === paper.correspondingAuthor && <sup>†</sup>}</span>
                ))}
                  {paper.correspondingAuthor && (
                    <span className="author-info">
                      <button type="button" aria-label="Author information" aria-describedby={`${paper.id}-author-note`}>
                        <Info size={14} aria-hidden="true" />
                      </button>
                      <span className="author-tooltip" id={`${paper.id}-author-note`} role="tooltip">
                        † Corresponding author
                      </span>
                    </span>
                  )}
                </p>
                <p>In <em>{paper.venue}</em>, {paper.year}</p>
                <div className="paper-links"><a href={paper.pdf}>PDF</a><a href={paper.code}>Code</a></div>
              </div>
            </article>
          ));
}

function PublicationsPage() {
  const [query, setQuery] = useState('');
  const terms = query.toLowerCase().trim().split(/\s+/);
  const matches = publications.filter((paper) => {
    const text = [paper.title, ...paper.authors, paper.badge, paper.venue, paper.year].join(' ').toLowerCase();
    return terms.every((term) => text.includes(term));
  });
  const years = [...new Set(matches.map((paper) => paper.year))].sort((a, b) => b - a);

  return (
    <>
      <h1>publications</h1>
      <input className="publication-filter" type="search" aria-label="Filter publications"
        placeholder="Type to filter" value={query} onChange={(event) => setQuery(event.target.value)} />
      {years.map((year) => (
        <section className="publication-year" key={year} aria-labelledby={`year-${year}`}>
          <h2 id={`year-${year}`}>{year}</h2>
          <PaperList papers={matches.filter((paper) => paper.year === year)} />
        </section>
      ))}
      {matches.length === 0 && <p role="status">No matching publications.</p>}
    </>
  );
}

export default function App() {
  const isPublications = /^\/publications(?:\/|$)/.test(window.location.pathname);
  const [dark, setDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);

  return (
    <div className="site" data-theme={dark ? 'dark' : 'light'}>
      <header className="header">
        <nav className="frame" aria-label="Main navigation">
          <a href="/" aria-current={!isPublications ? 'page' : undefined}>about</a>
          <a href="/publications/" aria-current={isPublications ? 'page' : undefined}>publications</a>
          <a href="/#cv">cv</a>
          <button type="button" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={() => setDark(!dark)}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </nav>
      </header>
      <main className="frame">
        {isPublications ? <PublicationsPage /> : <>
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
              <dd>Our paper <a href="https://huggingface.co/papers/2602.21760">{publications[0].title}</a> was accepted at CVPR 2026! 🎉🥳</dd>
            </div>
            <div>
              <dt><time dateTime="2025-09">Sep 2025</time></dt>
              <dd>I started my M.S. program at <a href="https://www.kaistdmlab.org/">Data Mining Lab (DM Lab)</a> at KAIST.</dd>
            </div>
          </dl>
        </section>
        <section id="publications" aria-labelledby="publications-title" className="entry">
          <h2 id="publications-title"><a href="/publications/">publications</a></h2>
          <PaperList papers={publications} />
        </section>
        <section id="cv" aria-labelledby="cv-title" className="entry">
          <h2 id="cv-title">cv</h2>
          <p>Coming soon.</p>
        </section>
        </>}
      </main>
      <footer><div className="frame">© Copyright 2026 {profile.name}. Last updated: <time dateTime="2026-12-16">December 16, 2026</time>.</div></footer>
    </div>
  );
}
