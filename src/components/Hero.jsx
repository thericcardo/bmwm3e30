import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CarSide from './CarSide';
import SplitText from '../reactbits/SplitText';
import BlurText from '../reactbits/BlurText';
import ShinyText from '../reactbits/ShinyText';
import Particles from '../reactbits/Particles';
import { prefersReduced } from '../lib/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

/* posizione di partenza di ogni componente: l'auto si compone in volo */
const INTRO = {
  chassis:    { x: 0,    y: 46,   r: 0,   s: 0.98 },
  engine:     { x: -50,  y: -80,  r: -4,  s: 0.9 },
  interior:   { x: 10,   y: 70,   r: 0,   s: 0.9 },
  glass:      { x: 0,    y: -110, r: 0,   s: 0.94 },
  quarter:    { x: 190,  y: 54,   r: 5,   s: 0.96 },
  roof:       { x: 24,   y: -150, r: 5,   s: 0.96 },
  door:       { x: -66,  y: 130,  r: -6,  s: 0.96 },
  fender:     { x: -180, y: 34,   r: -5,  s: 0.96 },
  hood:       { x: -34,  y: -132, r: -9,  s: 0.96 },
  trunk:      { x: 146,  y: -120, r: 9,   s: 0.96 },
  'bumper-f': { x: -265, y: -14,  r: -7,  s: 0.94 },
  'bumper-r': { x: 262,  y: 22,   r: 7,   s: 0.94 },
  grille:     { x: -320, y: 34,   r: -6,  s: 0.9 },
  lights:     { x: -220, y: -78,  r: -4,  s: 0.9 },
  mirror:     { x: -100, y: -96,  r: -14, s: 0.9 },
  'wheel-f':  { x: -110, y: 168,  r: -40, s: 0.86 },
  'wheel-r':  { x: 118,  y: 176,  r: 40,  s: 0.86 },
  'brake-f':  { x: -46,  y: 126,  r: 0,   s: 0.86 },
  'brake-r':  { x: 52,   y: 132,  r: 0,   s: 0.86 }
};

const SPECS = [
  ['510', 'CV'],
  ['650', 'Nm'],
  ['3.9', 's 0—100'],
  ['290', 'km/h']
];

export default function Hero({ ready }) {
  const root = useRef(null);
  const carRef = useRef(null);

  useEffect(() => {
    if (!ready) return;
    const host = carRef.current;
    if (!host) return;

    const ctx = gsap.context(() => {
      if (prefersReduced()) {
        gsap.set('.hero-car', { opacity: 1 });
        return;
      }

      const tl = gsap.timeline({ delay: 0.1 });
      tl.set('.hero-car', { opacity: 1 });

      /* montaggio: ogni pezzo arriva alla sua posizione */
      Object.entries(INTRO).forEach(([part, o], i) => {
        const el = host.querySelector(`[data-part="${part}"]`);
        if (!el) return;
        tl.from(el, {
          x: o.x,
          y: o.y,
          rotate: o.r,
          scale: o.s,
          opacity: 0,
          duration: 1.5,
          ease: 'expo.out'
        }, i * 0.045);
      });

      /* le ruote girano mentre l'auto si posa */
      tl.from(host.querySelectorAll('.spin'), {
        rotate: -260,
        duration: 1.9,
        ease: 'expo.out'
      }, 0.15);

      /* parallasse in uscita */
      gsap.to('.hero-car', {
        yPercent: 16,
        scale: 1.06,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 }
      });
      gsap.to('.hero-copy', {
        yPercent: -28,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: '60% top', scrub: 0.6 }
      });
    }, root);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero-bg">
        <Particles
          particleCount={140}
          particleSpread={14}
          speed={0.06}
          particleColors={['#1e6bd6', '#e2192e', '#8ea3c4', '#ffffff']}
          particleBaseSize={46}
          alphaParticles
          disableRotation={false}
          moveParticlesOnHover
          particleHoverFactor={0.5}
        />
      </div>
      <div className="hero-glow" />
      <div className="hero-grid" />

      <div className="hero-copy wrap">
        <div className="eyebrow">BMW · G82 · Monaco di Baviera</div>

        {ready && (
          <SplitText
            tag="h1"
            className="h-xl hero-title"
            text="M4 COMPETITION"
            delay={38}
            duration={1.1}
            ease="expo.out"
            splitType="chars"
            from={{ opacity: 0, yPercent: 110, rotateX: -70 }}
            to={{ opacity: 1, yPercent: 0, rotateX: 0 }}
            textAlign="left"
            threshold={0.05}
          />
        )}

        <div className="hero-sub">
          {ready && (
            <BlurText
              className="lead hero-lead"
              text="Sei cilindri in linea. Due turbo. Un telaio nato per la pista e omologato per la strada."
              delay={26}
              animateBy="words"
              direction="bottom"
            />
          )}
          <div className="hero-cta">
            <ShinyText text="Scorri per smontarla" speed={3} color="#7b8698" shineColor="#ffffff" className="mono hero-shiny" />
          </div>
        </div>
      </div>

      <div className="hero-car" ref={carRef}>
        <CarSide />
      </div>

      <div className="hero-specs wrap">
        {SPECS.map(([v, l]) => (
          <div className="hero-spec" key={l}>
            <span className="hero-spec-v">{v}</span>
            <span className="hero-spec-l mono">{l}</span>
          </div>
        ))}
      </div>

      <div className="scroll-cue mono"><span>SCROLL</span><i /></div>
    </section>
  );
}
