import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CarSide from './CarSide';
import { prefersReduced } from '../lib/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

const S = 0.66; /* la "camera" arretra mentre l'auto si apre */

/* centro di ogni componente nel sistema di coordinate dell'SVG (1200 x 460) */
const CENTER = {
  chassis: [600, 250], engine: [318, 268], interior: [634, 262], glass: [660, 146],
  quarter: [930, 262], roof: [712, 119], door: [618, 266], fender: [330, 268],
  hood: [300, 194], trunk: [1005, 188], 'bumper-f': [146, 280], 'bumper-r': [1028, 312],
  grille: [112, 274], lights: [168, 220], mirror: [462, 164],
  'wheel-f': [276, 329], 'wheel-r': [872, 329], 'brake-f': [276, 329], 'brake-r': [872, 329]
};

/* vettore di esplosione di ogni componente */
const EXPLODE = {
  chassis: { x: 0, y: 0, r: 0 },
  roof: { x: 22, y: -152, r: 4 },
  glass: { x: 6, y: -104, r: 2 },
  hood: { x: -62, y: -140, r: -8 },
  trunk: { x: 152, y: -128, r: 9 },
  lights: { x: -252, y: -86, r: -4 },
  'bumper-f': { x: -302, y: -14, r: -6 },
  grille: { x: -370, y: 30, r: -4 },
  'bumper-r': { x: 252, y: 34, r: 6 },
  fender: { x: -188, y: 88, r: -5 },
  door: { x: -26, y: 152, r: -2 },
  quarter: { x: 204, y: 98, r: 5 },
  mirror: { x: -132, y: -114, r: -16 },
  'wheel-f': { x: -130, y: 152, r: -50 },
  'wheel-r': { x: 144, y: 160, r: 50 },
  'brake-f': { x: -56, y: 106, r: 0 },
  'brake-r': { x: 64, y: 114, r: 0 },
  engine: { x: -80, y: -54, r: -2 },
  interior: { x: 38, y: 80, r: 1 }
};


const LABELS = [
  { part: 'roof',      n: '01', t: 'Tetto in CFRP',        d: 'Fibra di carbonio a vista: baricentro più basso.', side: 'up' },
  { part: 'engine',    n: '02', t: 'S58 · 3.0 biturbo',    d: 'Sei cilindri in linea, 510 CV a 6.250 giri.',      side: 'down' },
  { part: 'hood',      n: '03', t: 'Cofano alleggerito',   d: 'Alluminio, nervature di irrigidimento.',           side: 'down' },
  { part: 'door',      n: '04', t: 'Porta senza cornice',  d: 'Cristalli discendenti, niente montante.',          side: 'down' },
  { part: 'brake-f',   n: '05', t: 'M Compound',           d: 'Pinze fisse a sei pistoncini, dischi forati.',     side: 'left' },
  { part: 'wheel-r',   n: '06', t: '20" posteriori',       d: 'Pneumatici 285/30 su cerchi forgiati.',            side: 'down' },
  { part: 'interior',  n: '07', t: 'Sedili M Carbon',      d: 'Guscio in carbonio: 9,6 kg risparmiati.',          side: 'right' },
  { part: 'bumper-r',  n: '08', t: 'Diffusore e scarichi',  d: 'Quattro terminali, valvole a controllo elettronico.', side: 'down' }
];

const anchor = (part) => {
  const [cx, cy] = CENTER[part];
  const e = EXPLODE[part];
  const x = 600 + (cx + e.x - 600) * S;
  const y = 230 + (cy + e.y - 230) * S;
  return { left: `${(x / 1200) * 100}%`, top: `${(y / 460) * 100}%` };
};

export default function Explode() {
  const root = useRef(null);
  const carRef = useRef(null);

  useEffect(() => {
    const host = carRef.current;
    if (!host) return;

    const ctx = gsap.context(() => {
      const carRoot = host.querySelector('.car-root');
      const reduced = prefersReduced();

      if (reduced) {
        gsap.set(carRoot, { scale: S, transformOrigin: '50% 50%' });
        Object.entries(EXPLODE).forEach(([p, o]) => {
          const el = host.querySelector(`[data-part="${p}"]`);
          if (el) gsap.set(el, { x: o.x, y: o.y, rotate: o.r });
        });
        gsap.set('.xl-label', { opacity: 1, y: 0 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.9
        }
      });

      tl.to(carRoot, { scale: S, ease: 'power1.inOut', duration: 1 }, 0);

      Object.entries(EXPLODE).forEach(([p, o], i) => {
        const el = host.querySelector(`[data-part="${p}"]`);
        if (!el) return;
        tl.to(el, { x: o.x, y: o.y, rotate: o.r, ease: 'power2.inOut', duration: 1 }, i * 0.028);
      });

      tl.to(host.querySelectorAll('.spin'), { rotate: 180, ease: 'none', duration: 1.2 }, 0);

      tl.fromTo('.xl-label',
        { opacity: 0, y: 14, filter: 'blur(6px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', stagger: 0.07, duration: 0.4, ease: 'power2.out' },
        0.75
      );

      gsap.to('.xl-count', {
        innerText: 19,
        snap: { innerText: 1 },
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.9 }
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="scene" id="esploso" ref={root}>
      <div className="scene-pin">
        <div className="scene-head wrap">
          <div className="eyebrow">Capitolo 01 — Scomposizione</div>
          <h2 className="h-lg">Diciannove pezzi,<br />una sola idea.</h2>
        </div>

        <div className="stage">
          <div className="stage-inner">
            <CarSide ref={carRef} className="stage-car" />

            <div className="xl-labels">
              {LABELS.map((l) => (
                <div className={`xl-label xl-${l.side}`} key={l.part} style={anchor(l.part)}>
                  <span className="xl-dot" />
                  <div className="xl-card">
                    <span className="xl-n mono">{l.n}</span>
                    <span className="xl-t">{l.t}</span>
                    <span className="xl-d">{l.d}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="scene-foot wrap mono">
          <span>Componenti isolati <b className="xl-count">0</b>/19</span>
          <span className="scene-hint">continua a scorrere</span>
        </div>
      </div>
    </section>
  );
}
