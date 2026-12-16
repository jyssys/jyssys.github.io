import { useState } from 'react';
import { GraduationCap, Mail, Moon, Sun } from 'lucide-react';
import { profile, news, publications } from './content';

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
          <dl className="news">{news.map(({ date, text }) => (
            <div key={date}><dt>{date}</dt><dd>{text}</dd></div>
          ))}</dl>
        </section>
        <section id="publications" aria-labelledby="publications-title" className="entry">
          <h2 id="publications-title">publications</h2>
          {publications.map(({ title, topic }) => (
            <article className="publication" key={title}>
              <span className="badge">Sample</span>
              <div><h3>{title}</h3><p>{topic}</p></div>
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
