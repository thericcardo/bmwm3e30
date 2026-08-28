import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const LINES = ['S58B30T0', 'BITURBO 3.0', '510 CV', 'READY'];

export default function Preloader({ onDone }) {
  const root = useRef(null);
  const [pct, setPct] = useState(0);
  const [line, setLine] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counter = { v: 0 };
      const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

      tl.to(counter, {
        v: 100,
        duration: 2.2,
        onUpdate: () => {
          const v = Math.round(counter.v);
          setPct(v);
          setLine(Math.min(LINES.length - 1, Math.floor(v / 26)));
        }
      })
        .to('.pl-bar span', { scaleX: 1, duration: 2.2, ease: 'power1.inOut' }, 0)
        .to('.pl-fade', { opacity: 0, y: -18, duration: 0.45, ease: 'power2.in' }, '-=0.1')
        .to('.pl-curtain', {
          scaleY: 0,
          transformOrigin: 'top',
          duration: 0.85,
          stagger: 0.06,
          ease: 'expo.inOut'
        }, '-=0.15')
        .add(() => onDone?.(), '-=0.35')
        .add(() => setGone(true));
    }, root);

    return () => ctx.revert();
  }, [onDone]);

  if (gone) return null;

  return (
    <div className="pl" ref={root} aria-hidden="true">
      <div className="pl-curtains">
        {Array.from({ length: 5 }).map((_, i) => (
          <div className="pl-curtain" key={i} />
        ))}
      </div>

      <div className="pl-fade pl-inner">
        <div className="m-stripes"><i /><i /><i /></div>
        <div className="pl-num mono">{String(pct).padStart(3, '0')}</div>
        <div className="pl-bar"><span /></div>
        <div className="pl-line mono">{LINES[line]}</div>
      </div>
    </div>
  );
}
