let lenis = null;

export const registerLenis = (instance) => { lenis = instance; };

/** Scroll fluido verso un elemento (o in cima), coerente con Lenis quando attivo. */
export const scrollTo = (target) => {
  const el = typeof target === 'string' ? document.getElementById(target) : target;
  if (lenis) {
    lenis.scrollTo(el ?? 0, { duration: 1.35 });
    return;
  }
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  else window.scrollTo({ top: 0, behavior: 'smooth' });
};
