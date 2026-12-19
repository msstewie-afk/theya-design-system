// Story-test helper (issue #166): how far a leading icon's drawing sits from
// the optical middle of its label's line, in px (positive = icon too low).
// The label's optical middle is half the cap height above the baseline; the
// baseline is found from the font's ascent/descent inside the text's line box.

function capMiddle(textNode: Text): number {
  const parent = textNode.parentElement!;
  const cs = getComputedStyle(parent);
  const range = document.createRange();
  range.selectNodeContents(textNode);
  const line = range.getBoundingClientRect();
  const ctx = document.createElement('canvas').getContext('2d')!;
  ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  const m = ctx.measureText('H');
  const ascent = m.fontBoundingBoxAscent;
  const descent = m.fontBoundingBoxDescent;
  const baseline = line.top + (line.height - (ascent + descent)) / 2 + ascent;
  return baseline - m.actualBoundingBoxAscent / 2;
}

function drawingMiddle(svg: SVGSVGElement): number {
  let top = Infinity;
  let bottom = -Infinity;
  svg.querySelectorAll('path, line, polyline, polygon, circle, ellipse, rect').forEach((shape) => {
    const r = shape.getBoundingClientRect();
    if (!r.height && !r.width) return;
    top = Math.min(top, r.top);
    bottom = Math.max(bottom, r.bottom);
  });
  return (top + bottom) / 2;
}

/** Offset (px) between the icon drawing's middle and the label's cap middle inside `el`. */
export function iconLineOffset(el: Element): number {
  const svg = el.querySelector('svg') as SVGSVGElement;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.textContent?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) });
  const text = walker.nextNode() as Text;
  return Math.round((drawingMiddle(svg) - capMiddle(text)) * 100) / 100;
}

/** Rendered size (px) of the icon's box. */
export function iconBox(el: Element): number {
  return Math.round(el.querySelector('svg')!.getBoundingClientRect().height * 100) / 100;
}
