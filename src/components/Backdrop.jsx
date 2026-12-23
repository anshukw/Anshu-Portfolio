import { useEffect, useRef } from 'react';
import { PITCH, READ, clamp, clearText, conversation, lifelines, measureText, viewOf } from '../wire';

const OVERSCAN = 200; // px drawn beyond the screen, so fast scrolling never shows an edge
const TEXT = '.hero-copy > *, .tools-label, .marquee, main h2, .scrub'; // sits right on the backdrop
const CARDS = '.hero-portrait > .portrait-card:first-child, .deck-item'; // cover it

/**
 * The wire behind the page. Down the page is forward in time, so the finished diagram only has to be
 * lit up to the reading line: what is above it has happened, and what crosses it is on its way.
 * Scrolling back rewinds it.
 */
export default function Backdrop() {
  const pageRef = useRef(null);
  const canvasRef = useRef(null);
  const lightRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let view, lines, talk, texts, cards, density;
    let raf = 0;
    let last = 0;
    let present = null; // how far the diagram has got, in page px
    let light = 0;

    const layout = () => {
      view = viewOf(page);
      lines = lifelines(view);
      talk = conversation(page, view, lines);
      texts = measureText(TEXT, view);
      cards = [...document.querySelectorAll(CARDS)];
      if (still) light = view.width / 2;

      density = Math.min((window.devicePixelRatio || 1) * view.scale, 2);
      const height = Math.ceil(view.height) + 2 * OVERSCAN;
      const [w, h] = [Math.round(view.width * density), Math.round(height * density)];
      if (canvas.width !== w || canvas.height < h) Object.assign(canvas, { width: w, height: h }); // this also wipes it, so not for every resize
      Object.assign(canvas.style, { width: `${view.width}px`, height: `${canvas.height / density}px` });
      ctx.setTransform(density, 0, 0, density, 0, 0);
    };

    /** How much time passes while a message crosses, in px down the page. */
    const fall = (f) => Math.abs(f.to - f.from) * lines.slope;

    /** Goes through an exchange in the order things happen. `visit` gets each flight, when it is sent, how many messages it has and what came before. */
    const follow = (exchange, visit) => {
      let y = exchange.y;
      for (const f of exchange.flights) {
        const count = f.count ?? 1;
        const sent = y + f.wait;
        visit(f, sent, count, y);
        y = sent + (count - 1) * PITCH + fall(f);
      }
    };

    const draw = (time) => {
      raf = 0;
      const step = Math.min(100, time - (last || time));
      const ease = (ms) => 1 - Math.exp(-step / ms); // the same pace at any refresh rate
      last = time;
      view = viewOf(page);
      const height = parseFloat(canvas.style.height);
      const reading = view.top + view.height * READ;
      present = still ? view.top + height * 2 : clamp((present ?? view.top) + (reading - (present ?? view.top)) * ease(160), reading - view.height, reading + view.height);

      // The canvas is part of the page, so between frames it scrolls with the content instead of lagging behind it.
      const top = Math.round(clamp(view.top - OVERSCAN, 0, Math.max(0, page.offsetHeight - height)));
      canvas.style.transform = `translateY(${top}px)`;
      const near = talk.filter((e) => e.y < top + height && e.y + 700 > top);
      ctx.clearRect(0, 0, view.width, height);
      ctx.save();
      ctx.translate(0, -top);
      ctx.lineWidth = 1;

      // White that is faint in the past, bright at the present, and not there yet after it.
      const upToNow = (past, now, tail) => {
        const g = ctx.createLinearGradient(0, present - tail, 0, present);
        g.addColorStop(0, `rgba(255,255,255,${past})`);
        g.addColorStop(0.999, `rgba(255,255,255,${now})`);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        return g;
      };

      const heads = []; // x of everything on its way
      const labels = [];
      const busy = [];
      for (const faint of [false, true]) {
        ctx.beginPath();
        for (const exchange of near) {
          follow(exchange, (f, sent, count, before) => {
            for (let i = 0; i < count; i++) {
              if (Boolean(i) !== faint) continue;
              const start = sent + i * PITCH;
              ctx.moveTo(f.from, start);
              ctx.lineTo(f.to, start + fall(f));
              const t = (present - start) / fall(f);
              if (t > 0 && t < 1) heads.push(f.from + (f.to - f.from) * t);
            }
            if (faint) return;
            if (f.label) labels.push([f, sent, f.label]);
            if (f.from !== lines.browser) busy.push([f.from, before, sent + (count - 1) * PITCH]);
          });
        }
        ctx.strokeStyle = faint ? upToNow(0.11, 0.6, 14) : upToNow(0.21, 1, 14);
        ctx.stroke();
      }

      ctx.fillStyle = '#fff';
      const nearby = texts.filter(({ el }) => {
        const box = el.getBoundingClientRect();
        return box.bottom > -OVERSCAN * view.scale && box.top < window.innerHeight + OVERSCAN * view.scale;
      });
      const taken = [...nearby.map(({ el }) => el), ...cards].map((el) => {
        const box = el.getBoundingClientRect();
        return [box.left / view.scale - view.left, box.top / view.scale + view.top, box.width / view.scale, box.height / view.scale];
      });
      ctx.font = '500 11px "Cal Sans", sans-serif';
      for (const [f, sent, full] of labels) {
        const side = f.to > f.from ? 1 : -1;
        const fits = (label) => {
          const long = ctx.measureText(label).width + 16;
          const left = side > 0 ? f.from : f.from - long;
          return !taken.some(([x, y, w, h]) => left < x + w + 4 && left + long > x - 4 && sent - 18 < y + h && sent + 8 > y);
        };
        const label = [full, full.split(' · ')[0]].find(fits); // without the time where there is no room for it
        if (!label) continue;
        ctx.save();
        ctx.translate(f.from, sent);
        ctx.rotate(Math.atan(lines.slope) * side);
        ctx.globalAlpha = 0.62 * clamp((present - sent) / 12);
        ctx.textAlign = side > 0 ? 'left' : 'right';
        ctx.fillText(label, 10 * side, -6);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      clearText(ctx, nearby, view, view.top);

      // Lifelines: bright at the present, faint after it, and thick while a server is working.
      for (const [from, to, colour] of [[64, present, upToNow(0.2, 0.8, 90)], [present, top + height, 'rgba(255,255,255,0.07)']]) {
        ctx.strokeStyle = colour;
        ctx.beginPath();
        for (const x of [lines.browser, lines.api, lines.db ?? lines.api]) {
          ctx.moveTo(x, from);
          ctx.lineTo(x, Math.max(from, to));
        }
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      for (const [x, from, to] of busy) if (present > from) ctx.fillRect(x - 1.5, from, 3, Math.min(to, present) - from);
      if (lines.db) {
        ctx.textAlign = 'center';
        for (const [name, x] of [['Client', lines.browser], ['API', lines.api], ['Database', lines.db]]) ctx.fillText(name, x, 46);
      }
      ctx.restore();

      // A soft light keeps up with whatever is crossing.
      const goal = heads.length ? heads.reduce((a, b) => a + b, 0) / heads.length : light;
      light += (goal - light) * ease(330);
      lightRef.current.style.transform = `translate(${light.toFixed(1)}px, ${reading.toFixed(1)}px)`;

      if (Math.abs(reading - present) > 0.3 && !still) wake();
      else last = 0;
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const relayout = () => {
      layout();
      wake();
    };

    const end = new AbortController();
    const { signal } = end;
    const watch = new ResizeObserver(relayout); // also runs once to begin with
    layout();
    watch.observe(page);
    document.fonts.ready.then(() => signal.aborted || relayout());
    window.addEventListener('resize', relayout, { signal });
    window.addEventListener('scroll', wake, { passive: true, signal });
    return () => {
      end.abort();
      watch.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={pageRef} aria-hidden="true" className="backdrop">
      <div ref={lightRef} className="backdrop-light" />
      <canvas ref={canvasRef} className="absolute left-0 top-0" />
    </div>
  );
}
