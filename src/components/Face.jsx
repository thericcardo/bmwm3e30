import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CarFront from './CarFront';
import DecryptedText from '../reactbits/DecryptedText';
import { prefersReduced } from '../lib/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

const NOTES = [
  ['Calandra verticale', 'Doppio rene a sviluppo verticale: più aria ai radiatori, più identità.'],
  ['Fari adattivi', 'Firma luminosa a due elementi, abbaglianti a matrice di LED.'],
  ['Prese laterali', 'Alimentano intercooler e freni anteriori.']
];

export default function Face() {
  const root = useRef(null);
  const holder = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const svg = holder.current?.querySelector('svg');
      if (!svg) return;
      const reduced = prefersReduced();

      /* le lamelle della calandra si aprono una a una */
      const slats = svg.querySelectorAll('.cf-slats path');
      const beam = svg.querySelector('.cf-beam');

      if (reduced) {
        gsap.set(slats, { scaleY: 1, opacity: 1 });
        setOn(true);
        return;
      }

      gsap.set(slats, { transformOrigin: '50% 50%', scaleY: 0, opacity: 0 });
      gsap.set(beam, { opacity: 0 });

      ScrollTrigger.create({
        trigger: root.current,
        start: 'top 65%',
        once: true,
        onEnter: () => {
          gsap.to(slats, { scaleY: 1, opacity: 1, duration: 0.7, stagger: 0.035, ease: 'expo.out' });
          gsap.to(beam, { opacity: 1, duration: 0.5, delay: 0.45, ease: 'power2.out' });
          setOn(true);
        }
      });

      /* leggera rotazione dell'auto in base allo scroll */
      gsap.fromTo(svg,
        { rotateX: 9, scale: 0.94 },
        {
          rotateX: 0, scale: 1, ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'center center', scrub: 0.8 }
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  /* parallasse col mouse */
  useEffect(() => {
    if (prefersReduced()) return;
    const el = root.current;
    const svg = holder.current?.querySelector('svg');
    if (!el || !svg) return;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - 0.5;
      const dy = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(svg, { rotateY: dx * 13, rotateX: -dy * 9, duration: 0.8, ease: 'power2.out', overwrite: 'auto' });
    };
    const onLeave = () => gsap.to(svg, { rotateY: 0, rotateX: 0, duration: 1, ease: 'power2.out' });

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <section className="section face" id="volto" ref={root}>
      <div className="wrap face-grid">
        <div className="face-copy">
          <div className="eyebrow">Capitolo 03 — Il volto</div>
          <h2 className="h-lg">Impossibile<br />non riconoscerla.</h2>
          <div className="face-notes">
            {NOTES.map(([t, d], i) => (
              <div className="face-note" key={t}>
                <span className="face-note-n mono">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="face-note-t">
                    <DecryptedText
                      text={t}
                      animateOn="view"
                      sequential
                      speed={34}
                      revealDirection="start"
                      className="dec-on"
                      encryptedClassName="dec-off"
                      characters="ABCDEFGHILMNOPQRSTUVZ0123456789/\\"
                    />
                  </h3>
                  <p className="face-note-d">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* la classe dinamica sta sul wrapper: cambiare una prop di CarFront
            farebbe riapplicare l'innerHTML a React, azzerando lo stato GSAP */}
        <div className={`face-car ${on ? 'is-lit' : ''}`}>
          <CarFront ref={holder} />
        </div>
      </div>
    </section>
  );
}
