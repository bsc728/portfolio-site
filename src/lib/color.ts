// Project accent colours (front matter `accent`) are picked for looks, and some
// (neon green, yellow) are unreadable as text on the light card. readable()
// darkens a colour just enough to reach WCAG AA contrast (4.5:1) on the card.
const CARD_BG = '#f7f7f7';

function lum(hex: string) {
  const h = hex.replace('#', '');
  const c = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => m - n);
  return (y + 0.05) / (x + 0.05);
};

export function readable(hex: string, bg = CARD_BG, target = 4.5): string {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return hex;
  let [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(1 + i, 3 + i), 16));
  let out = hex;
  for (let f = 1; ratio(out, bg) < target && f > 0; f -= 0.02) {
    out = '#' + [r, g, b].map((v) => Math.round(v * f).toString(16).padStart(2, '0')).join('');
  }
  return out;
}
