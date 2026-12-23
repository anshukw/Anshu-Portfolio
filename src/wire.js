// The page as a time-sequence diagram, the way engineers draw network traffic: the client's lifeline
// runs down the left margin, the server's down the right, and time runs down the page.
// Backdrop draws it. Portrait lays the photo on it. Lengths are layout px, y counts from the top of the page.
import { experience, faqs, projects, services, stack } from './data';

export const clamp = (n, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
export const smooth = (a, b, n) => {
  const t = clamp((n - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export const READ = 0.58; // the present is this far down the screen (--read in index.css, from the other end)
export const PITCH = 8; // distance between messages sent back to back
export const LANES = 10; // messages the photo is split into: TCP's initial window (RFC 6928)
const START = 100; // where the first message leaves
const GAP = 10; // pause between an arrival and the answer

/* ---------- The real connection ---------- */

/** How this page got here, in ms, from the browser's own records. A reused connection or a cached page has nothing to report. */
function connection() {
  const t = performance.getEntriesByType('navigation')[0];
  if (!t) return {};
  const quic = t.nextHopProtocol === 'h3'; // runs over UDP and does its TLS handshake while connecting
  const tls = !quic && t.secureConnectionStart;
  return { quic, tls: Boolean(tls), trip: (tls || t.connectEnd) - t.connectStart, handshake: tls && t.connectEnd - tls, answer: t.responseStart - t.requestStart };
}

/* ---------- Geometry ---------- */

const drawn = { width: 0, height: 0 };

/**
 * What is on screen now. `scale` is screen px per layout px: very large screens zoom the page. `drawn` is
 * the screen height the diagram is laid out for. It ignores small changes, so nothing jumps when a phone
 * hides its address bar.
 */
export function viewOf(page) {
  const box = page.getBoundingClientRect();
  const width = page.offsetWidth;
  const scale = box.width / width;
  const height = window.innerHeight / scale;
  if (width !== drawn.width || Math.abs(height - drawn.height) > drawn.height / 4) Object.assign(drawn, { width, height });
  return { scale, left: box.left / scale, top: -box.top / scale, width, height, drawn: drawn.height };
}

/** Top of an element on the page, ignoring transforms. */
const pageTop = (el, page) => (el && el !== page.offsetParent ? el.offsetTop + pageTop(el.offsetParent, page) : 0);

/**
 * x of each lifeline and the slope of the messages between them. The database appears where the margin has
 * room for it, and `wide` margins fit a label beside the cards too. Down is time, so a slower connection
 * makes every message steeper: the slope follows this visit's own round trip.
 */
export function lifelines({ width, drawn }) {
  const column = Math.min(1200, width - (width < 640 ? 16 : 48)) - 28; // Container in ui.jsx
  const margin = (width - column) / 2;
  const roomy = margin >= 110;
  const wide = margin >= 160;
  const browser = Math.round(roomy ? Math.max(28, margin - (wide ? 132 : 106)) : margin / 2 - 2) + 0.5;
  const api = roomy ? Math.round(width - margin + (wide ? 44 : 34)) + 0.5 : width - browser;
  const run = api - browser;
  const trip = connection().trip;
  const pace = trip ? 0.7 + 0.3 * clamp(trip / 200) : 0.85;
  return { browser, api, db: roomy ? width - browser : null, wide, run, slope: (clamp(run * 0.085, 44, drawn * 0.125) * pace) / run };
}

/** The stretch of scrolling the photo is pinned for. Large screens pin the whole hero, small ones only the photo. */
export function pinOf(figure, page) {
  for (const track of [figure.closest('.hero-track'), figure.closest('.portrait-track')]) {
    const pinned = track.firstElementChild;
    const travel = track.offsetHeight - pinned.offsetHeight;
    if (travel > 40) return { start: pageTop(track, page) - parseFloat(getComputedStyle(pinned).top), travel };
  }
  return null;
}

/* ---------- The photo on the wire ---------- */

/** The photo as dots, row by row. Portrait fills this in, and Backdrop draws the dots that have landed. */
export const photo = { dots: [] };

/** Where the server starts sending it: on screen while the photo comes apart, but after everything said before it. */
export const photoTop = (pin, view, { run, slope }) =>
  Math.max(pin.start + pin.travel * 0.6 + view.drawn * 0.62, START + 7 * (run * slope + GAP) + 50);

/** How far dot i has flown (0 to 1) when the pin is p of the way through. The top row leaves first. */
export const flown = (i, p) => clamp((p - 0.44 - (i / photo.dots.length) * 0.34) / 0.22);

/** How many dots have landed by then. They land in the order they left. */
export const landed = (p) => Math.ceil(clamp((p - 0.66) / 0.34) * photo.dots.length);

/** On a short lane the dots would lie on top of each other, so only every nth one stays. */
export const spacing = (run) => Math.max(1, Math.round((2.2 * photo.dots.length) / LANES / run));

/** Where dot i lands: its lane, and how far along. The first byte sent is the furthest ahead. */
export function seat(i) {
  const perLane = Math.ceil(photo.dots.length / LANES);
  return [Math.floor(i / perLane), 1 - (i % perLane) / perLane];
}

/* ---------- What is said ---------- */

const sections = [
  { id: 'work', rows: projects.length, cards: '.deck-item', names: projects.map((p) => p.id) },
  { id: 'services', rows: services.length },
  { id: 'stack', rows: stack.length },
  { id: 'experience', rows: experience.length, cards: '.company', names: experience.map((_, i) => i + 1) },
  { id: 'faq', rows: faqs.length },
  { id: 'contact', rows: 1 },
];

/**
 * The jobs of a release, as GitHub Actions runs them. `share` is how much of the run each one takes, `beside`
 * the shorter jobs that run at the same time, and `idle` one that only waits for a person.
 */
const jobs = [
  { name: 'test', share: 0.3, beside: [0.6, 0.8] },
  { name: 'build', share: 0.3 },
  { name: 'approve', share: 0.15, idle: true },
  { name: 'deploy', share: 0.25 },
];

/** The start of the connection that delivered this page, with its real timings. The page is a file, so no database is asked. */
function opening(send, reply) {
  const { quic, tls, trip, handshake, answer } = connection();
  const took = (ms) => (ms >= 1 ? ` · ${Math.round(ms)} ms` : '');
  const page = reply(`200 OK${took(answer)}`, { wait: 26 });
  const request = send('Finished, GET /', { count: 2 });
  if (quic) return [send('ClientHello', { wait: 0 }), reply(`ServerHello${took(trip)}`), request, page];
  const tcp = [send('SYN', { wait: 0 }), reply(`SYN-ACK${took(trip)}`)];
  if (!tls) return [...tcp, send('ACK, GET /', { count: 2 }), page];
  return [...tcp, send('ACK, ClientHello', { count: 2 }), reply(`ServerHello${took(handshake)}`), request, page];
}

/**
 * Every exchange on the page, in order. An exchange starts at `y` and is a list of flights, each sent
 * `wait` px after the one before has arrived. A flight of several messages has one per item in the answer.
 */
export function conversation(page, view, lines) {
  const { browser, api, db, wide, run, slope } = lines;
  const drop = run * slope;
  const send = (label, more) => ({ from: browser, to: api, wait: GAP, label, ...more });
  const reply = (label, more) => ({ from: api, to: browser, wait: GAP, label, ...more });
  // The API asks the database before it answers.
  const lookup = db ? [{ from: api, to: db, wait: 8 }, { from: db, to: api, wait: 14 }] : [];
  const think = db ? 32 + 2 * (db - api) * slope : 14;
  const answer = (label, count) => [...lookup, reply(label, { count, wait: db ? GAP : think })];
  // A change on its way to production: it stops at every job, and the API gets it when all of them are through.
  const release = (top, bottom) => {
    const at = (i) => browser + (run * (i + 1)) / (jobs.length + 1);
    const work = bottom - top - drop;
    const steps = jobs.map((job, i) => ({ from: at(i), to: i + 1 < jobs.length ? at(i + 1) : api, wait: work * job.share, job }));
    steps.at(-1).result = 'live';
    return { y: top, release: true, flights: [{ from: browser, to: at(0), wait: 0, label: 'git push' }, ...steps] };
  };

  const all = [{ y: START, flights: opening(send, reply) }];

  const figure = document.querySelector('.hero-portrait');
  const pin = figure && pinOf(figure, page);
  if (pin) {
    const y = photoTop(pin, view, lines);
    all.push({ y: y - drop - 26, flights: [send('GET /portrait.webp', { wait: 0 })] });
    all.push({ y, pin, flights: [reply('200 OK', { wait: 0, count: LANES, faint: true })] });
  }

  for (const { id, rows, cards, names } of sections) {
    const section = document.getElementById(id);
    if (!section) continue;
    const asked = pageTop(section.querySelector('h2'), page) - 2 * drop - think + 6;
    const space = section.previousElementSibling;
    if (space?.matches('.release') && space.offsetHeight) all.push(release(pageTop(space, page) + 24, asked + drop - 26)); // live just before the next request arrives
    all.push({ y: asked, flights: [send(`GET /${id}`), ...answer('200 OK', rows)] });
    // Long sections then ask for their cards one by one. Pinned cards report a moving position, so add up their heights.
    const items = cards ? [...section.querySelectorAll(cards)] : [];
    let y = items.length ? pageTop(items[0].parentElement, page) : 0;
    items.forEach((card, i) => {
      all.push({ y: y - drop, flights: [send(wide && `GET /${id}/${names[i]}`), ...answer()] });
      y += card.offsetHeight + (parseFloat(getComputedStyle(card.parentElement).rowGap) || 0);
    });
  }
  return all;
}

/**
 * Tells the backdrop about a request the page really makes, so it is drawn as it happens. Call the result
 * with the answer, or with nothing if none came.
 */
export function onTheWire(label) {
  const tell = (detail) => window.dispatchEvent(new CustomEvent('wire', { detail }));
  const sent = performance.now();
  tell({ label });
  return (status) => tell({ done: true, answer: status && `${status} · ${Math.round(performance.now() - sent)} ms` });
}

/* ---------- Keeping text clean ---------- */

/** Line boxes of text that sits directly on the backdrop, relative to their element. */
export function measureText(selector, { scale }) {
  const range = document.createRange();
  return [...document.querySelectorAll(selector)].map((el) => {
    range.selectNodeContents(el);
    const box = el.getBoundingClientRect();
    const rows = el.matches('.marquee') ? [box] : [...range.getClientRects()].filter((r) => r.width > 4); // its words move
    return { el, rows: rows.map((r) => [(r.left - box.left) / scale, (r.top - box.top) / scale, r.width / scale, r.height / scale]) };
  });
}

/** Fades whatever is drawn behind that text, so nothing runs through the words. */
export function clearText(ctx, texts, { scale, left }, top) {
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.globalAlpha = 0.34;
  for (const { el, rows } of texts) {
    const box = el.getBoundingClientRect();
    for (const [dx, dy, w, h] of rows) {
      const x = box.left / scale - left + dx;
      const y = box.top / scale + top + dy;
      for (let k = 0; k < 6; k++) ctx.fillRect(x - 14 + k * 3, y - 7 + k * 2, w + 28 - k * 6, h + 14 - k * 4); // nested, for a soft edge
    }
  }
  ctx.restore();
}
