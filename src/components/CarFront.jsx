import { forwardRef, memo, useRef } from 'react';
import raw from '../assets/car-front.svg?raw';
import { uniquifySvg } from '../lib/svgUid';

let counter = 0;

/**
 * Vista frontale della M4 (calandra verticale, fari, prese d'aria).
 * Memoizzato come CarSide: React riapplica dangerouslySetInnerHTML a ogni
 * update del componente, cancellando le proprieta' impostate da GSAP.
 */
const CarFront = memo(
  forwardRef(function CarFront({ className = '' }, ref) {
    const html = useRef(null);
    if (html.current === null) html.current = uniquifySvg(raw, `cf${++counter}`);

    return (
      <div
        ref={ref}
        className={className}
        dangerouslySetInnerHTML={{ __html: html.current }}
      />
    );
  })
);

export default CarFront;
