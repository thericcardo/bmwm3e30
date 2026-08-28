import CountUp from '../reactbits/CountUp';
import SpotlightCard from '../reactbits/SpotlightCard';
import DotGrid from '../reactbits/DotGrid';
import AnimatedContent from '../reactbits/AnimatedContent';
import GradientText from '../reactbits/GradientText';

const BIG = [
  { to: 510,  suffix: 'CV',   label: 'Potenza massima',  note: 'a 6.250 giri/min' },
  { to: 650,  suffix: 'Nm',   label: 'Coppia massima',   note: 'da 2.750 a 5.500 giri' },
  { to: 3.9,  suffix: 's',    label: '0—100 km/h',       note: '3,5 s con M xDrive' },
  { to: 290,  suffix: 'km/h', label: 'Velocità massima', note: 'con M Driver’s Package' }
];

const TABLE = [
  ['Motore', 'S58B30T0 · 2.993 cm³'],
  ['Architettura', '6 cilindri in linea, biturbo'],
  ['Cambio', '8 rapporti M Steptronic'],
  ['Regime massimo', '7.200 giri/min'],
  ['Massa DIN', '1.725 kg'],
  ['Passo', '2.857 mm'],
  ['Pneumatici', '275/35 R19 — 285/30 R20'],
  ['Freni', 'M Compound · opz. carboceramici']
];

export default function Telemetry() {
  return (
    <section className="section telemetry" id="telemetria">
      <div className="telemetry-bg">
        <DotGrid dotSize={2} gap={30} baseColor="#161b24" activeColor="#e2192e" proximity={130} shockRadius={200} shockStrength={4} />
      </div>

      <div className="wrap">
        <div className="eyebrow">Capitolo 04 — Telemetria</div>
        <h2 className="h-lg tele-title">
          I numeri non<br />
          <GradientText colors={['#ffffff', '#1e6bd6', '#e2192e', '#ffffff']} animationSpeed={7} className="tele-grad">
            si discutono.
          </GradientText>
        </h2>

        <div className="tele-grid">
          {BIG.map((b, i) => (
            <AnimatedContent key={b.label} distance={70} duration={0.9} ease="expo.out" delay={i * 0.07} threshold={0.25}>
              <SpotlightCard className="tele-card" spotlightColor="rgba(226, 25, 46, 0.16)">
                <div className="tele-v">
                  <CountUp to={b.to} from={0} duration={1.9} separator="." className="tele-n" />
                  <span className="tele-u mono">{b.suffix}</span>
                </div>
                <div className="tele-l">{b.label}</div>
                <div className="tele-note mono">{b.note}</div>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>

        <div className="tele-table">
          {TABLE.map(([k, v]) => (
            <div className="trow" key={k}>
              <span className="mono trow-k">{k}</span>
              <span className="trow-line" />
              <span className="trow-v">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
