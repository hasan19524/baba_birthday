'use client';

import { useEffect, useState } from 'react';

const sectionLinks = [
  { label: 'Introduction', href: '#top' },
  { label: 'The Man', href: '#man' },
  { label: 'Partnership', href: '#wife' },
  { label: 'Life They Built', href: '#life' },
  { label: 'Work', href: '#work' },
  { label: 'Achievement', href: '#achievement' },
  { label: 'Memories', href: '#memories' },
  { label: 'Final', href: '#final' },
];

const pageLinks = [
  { label: 'Gift', href: '/gift' },
  { label: 'One More Thing', href: '/one-more-thing' },
];

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');

  useEffect(() => {
    const sectionIds = sectionLinks.map((l) => l.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
            break;
          }
        }
      },
      { threshold: 0.2, rootMargin: '-80px 0px -60% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav className="nav">
        <a href="#top" className="nav__logo">Faiyaz</a>

        <ul className="nav__links">
          {sectionLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`nav__link ${activeSection === link.href.replace('#', '') ? 'nav__link--active' : ''}`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="nav__divider" aria-hidden="true" />
          {pageLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="nav__link nav__link--page">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="nav__toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`nav__mobile ${mobileOpen ? 'nav__mobile--open' : ''}`}>
        <div className="nav__mobile-sections">
          {sectionLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`nav__mobile-link ${activeSection === link.href.replace('#', '') ? 'nav__mobile-link--active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="nav__mobile-divider" />
        <div className="nav__mobile-pages">
          {pageLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav__mobile-link nav__mobile-link--page"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
