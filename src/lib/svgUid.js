/**
 * Rende univoci gli id interni di un SVG inline.
 * Necessario perche' la stessa auto viene montata in piu' sezioni:
 * senza questo, tutti i riferimenti url(#...) puntano alla prima istanza.
 */
export function uniquifySvg(svg, uid) {
  const ids = [...svg.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  let out = svg;
  for (const id of ids) {
    out = out
      .split(`id="${id}"`).join(`id="${id}-${uid}"`)
      .split(`url(#${id})`).join(`url(#${id}-${uid})`)
      .split(`href="#${id}"`).join(`href="#${id}-${uid}"`);
  }
  return out;
}
