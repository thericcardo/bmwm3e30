import ScrollVelocity from '../reactbits/ScrollVelocity';

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <ScrollVelocity
        texts={['510 CV · 650 Nm · 3.9 s · 290 km/h ·', 'S58 · BITURBO · M xDrive · CFRP ·']}
        velocity={62}
        damping={44}
        stiffness={320}
        numCopies={7}
        className="marquee-txt"
      />
    </div>
  );
}
