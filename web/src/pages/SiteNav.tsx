import { useEffect, useState } from 'react';
import { IconMoon, IconSun } from '../components/Icons';
import type { Route } from './util';

const LINKS: { id: Route; label: string; cta?: boolean }[] = [
  { id: 'home', label: 'Overview' },
  { id: 'simulator', label: 'Risk Simulator', cta: true },
  { id: 'ask', label: 'Ask IGNIS' },
  { id: 'explorer', label: 'Explorer' },
  { id: 'insights', label: 'Physics Lab' },
  { id: 'dashboard', label: 'Corpus' },
];

export function SiteNav({ route }: { route: Route }) {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', dark ? '#0F1115' : '#F2EFE9');
  }, [dark]);

  return (
    <header className="ex-nav" role="banner">
      <div className="ex-nav-in">
        <a className="ex-brand" href="#/">
          <span className="ex-reg-dot" aria-hidden="true" />
          <span>IGNIS</span>
          <span className="ex-brand-meta">FLAME IN FREEFALL · NASA PSI</span>
        </a>
        <nav className="ex-links" aria-label="Primary navigation">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#/${l.id === 'home' ? '' : l.id}`}
              className={`${route === l.id ? 'on' : ''}${l.cta ? ' cta' : ''}`.trim() || undefined}
              aria-current={route === l.id ? 'page' : undefined}
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            className="ex-theme-btn"
            onClick={() => setDark((v) => !v)}
            aria-label={dark ? 'Switch to bone paper light theme' : 'Switch to dark carbon plate theme'}
            title={dark ? 'Switch to bone paper light theme' : 'Switch to dark carbon plate theme'}
          >
            {dark ? <IconSun size={14} /> : <IconMoon size={14} />}
            <span>{dark ? 'Bone' : 'Dark'}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
