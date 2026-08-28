import { forwardRef, memo, useRef } from 'react';
import raw from '../assets/car-side.svg?raw';
import { uniquifySvg } from '../lib/svgUid';

let counter = 0;

/**
 * Vista laterale della M4: SVG inline con ogni componente isolato in un <g data-part>.
 * Il markup viene calcolato una volta sola per istanza e non cambia mai:
 * se la stringa cambiasse, React riscriverebbe l'innerHTML e i nodi animati
 * da GSAP resterebbero orfani (animazioni apparentemente "morte").
 */
const CarSide = memo(
  forwardRef(function CarSide({ className = '', style }, ref) {
    const html = useRef(null);
    if (html.current === null) html.current = uniquifySvg(raw, `cs${++counter}`);

    return (
      <div
        ref={ref}
        className={`car-holder ${className}`}
        style={style}
        dangerouslySetInnerHTML={{ __html: html.current }}
      />
    );
  })
);

export default CarSide;
