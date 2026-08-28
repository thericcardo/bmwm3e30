import ScrollReveal from '../reactbits/ScrollReveal';
import AnimatedContent from '../reactbits/AnimatedContent';

const FACTS = [
  ['Codice progetto', 'G82'],
  ['Architettura', '6 cilindri in linea'],
  ['Alimentazione', 'Biturbo TwinPower'],
  ['Trazione', 'Posteriore o M xDrive']
];

export default function Manifesto() {
  return (
    <section className="section manifesto">
      <div className="wrap">
        <div className="eyebrow">Manifesto</div>
        <ScrollReveal
          containerClassName="manifesto-rev"
          textClassName="manifesto-txt"
          baseOpacity={0.08}
          baseRotation={2}
          blurStrength={5}
        >
          Non è una coupé che accelera. È una coupé che decide. Ogni pannello serve a una cosa sola: tenere il sei cilindri incollato all'asfalto quando tutto il resto cede.
        </ScrollReveal>

        <div className="facts">
          {FACTS.map(([k, v], i) => (
            <AnimatedContent key={k} distance={60} direction="vertical" duration={0.9} ease="expo.out" delay={i * 0.08} threshold={0.2}>
              <div className="fact">
                <span className="fact-k mono">{k}</span>
                <span className="fact-v">{v}</span>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
