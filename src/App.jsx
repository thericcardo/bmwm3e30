import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSmoothScroll } from './lib/useSmoothScroll';

import Preloader from './components/Preloader';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Manifesto from './components/Manifesto';
import Explode from './components/Explode';
import Doors from './components/Doors';
import Face from './components/Face';
import Telemetry from './components/Telemetry';
import Colors from './components/Colors';
import Footer from './components/Footer';
import ClickSpark from './reactbits/ClickSpark';

export default function App() {
  const [ready, setReady] = useState(false);
  const onDone = useCallback(() => setReady(true), []);

  useSmoothScroll(true);

  useEffect(() => {
    if (!ready) return;
    const id = setTimeout(() => ScrollTrigger.refresh(), 260);
    return () => clearTimeout(id);
  }, [ready]);

  useEffect(() => {
    document.body.style.overflow = ready ? '' : 'hidden';
  }, [ready]);

  return (
    <>
      <ClickSpark sparkColor="#e2192e" sparkSize={9} sparkRadius={19} sparkCount={9} duration={430} />
      {!ready && <Preloader onDone={onDone} />}
      <Nav />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <Manifesto />
        <Explode />
        <Doors />
        <Face />
        <Telemetry />
        <Colors />
      </main>
      <Footer />
      <div className="grain" />
      <div className="vignette" />
    </>
  );
}
