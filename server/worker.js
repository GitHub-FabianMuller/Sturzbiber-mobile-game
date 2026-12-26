// Server bei Cloudflare: lässt nur Eingeladene ins Spiel, führt die gemeinsame Bestenliste und sichert Spielstände.
import { zusammenfuehren, laeufe } from './stand.js';
import { KEINE_EINLADUNG, VERWALTUNG } from './seiten.js';

const ALTE_SEITE = 'https://github-fabianmuller.github.io';
// Schrift, Logo und Symbole braucht auch die Seite ohne Einladung. Das Handy holt das Symbol für den Homescreen ohne Cookie.
const OFFEN = /^\/assets\/(icons\/[\w.-]+|logo\.webp|londrina-900\.woff2|work-sans-600\.woff2)$/;
const CODE = /^[a-z2-9]{20}$/;
const ZEICHEN = 'abcdefghijkmnpqrstuvwxyz23456789';

const json = (daten, status = 200, kopf = {}) => Response.json(daten, { status, headers: { 'cache-control': 'no-store', ...kopf } });
const seite = (html, status = 200) => new Response(html, { status, headers: { 'content-type': 'text/html;charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'referrer-policy': 'no-referrer' } });
const keks = code => `einladung=${code}; Path=/; Max-Age=34560000; HttpOnly; Secure; SameSite=Lax`;
// 32 Zeichen, deshalb ist jeder Rest gleich wahrscheinlich
const neuerCode = () => [...crypto.getRandomValues(new Uint8Array(20))].map(b => ZEICHEN[b % 32]).join('');
const nameAus = t => typeof t === 'string' ? t.replace(/[\p{C}\s]+/gu, ' ').trim().slice(0, 16).trim() : '';

// Die Spieldateien liegen beim Server selbst. Solange das Repo öffentlich ist, kann er sie auch von der Testseite holen (QUELLE).
function datei(env, req) {
  if (env.ASSETS) return env.ASSETS.fetch(req);
  const kopf = {}, etag = req.headers.get('if-none-match');
  if (etag) kopf['if-none-match'] = etag;
  return fetch(env.QUELLE + new URL(req.url).pathname, { headers: kopf, cf: { cacheTtlByStatus: { '200-299': 30, '300-599': 0 } } });
}

const person = (db, code) => CODE.test(code || '')
  ? db.prepare('SELECT id, code, name, admin FROM personen WHERE code = ? AND gesperrt = 0').bind(code).first() : null;

async function koerper(req) {
  const t = await req.text();
  if (t.length > 100000) return null;
  try { const a = JSON.parse(t); return a && typeof a === 'object' ? a : null; } catch { return null; }
}

async function sichern(db, id, neu) {
  // Schreiben zwei Geräte gleichzeitig, wird mit dem neueren Stand noch einmal zusammengeführt
  for (let i = 0; i < 5; i++) {
    const { spielstand } = await db.prepare('SELECT spielstand FROM personen WHERE id = ?').bind(id).first();
    const daten = zusammenfuehren(JSON.parse(spielstand), neu), text = JSON.stringify(daten);
    if (text === spielstand) return daten;
    const b = laeufe(daten.biber_laeufe)[0] || { p: 0, m: 0, b: 0, l: 0 };
    const r = await db.prepare('UPDATE personen SET spielstand = ?, punkte = ?, meter = ?, biere = ?, level = ? WHERE id = ? AND spielstand = ?')
      .bind(text, b.p, b.m, b.b, b.l, id, spielstand).run();
    if (r.meta.changes) return daten;
  }
  return null;
}

async function api(req, url, env, ich) {
  const db = env.DB, weg = req.method + ' ' + url.pathname;
  if (weg === 'GET /api/bestenliste') {
    const { results } = await db.prepare('SELECT id, name, punkte p, meter m, biere b, level l FROM personen WHERE punkte > 0 AND gesperrt = 0 ORDER BY punkte DESC, id LIMIT 100').all();
    return json({ name: ich.name, liste: results.map(({ id, ...e }) => ({ ...e, ich: id === ich.id })) });
  }
  if (req.method !== 'POST') return json({ fehler: 'Unbekannt' }, 404);
  // Nur die eigene Seite darf etwas ändern
  if (req.headers.get('origin') !== url.origin) return json({ fehler: 'Nicht erlaubt' }, 403);
  const k = await koerper(req);
  if (!k) return json({ fehler: 'Unlesbar' }, 400);
  if (weg === 'POST /api/spielstand') {
    const daten = await sichern(db, ich.id, k.daten || {});
    return daten ? json({ daten }) : json({ fehler: 'Bitte noch einmal' }, 503);
  }
  if (weg === 'POST /api/name') {
    const name = nameAus(k.name);
    if (!name) return json({ fehler: 'Name fehlt' }, 400);
    await db.prepare('UPDATE personen SET name = ? WHERE id = ?').bind(name, ich.id).run();
    return json({ name });
  }
  if (!ich.admin) return json({ fehler: 'Nicht erlaubt' }, 403);
  if (weg === 'POST /api/verwaltung/liste') {
    const { results } = await db.prepare('SELECT id, code, name, admin, gesperrt, punkte FROM personen ORDER BY id DESC').all();
    return json({ personen: results });
  }
  if (weg === 'POST /api/verwaltung/neu') {
    const name = nameAus(k.name);
    if (!name) return json({ fehler: 'Name fehlt' }, 400);
    const code = neuerCode();
    await db.prepare('INSERT INTO personen (code, name) VALUES (?, ?)').bind(code, name).run();
    return json({ code, name });
  }
  if (weg === 'POST /api/verwaltung/sperren') {
    // Gesperrt wird nur der Zugang. Punkte und Spielstand bleiben für eine spätere Freigabe erhalten.
    await db.prepare('UPDATE personen SET gesperrt = ? WHERE id = ? AND admin = 0').bind(k.gesperrt ? 1 : 0, Number(k.id) || 0).run();
    return json({ ok: true });
  }
  return json({ fehler: 'Unbekannt' }, 404);
}

// Umzug: Die alte Adresse schickt den Spielstand zusammen mit dem Einladungscode
async function umzug(req, env) {
  const kopf = { 'access-control-allow-origin': ALTE_SEITE, 'access-control-allow-headers': 'content-type', vary: 'origin' };
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: kopf });
  if (req.method !== 'POST') return json({ fehler: 'Unbekannt' }, 404, kopf);
  const k = await koerper(req), wer = k && await person(env.DB, k.code);
  if (!wer) return json({ fehler: 'Einladung unbekannt' }, 401, kopf);
  return await sichern(env.DB, wer.id, k.daten || {}) ? json({ name: wer.name }, 200, kopf) : json({ fehler: 'Bitte noch einmal' }, 503, kopf);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url), pfad = url.pathname;
    if (OFFEN.test(pfad)) return datei(env, req);
    if (pfad === '/api/umzug') return umzug(req, env);

    const link = /^\/e\/([^/]+)\/?$/.exec(pfad);
    if (link) {
      const wer = await person(env.DB, link[1].toLowerCase());
      if (!wer) return seite(KEINE_EINLADUNG, 403);
      return new Response(null, { status: 302, headers: { location: '/', 'set-cookie': keks(wer.code), 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' } });
    }

    // Das Handy lädt das Manifest ohne Cookie, deshalb steht der Code in seiner Adresse
    const manifest = pfad === '/manifest.webmanifest';
    const cookie = /(?:^|;\s*)einladung=([a-z2-9]+)/.exec(req.headers.get('cookie') || '');
    const ich = await person(env.DB, manifest ? url.searchParams.get('e') : cookie && cookie[1]);
    if (!ich) return pfad.startsWith('/api/') || manifest ? json({ fehler: 'Keine Einladung' }, 401) : seite(KEINE_EINLADUNG, 403);

    if (manifest) {
      const m = await (await datei(env, new Request(url.origin + pfad))).json();
      // So startet das Spiel vom Homescreen immer mit der eigenen Einladung, auch wenn der Speicher dort leer ist
      return json({ ...m, id: '/', scope: '/', start_url: '/e/' + ich.code }, 200, { 'content-type': 'application/manifest+json' });
    }
    if (pfad.startsWith('/api/')) return api(req, url, env, ich);
    if (pfad === '/verwaltung') return ich.admin ? seite(VERWALTUNG) : seite(KEINE_EINLADUNG, 403);

    if (pfad !== '/' && pfad !== '/index.html') {
      const inhalt = await datei(env, req), kopf = new Headers(inhalt.headers);
      // Nur auf dem eigenen Handy zwischenspeichern
      kopf.set('cache-control', 'private, no-cache');
      return new Response(inhalt.body, { status: inhalt.status, headers: kopf });
    }
    const antwort = await datei(env, new Request(url.origin + '/'));
    const r = new HTMLRewriter()
      .on('link[rel=manifest]', { element(e) { e.setAttribute('href', '/manifest.webmanifest?e=' + ich.code); } })
      .on('head', { element(e) { e.append(`<meta name="robots" content="noindex"><meta name="referrer" content="no-referrer"><meta name="spieler" content="${ich.id}"${ich.admin ? ' data-admin="1"' : ''}>`, { html: true }); } })
      .transform(antwort);
    const kopf = new Headers(r.headers);
    kopf.set('cache-control', 'no-store'); kopf.delete('etag'); kopf.append('set-cookie', keks(ich.code));
    return new Response(r.body, { status: r.status, headers: kopf });
  }
};
