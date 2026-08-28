# M4 Competition — anatomia di una coupé

Sito promozionale monopagina dedicato alla **BMW M4 Competition (G82)**, costruito
attorno a un'illustrazione vettoriale originale che si scompone, si apre e cambia
livrea mentre si scorre.

> Progetto dimostrativo indipendente, non affiliato né approvato da BMW AG.
> Marchi e denominazioni citati appartengono ai rispettivi proprietari.

## Cosa fa

| Sezione | Animazione |
|---|---|
| **Hero** | L'auto si monta in volo: 19 componenti arrivano in posizione con stagger, le ruote girano. Titolo con `SplitText`. |
| **Marquee** | Banda di testo con velocità legata allo scroll (`ScrollVelocity`). |
| **Manifesto** | Rivelazione parola per parola (`ScrollReveal`) e schede dati in entrata. |
| **Capitolo 01 — Scomposizione** | Scena in pin: l'auto esplode nei suoi 19 pezzi, la "camera" arretra, otto etichette tecniche compaiono ancorate ai componenti. |
| **Capitolo 02 — Apertura** | Cofano e baule ruotano sulle cerniere reali; la portiera si apre con `rotateY` in prospettiva, i pannelli diventano trasparenti per mostrare motore e abitacolo. |
| **Capitolo 03 — Il volto** | Frontale con calandra verticale: le lamelle si aprono una a una, i fari si accendono, parallasse col mouse. |
| **Capitolo 04 — Telemetria** | Contatori animati (`CountUp`) su schede con spotlight, fondale `DotGrid` reattivo. |
| **Capitolo 05 — Livrea** | Sette vernici selezionabili: l'SVG si ricolora in tempo reale. |

## Stack

- **React 19** + **Vite**
- **[React Bits](https://reactbits.dev)** — componenti animati (MIT), vendorizzati in `src/reactbits/`
- **GSAP** + **ScrollTrigger** — scene in pin e timeline agganciate allo scroll
- **Motion** — animazioni dei componenti React Bits
- **Lenis** — scroll inerziale sincronizzato col ticker GSAP
- **OGL** — particelle del hero
- Font self-hosted (Archivo, Inter, JetBrains Mono): nessuna richiesta esterna a runtime

## Versione monofile

`standalone/` contiene la stessa pagina in **un solo file HTML**, senza build:
si apre con un doppio clic o si pubblica come artifact. Le animazioni sono
riscritte in JavaScript nativo su GSAP + ScrollTrigger (i componenti React Bits
richiedono React e non possono girare in un file autonomo).

```bash
python3 standalone/build.py   # rigenera standalone/anatomia-m4.html
```

Il generatore incorpora i due SVG e assegna identificatori distinti a ciascuna
delle quattro copie della vista laterale: senza questo passaggio tutti i
riferimenti `url(#...)` punterebbero alla prima istanza nel documento.

## Avvio

```bash
npm install
npm run dev      # sviluppo su http://localhost:5173
npm run build    # build di produzione in dist/
npm run preview  # anteprima della build
```

## Struttura

```
src/
  assets/
    car-side.svg      illustrazione laterale: ogni componente in un <g data-part>
    car-front.svg     frontale con calandra verticale
    fonts/            woff2 self-hosted
  components/         una sezione per file + CarSide / CarFront
  reactbits/          componenti React Bits vendorizzati (MIT, vedi LICENSE)
  lib/
    svgUid.js         rende univoci gli id quando l'auto è montata più volte
    useSmoothScroll.js
    scroll.js
  styles/             token, base, sezioni
```

## Note tecniche

**I due SVG dell'auto sono componenti memoizzati che non ricevono mai prop mutevoli.**
React riapplica `dangerouslySetInnerHTML` a ogni update del componente: se il markup
venisse riscritto, i nodi animati da GSAP resterebbero orfani e le animazioni
smetterebbero di avere effetto. Per lo stesso motivo le classi dinamiche (per esempio
`is-lit`) stanno su un wrapper, mai sull'SVG.

**Le cerniere sono quelle vere.** Il cofano ruota attorno alla base del parabrezza, il
baule attorno alla base del lunotto: in vista laterale è una rotazione 2D. La portiera
ruota invece attorno a un asse verticale, quindi usa `perspective() rotateY()` con
`transform-box: fill-box` e origine sul montante.

**Accessibilità.** Con `prefers-reduced-motion: reduce` lo scroll inerziale è disattivato
e ogni scena mostra direttamente il proprio stato finale invece di animarsi.
