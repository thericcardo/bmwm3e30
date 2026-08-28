import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CarSide from './CarSide';
import { prefersReduced } from '../lib/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
/* progresso di una fase all'interno del progresso globale */
const seg = (p, a, b) => clamp01((p - a) / (b - a));
/* ease morbido in entrata e uscita */
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const PHASES = [
  { k: 'cofano',  n: '01', t: 'Cofano',   d: 'Sotto: il sei cilindri S58, biturbo, basamento chiuso e albero forgiato.', a: 0.02, b: 0.30 },
  { k: 'porta',   n: '02', t: 'Portiera', d: 'Cristalli senza cornice, sedili a guscio, cinture M a contrasto.',        a: 0.30, b: 0.58 },
  { k: 'baule',   n: '03', t: 'Baule',    d: 'Spoiler integrato nel portellone e 440 litri di carico utile.',           a: 0.58, b: 0.82 }
];

export default function Doors() {
  const root = useRef(null);
  const carRef = useRef(null);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const host = carRef.current;
    if (!host) return;

    const q = (p) => host.querySelector(`[data-part="${p}"]`);
    const hood = q('hood');
    const door = q('door');
    const trunk = q('trunk');
    const mirror = q('mirror');
    const fender = q('fender');
    const quarter = q('quarter');
    const engine = q('engine');
    const interior = q('interior');
    const carRoot = host.querySelector('.car-root');
    const spins = host.querySelectorAll('.spin');

    /* i perni: cofano incernierato sul parabrezza, baule sul lunotto, porta sul montante A */
    if (hood) hood.style.transformOrigin = '100% 100%';
    if (trunk) trunk.style.transformOrigin = '0% 100%';
    if (door) door.style.transformOrigin = '0% 50%';
    if (mirror) mirror.style.transformOrigin = '-8% 50%';

    const render = (p) => {
      const h = ease(seg(p, 0.02, 0.30));
      const d = ease(seg(p, 0.30, 0.58));
      const t = ease(seg(p, 0.58, 0.82));
      const z = seg(p, 0, 1);

      if (hood) hood.style.transform = `rotate(${30 * h}deg)`;
      if (trunk) trunk.style.transform = `rotate(${-25 * t}deg)`;
      if (door) door.style.transform = `perspective(1100px) rotateY(${-60 * d}deg)`;
      if (mirror) mirror.style.transform = `perspective(1100px) rotateY(${-60 * d}deg)`;

      /* i pannelli diventano trasparenti per mostrare cio' che coprono */
      if (fender) fender.style.opacity = String(1 - 0.86 * h);
      if (engine) engine.style.opacity = String(0.25 + 0.75 * h);
      if (quarter) quarter.style.opacity = String(1 - 0.4 * t);
      if (interior) interior.style.opacity = String(0.3 + 0.7 * d);

      if (carRoot) {
        carRoot.style.transformOrigin = '50% 50%';
        carRoot.style.transform = `scale(${1 - 0.06 * z}) translateX(${-3 * z}%)`;
      }
      spins.forEach((s) => { s.style.transform = `rotate(${-42 * z}deg)`; });

      const idx = p < 0.30 ? 0 : p < 0.58 ? 1 : 2;
      setPhase(idx);
    };

    if (prefersReduced()) {
      render(0.9);
      return;
    }

    const st = ScrollTrigger.create({
      trigger: root.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.8,
      onUpdate: (self) => render(self.progress)
    });
    render(0);

    return () => st.kill();
  }, []);

  return (
    <section className="scene scene-doors" id="apertura" ref={root}>
      <div className="scene-pin">
        <div className="scene-head wrap">
          <div className="eyebrow">Capitolo 02 — Apertura</div>
          <h2 className="h-lg">Si apre come<br />si guida.</h2>
        </div>

        <div className="stage">
          <div className="stage-inner">
            <div className="stage-light" />
            <CarSide ref={carRef} className="stage-car" />
          </div>
        </div>

        <div className="phases wrap">
          {PHASES.map((f, i) => (
            <div className={`phase ${phase === i ? 'is-on' : ''}`} key={f.k}>
              <span className="phase-n mono">{f.n}</span>
              <div>
                <h3 className="phase-t">{f.t}</h3>
                <p className="phase-d">{f.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
