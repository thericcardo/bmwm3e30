import { useEffect, useState } from 'react';
import { scrollTo } from '../lib/scroll';

const LINKS = [
  { id: 'esploso', label: 'Esploso' },
  { id: 'apertura', label: 'Apertura' },
  { id: 'volto', label: 'Il volto' },
  { id: 'telemetria', label: 'Telemetria' },
  { id: 'colori', label: 'Colori' }
];

export default function Nav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (e, id) => {
    e.preventDefault();
    scrollTo(id);
  };

  return (
    <header className={`nav ${solid ? 'is-solid' : ''}`}>
      <a className="nav-brand" href="#top" onClick={(e) => go(e, 'top')}>
        <span className="m-stripes"><i /><i /><i /></span>
        <span className="nav-brand-txt">M4 <em>Competition</em></span>
      </a>

      <nav className="nav-links">
        {LINKS.map((l) => (
          <a key={l.id} href={`#${l.id}`} onClick={(e) => go(e, l.id)}>
            <span className="mono">{l.label}</span>
          </a>
        ))}
      </nav>

      <div className="nav-meta mono">G82 · 2021—</div>
    </header>
  );
}
