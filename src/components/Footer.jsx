import StarBorder from '../reactbits/StarBorder';
import Magnet from '../reactbits/Magnet';
import ShinyText from '../reactbits/ShinyText';
import SplitText from '../reactbits/SplitText';
import { scrollTo } from '../lib/scroll';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <SplitText
          tag="h2"
          className="h-xl footer-big"
          text="M4"
          delay={110}
          duration={1.3}
          ease="expo.out"
          splitType="chars"
          from={{ opacity: 0, yPercent: 120 }}
          to={{ opacity: 1, yPercent: 0 }}
          textAlign="center"
          threshold={0.3}
        />

        <p className="lead footer-lead">
          Il resto lo racconta il rumore del sei cilindri a 7.200 giri.
        </p>

        <Magnet padding={70} magnetStrength={4}>
          <button type="button" className="footer-cta-btn" onClick={() => scrollTo(null)}>
            <StarBorder color="#e2192e" speed="5s" thickness={2} className="footer-cta">
              <ShinyText text="Torna in cima" speed={3} color="#dfe4ec" shineColor="#ffffff" />
            </StarBorder>
          </button>
        </Magnet>

        <div className="footer-meta">
          <span className="m-stripes"><i /><i /><i /></span>
          <p className="mono footer-disc">
            Progetto dimostrativo indipendente, non affiliato né approvato da BMW AG.
            Marchi e denominazioni citati appartengono ai rispettivi proprietari.
          </p>
          <p className="mono footer-credits">
            Animazioni: React Bits · GSAP · Motion · Lenis · illustrazioni vettoriali originali
          </p>
        </div>
      </div>
    </footer>
  );
}
