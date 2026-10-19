import { useEffect, useRef, useState } from 'react';
import { ChevronDown, FileText, GraduationCap, Globe, Mail, Menu, X } from 'lucide-react';
import type { SVGProps } from 'react';
import ProfilePhoto from './components/ProfilePhoto';
import PixelFace from './components/PixelFace';
import { profile, publications, updates } from './content';

const sections = ['about', 'publications', 'cv'] as const;
function Github({ size = 18, strokeWidth = 1.6, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><path d="M9 19c-4 1-4-2-6-2m12 5v-4a3.5 3.5 0 0 0-1-2.7c3.3-.4 6.7-1.6 6.7-7.3A5.7 5.7 0 0 0 19 4a5.3 5.3 0 0 0-.1-4S17.6-.4 15 1.5a14 14 0 0 0-7 0C5.4-.4 4.1 0 4.1 0A5.3 5.3 0 0 0 4 4a5.7 5.7 0 0 0-1.7 4c0 5.7 3.4 6.9 6.7 7.3A3.5 3.5 0 0 0 8 18v4" transform="translate(1 1) scale(.91)" /></svg>;
}
function Linkedin({ size = 18, strokeWidth = 1.6, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7m0-10v.01M11 17v-7m0 3a3 3 0 0 1 6 0v4"/></svg>;
}
const socials = [
  { label: 'LinkedIn', href: profile.links.linkedin, Icon: Linkedin },
  { label: 'GitHub', href: profile.links.github, Icon: Github },
  { label: 'Google Scholar', href: profile.links.scholar, Icon: GraduationCap },
  { label: 'Email', href: profile.links.email, Icon: Mail },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('about');
  const [updatesOpen, setUpdatesOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { root: mainRef.current, rootMargin: '0px 0px -55% 0px', threshold: 0 });
    sections.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    const onHashChange = () => {
      const id = window.location.hash.slice(1);
      if (sections.some((section) => section === id)) {
        document.getElementById(id)?.scrollIntoView();
        setActive(id);
      }
    };
    onHashChange();
    window.addEventListener('hashchange', onHashChange);
    return () => { observer.disconnect(); window.removeEventListener('hashchange', onHashChange); };
  }, []);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) { setMenuOpen(false); menuRef.current?.focus(); }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [menuOpen]);

  const nav = <nav aria-label="Main navigation">{sections.map((id) => (
    <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}
      onClick={() => { setActive(id); setMenuOpen(false); }}>
      {id === 'cv' ? 'CV' : id.charAt(0).toUpperCase() + id.slice(1)}
    </a>
  ))}</nav>;

  return <div className="page">
    <a href="#about" className="skip-link">Skip to content</a>
    <aside className="sidebar" aria-label="Profile and navigation">
      <div className="identity">
        <a href="#about" className="name">{profile.name}</a>
        <div className="sidebar-photo"><ProfilePhoto /></div>
      </div>
      {nav}
      <footer className="sidebar-footer">
        <div className="socials">{socials.map(({ label, href, Icon }) => href
          ? <a href={href} key={label} target="_blank" rel="noreferrer" aria-label={label}><Icon size={18} strokeWidth={1.6} /></a>
          : <span key={label} role="img" aria-label={`${label}: not added yet`} title={`${label} · not added yet`}><Icon size={18} strokeWidth={1.6} /></span>
        )}</div>
        <small>© {new Date().getFullYear()} {profile.name}</small>
      </footer>
    </aside>

    <header className="mobile-header">
      <a href="#about" className="name" onClick={() => setMenuOpen(false)}>{profile.name}</a>
      <button ref={menuRef} className="menu-button" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <div id="mobile-navigation" className="mobile-navigation" hidden={!menuOpen}>{nav}</div>
    </header>

    <main ref={mainRef} id="main-content" tabIndex={-1}>
      <div className="content">
        <section id="about" aria-label="About">
          <div className="headline-row"><h1>{profile.greeting} <span>{profile.headline}</span></h1><PixelFace /></div>
          <div className="mobile-photo"><ProfilePhoto /></div>
          <div className="biography">
            <p>I am a researcher at <span className="placeholder-link">Your institution</span>, working on <strong>your research interests</strong>. This is a space to introduce your background, your current work, and the questions that inspire you. Add your education and affiliations here when you are ready.</p>
            <p>My research explores the intersection of <strong>people, ideas, and technology</strong>. I am interested in building thoughtful tools and understanding how they can make a difference. Use this paragraph to describe your approach, the methods you use, and the direction of your work.</p>
            <div className="tags">{profile.interests.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <p className="personal-note">Outside research, a few words about your interests, creative pursuits, and everyday life can go here. <span className="kaomoji">٩( ᐛ )و</span></p>
          </div>
        </section>

        <div className="updates-section">
          <div className="updates-bar">
            <button type="button" aria-expanded={updatesOpen} aria-controls="earlier-updates" onClick={() => setUpdatesOpen(!updatesOpen)}>
              <span className="update-date">{updates[0].date}</span><span>{updates[0].text}</span>
              <ChevronDown size={16} className={updatesOpen ? 'rotated' : ''} />
            </button>
            <div id="earlier-updates" hidden={!updatesOpen}>{updates.slice(1).map((update) => <div className="update-item" key={update.date}>
              <span className="update-date">{update.date}</span><span>{update.text}</span>
            </div>)}</div>
          </div>
        </div>

        <section id="publications" aria-labelledby="publications-title">
          <h2 id="publications-title">Publications</h2>
          <div className="publications">{publications.map((pub, index) => <article className="publication" key={pub.id}>
            <div className="publication-image">{pub.image
              ? <img src={pub.image} alt={`Illustration for ${pub.title}`} loading="lazy" />
              : <div className={`image-placeholder image-${index}`} role="img" aria-label="Publication image placeholder"><span>Image placeholder</span></div>
            }</div>
            <div className="publication-info">
              <div className="venue">{pub.venue}</div>
              <h3>{pub.links.Webpage ? <a href={pub.links.Webpage} target="_blank" rel="noreferrer">{pub.title}</a> : pub.title}</h3>
              <p className="authors">{pub.authors.map((author, i) => <span key={i}>{i > 0 && ', '}{author === profile.name ? <strong>{author}</strong> : author}</span>)}</p>
              <div className="publication-links">{Object.entries(pub.links).map(([label, href]) => {
                const Icon = label === 'Webpage' ? Globe : FileText;
                return href ? <a href={href} target="_blank" rel="noreferrer" key={label}><Icon size={12} />{label}</a>
                  : <span key={label} aria-label={`${label}: not added yet`} title="Not added yet"><Icon size={12} />{label}</span>;
              })}</div>
            </div>
          </article>)}</div>
          <p className="placeholder-note">Sample entries · Replace with your own publications.</p>
        </section>

        <section id="cv" aria-labelledby="cv-title">
          <h2 id="cv-title">CV</h2>
          <div className="cv-intro"><h3>Curriculum vitae</h3>{profile.cvUrl
            ? <a className="cv-download" href={profile.cvUrl} target="_blank" rel="noreferrer"><FileText size={14} />View CV (PDF)</a>
            : <span className="cv-download muted"><FileText size={14} />PDF coming soon</span>}
          </div>
          <p className="cv-description">Education, experience, and selected activities will be added here.</p>
          {['Education', 'Experience', 'Awards & service'].map((title) => <div className="cv-row" key={title}><h4>{title}</h4><span>To be added</span></div>)}
        </section>
      </div>
    </main>
  </div>;
}
