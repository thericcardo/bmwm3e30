#!/usr/bin/env python3
"""
Assembla la versione monofile della pagina.

Le due illustrazioni vivono in src/assets/ e vengono incorporate qui:
la vista laterale compare quattro volte (hero, esploso, apertura, livrea),
quindi ogni copia riceve identificatori interni distinti — altrimenti tutti
i riferimenti url(#...) puntano alla prima istanza presente nel documento.
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT.parent / 'src' / 'assets'
OUT = ROOT / 'anatomia-m4.html'


def uniquify(svg: str, uid: str) -> str:
    """Rende univoci gli id interni di un SVG e i riferimenti che li usano."""
    for ident in re.findall(r'\sid="([^"]+)"', svg):
        svg = (svg
               .replace(f'id="{ident}"', f'id="{ident}-{uid}"')
               .replace(f'url(#{ident})', f'url(#{ident}-{uid})')
               .replace(f'href="#{ident}"', f'href="#{ident}-{uid}"'))
    return svg


def check_colors(svg: str, label: str) -> None:
    """Un valore colore malformato viene reso nero senza alcun errore."""
    bad = [m.group(2) for m in re.finditer(r'(fill|stroke|stop-color)="([^"]*)"', svg)
           if not (m.group(2) in ('none', 'currentColor')
                   or m.group(2).startswith('url(')
                   or re.fullmatch(r'#[0-9a-fA-F]{3,8}', m.group(2)))]
    if bad:
        raise SystemExit(f'{label}: valori colore non validi -> {bad}')


def main() -> None:
    body = (ROOT / '_body.html').read_text()
    css = (ROOT / '_style.css').read_text()
    js = (ROOT / '_app.js').read_text()

    side = (SRC / 'car-side.svg').read_text()
    front = (SRC / 'car-front.svg').read_text()
    check_colors(side, 'car-side.svg')
    check_colors(front, 'car-front.svg')

    n = body.count('<!--CAR_SIDE-->')
    for i in range(1, n + 1):
        body = body.replace('<!--CAR_SIDE-->', uniquify(side, f'cs{i}'), 1)
    body = body.replace('<!--CAR_FRONT-->', uniquify(front, 'cf1'), 1)

    body = body.replace('<style>/*CSS*/</style>', '<style>\n' + css + '\n</style>')
    body = body.replace('<script>/*JS*/</script>', '<script>\n' + js + '\n</script>')

    for leftover in ('<!--CAR_SIDE-->', '<!--CAR_FRONT-->', '/*CSS*/', '/*JS*/'):
        if leftover in body:
            raise SystemExit(f'segnaposto non sostituito: {leftover}')

    OUT.write_text(body)
    print(f'{OUT.name}: {len(body) / 1024:.1f} KB, {n} viste laterali + 1 frontale')


if __name__ == '__main__':
    main()
