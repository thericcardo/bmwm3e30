import { useState } from 'react';
import CarSide from './CarSide';
import Magnet from '../reactbits/Magnet';
import FadeContent from '../reactbits/FadeContent';

const PAINTS = [
  { id: 'alpine',   name: 'Alpinweiß',            code: '300',  hex: '#eef0f3', dark: false },
  { id: 'saopaulo', name: 'São Paulo Yellow',     code: 'C4A',  hex: '#e0be1c', dark: false },
  { id: 'isleofman',name: 'Isle of Man Green',    code: 'C4E',  hex: '#26402f', dark: true  },
  { id: 'toronto',  name: 'Toronto Red',          code: 'A96',  hex: '#9d1421', dark: true  },
  { id: 'portimao', name: 'Frozen Portimao Blue', code: 'P7T',  hex: '#39678f', dark: true  },
  { id: 'sapphire', name: 'Saphirschwarz',        code: '475',  hex: '#191c21', dark: true  },
  { id: 'brooklyn', name: 'Brooklyn Grey',        code: 'C55',  hex: '#565d65', dark: true  }
];

export default function Colors() {
  const [sel, setSel] = useState(0);
  const paint = PAINTS[sel];

  return (
    <section className="section colors" id="colori" style={{ '--paint': paint.hex }}>
      <div className="wrap">
        <div className="colors-head">
          <div>
            <div className="eyebrow">Capitolo 05 — Livrea</div>
            <h2 className="h-lg">Sette modi<br />di dire M4.</h2>
          </div>
          <div className="colors-read">
            <FadeContent key={paint.id} duration={520} blur>
              <div className="colors-name">{paint.name}</div>
              <div className="colors-code mono">Codice {paint.code} · {paint.hex.toUpperCase()}</div>
            </FadeContent>
          </div>
        </div>

        <div className={`colors-car ${paint.dark ? 'is-dark' : ''}`}>
          <div className="colors-floor" />
          <CarSide />
        </div>

        <div className="swatches">
          {PAINTS.map((p, i) => (
            <Magnet key={p.id} padding={40} magnetStrength={5} wrapperClassName="sw-wrap">
              <button
                className={`sw ${i === sel ? 'is-on' : ''}`}
                style={{ '--sw': p.hex }}
                onClick={() => setSel(i)}
                aria-label={p.name}
                aria-pressed={i === sel}
              >
                <span className="sw-dot" />
                <span className="sw-name mono">{p.name}</span>
              </button>
            </Magnet>
          ))}
        </div>
      </div>
    </section>
  );
}
