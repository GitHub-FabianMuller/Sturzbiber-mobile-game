// Spielstände prüfen und zusammenführen. Erspielte Level gehen dabei nie verloren, es gewinnt immer der bessere Stand.
export const PRO_BIER = 10;
// Weiter kommt man bis zum Ende des jeweiligen Levels nicht, siehe meter() in index.html
const METER_BIS = { 1: 300, 2: 740, 3: 1140, 4: 1740 };
const BIERE_MAX = 200, PLAETZE = 5, WERT_MAX = 4000;

const lesen = t => { try { return JSON.parse(t); } catch { return null; } };
const ganz = n => Number.isInteger(n) && n >= 0;

function level(text, nr) {
  const a = lesen(text);
  return a && a.level === nr && a.wert >= 0 && a.s && a.s.goal > 0 ? a : null;
}
const wertung = a => (a.s.d || 0) / 40 + (a.s.biere || 0) * PRO_BIER;

export function laeufe(text) {
  const a = lesen(text);
  if (!Array.isArray(a)) return [];
  return a.filter(e => e && ganz(e.m) && ganz(e.b) && e.m <= METER_BIS[e.l] && e.b <= BIERE_MAX)
    .map(e => ({ p: e.m + e.b * PRO_BIER, m: e.m, b: e.b, l: e.l, z: Number(e.z) || 0 }))
    .sort((x, y) => y.p - x.p);
}

// Liefert den besseren der beiden Werte, oder null, wenn der neue unbrauchbar ist und es keinen alten gibt
function besser(key, alt, neu) {
  if (typeof neu !== 'string' || neu.length > WERT_MAX) return alt ?? null;
  const l = /^biber_level([234])_\d{2,4}$/.exec(key);
  if (l) {
    const a = alt && level(alt, +l[1]), n = level(neu, +l[1]);
    if (!n) return alt ?? null;
    if (!a) return neu;
    // Ein Stand mit verstellten Testreglern ersetzt nie einen, der für den Highscore zählt
    if (!!a.s.regler !== !!n.s.regler) return a.s.regler ? neu : alt;
    return wertung(n) > wertung(a) ? neu : alt;
  }
  if (/^biber_best_(L\d_)?\d{2,4}$/.test(key)) return +neu > (+alt || 0) ? neu : alt ?? null;
  if (key === 'biber_laeufe') {
    const gesehen = new Set();
    return JSON.stringify([...laeufe(alt), ...laeufe(neu)].sort((x, y) => y.p - x.p)
      .filter(e => { const k = e.z + '_' + e.p; return !gesehen.has(k) && gesehen.add(k); }).slice(0, PLAETZE));
  }
  return alt ?? null;
}

export function zusammenfuehren(alt, neu) {
  const erg = { ...alt };
  for (const [key, wert] of Object.entries(neu).slice(0, 200)) {
    const w = besser(key, Object.hasOwn(alt, key) ? alt[key] : undefined, wert);
    if (w != null) erg[key] = w;
  }
  return erg;
}
