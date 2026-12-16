import { GraduationCap, Mail } from 'lucide-react';
import { profile } from './content';

export default function App() {
  return (
    <>
      <header className="header">
        <nav className="frame" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#publications">Publications</a>
          <a href="#cv">CV</a>
        </nav>
      </header>
      <main className="frame">
        <section id="about" aria-labelledby="name" className="intro">
          <div>
            <h1 id="name">{profile.name}</h1>
            <address className="contacts">
              <a href={`mailto:${profile.email}`}><Mail size={16} aria-hidden="true" />Email</a>
              <a href={profile.linkedin}>LinkedIn</a>
              <a href={profile.scholar}><GraduationCap size={18} aria-hidden="true" />Google Scholar</a>
            </address>
          </div>
          <div className="monogram" aria-hidden="true">EJ</div>
        </section>
        <section id="publications" aria-labelledby="publications-title" className="entry">
          <h2 id="publications-title">Publications</h2>
          <p><a href={profile.scholar}>View publications on Google Scholar ↗</a></p>
        </section>
        <section id="cv" aria-labelledby="cv-title" className="entry">
          <h2 id="cv-title">CV</h2>
          <p>Coming soon.</p>
        </section>
      </main>
      <footer className="frame">© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}
