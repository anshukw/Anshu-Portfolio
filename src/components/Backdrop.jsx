import { useEffect, useRef } from 'react';
import { LANES, PITCH, READ, clamp, clearText, conversation, landed, lifelines, measureText, photo, seat, smooth, spacing, viewOf } from '../wire';

const OVERSCAN = 200; // px drawn beyond the screen, so fast scrolling never shows an edge
const JAM = 44; // the longest a message waits at the cursor, in px of time
const TIMEOUT = 40; // how long a sender waits before it sends a lost message again
const TEXT = '.hero-copy > *, .tools-label, .marquee, main h2, .scrub'; // sits right on the backdrop
const CARDS = '.hero-portrait > .portrait-card:first-child, .deck-item'; // cover it

/**
 * The wire behind the page. Down the page is forward in time, so the finished diagram only has to be
 * lit up to the reading line: what is above it has happened, and what crosses it is on its way.
 * Scrolling back rewinds it. The cursor is congestion: a message passing it has to wait, and so does
 * everything that follows from it. A click or tap loses the nearest message, and it is sent again.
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
    let loss = null; // the message lost to the last click
    let real = null; // a request the page is really making
    let picture = null; // the landed photo
    const cursor = { x: 0, y: 0, tx: 0, ty: 0, on: 0, target: 0 };

    const layout = () => {
      view = viewOf(page);
      lines = lifelines(view);
      talk = conversation(page, view, lines);
      if (real) talk.push(real);
      texts = measureText(TEXT, view);
      cards = [...document.querySelectorAll(CARDS)];
      loss = null;
      picture = null;
      if (still) light = view.width / 2;

      density = Math.min((window.devicePixelRatio || 1) * view.scale, 2);
      const height = Math.ceil(view.height) + 2 * OVERSCAN;
      const [w, h] = [Math.round(view.width * density), Math.round(height * density)];
      if (canvas.width !== w || canvas.height < h) Object.assign(canvas, { width: w, height: h }); // this also wipes it, so not for every resize
      Object.assign(canvas.style, { width: `${view.width}px`, height: `${canvas.height / density}px` });
      ctx.setTransform(density, 0, 0, density, 0, 0);
    };

    /* A message `f` sent at `sent`: how long the cursor holds it up, and where it is `t` of the way across. */
    const fall = (f) => Math.abs(f.to - f.from) * lines.slope;
    const jamAt = (f) => (cursor.x - f.from) / (f.to - f.from);
    const delay = (f, sent) => {
      const at = jamAt(f);
      if (cursor.on < 0.01 || at < 0.02 || at > 0.98) return 0;
      return JAM * cursor.on * Math.exp(-(((sent + fall(f) * at - cursor.y) / 90) ** 2));
    };
    const yAt = (f, sent, late, t) => sent + fall(f) * t + (late && late * smooth(jamAt(f) - 0.05, jamAt(f) + 0.05, t));
    const trace = (f, sent, late, end = 1) => {
      const to = (t) => ctx.lineTo(f.from + (f.to - f.from) * t, yAt(f, sent, late, t));
      ctx.moveTo(f.from, sent);
      if (late > 0.2) for (let t = jamAt(f) - 0.05; t < Math.min(end, jamAt(f) + 0.05); t += 0.008) if (t > 0) to(t);
      to(end);
    };

    /** Goes through an exchange in the order things happen. `visit` gets each flight, when it is sent and what came before. */
    const follow = (exchange, visit) => {
      let y = exchange.y;
      for (const f of exchange.flights) {
        const count = f.count ?? 1;
        const lost = loss?.flight === f;
        const sent = y + f.wait;
        const lates = Array.from({ length: count }, (_, i) => delay(f, sent + i * PITCH));
        const again = sent + (count - 1) * PITCH + TIMEOUT * (lost ? loss.waited : 0);
        visit(f, sent, lates, y, again);
        y = again + fall(f) + (lost ? delay(f, again) : Math.max(...lates));
      }
      return y;
    };

    const draw = (time) => {
      raf = 0;
      const step = Math.min(100, time - (last || time));
      const ease = (ms) => 1 - Math.exp(-step / ms); // the same pace at any refresh rate
      last = time;
      view = viewOf(page);
      const height = parseFloat(canvas.style.height);
      const reading = view.top + view.height * READ;

      // A real request keeps time moving by itself: across, then slowly while the server works, then back.
      if (real && Math.abs(real.y - reading) > view.height * 1.5) real = null;
      if (real) real.reached = real.answered ? follow(real, () => {}) : real.y + fall(real.flights[0]) + 40 * (1 - Math.exp((real.sent - time) / 1500));
      const target = Math.max(reading, real?.reached ?? 0);
      present = still ? view.top + height * 2 : clamp((present ?? view.top) + (target - (present ?? view.top)) * ease(160), target - view.height, target + view.height);
      cursor.x += (cursor.tx - cursor.x) * ease(75);
      cursor.y += (cursor.ty - cursor.y) * ease(75);
      cursor.on += (cursor.target - cursor.on) * ease(130);
      const age = loss ? time - loss.at : 0;
      if (loss) loss.waited = smooth(120, 460, age);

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
      const runs = [];
      let live = null; // when a release reaches the API
      for (const faint of [false, true]) {
        ctx.beginPath();
        for (const exchange of near) {
          const end = follow(exchange, (f, sent, lates, before, again) => {
            lates.forEach((late, i) => {
              if (Boolean(i || f.faint) !== faint) return;
              const start = sent + i * PITCH;
              trace(f, start, late, loss?.flight === f && loss.i === i ? loss.t : 1);
              const t = (present - start) / fall(f);
              if (t > 0 && t < 1) heads.push(f.from + (f.to - f.from) * t);
            });
            if (faint) return;
            if (f.label) labels.push([f, sent, f.label]);
            if (f.result) labels.push([{ from: f.to, to: f.from }, sent + fall(f) + lates[0], f.result, -1]);
            if (f.job) runs.push([f.from, before, sent, f.job]);
            else if (f.from !== lines.browser) busy.push([f.from, before, sent + (lates.length - 1) * PITCH]);
            if (loss?.flight === f && age > 460) labels.push([f, again, f.job ? 're-run' : 'retransmit']);
          });
          if (exchange.release) live = end;
        }
        ctx.strokeStyle = faint ? upToNow(0.11, 0.6, 14) : upToNow(0.21, 1, 14);
        ctx.stroke();
      }

      // The lost message stops at a cross. After the timeout it is sent again.
      if (loss) {
        follow(loss.exchange, (f, sent, lates, before, again) => {
          if (f !== loss.flight) return;
          const x = f.from + (f.to - f.from) * loss.t;
          const y = yAt(f, sent + loss.i * PITCH, lates[loss.i], loss.t);
          const r = 4 * smooth(0, 160, age);
          ctx.strokeStyle = 'rgba(255,255,255,0.9)';
          ctx.beginPath();
          ctx.moveTo(x - r, y - r);
          ctx.lineTo(x + r, y + r);
          ctx.moveTo(x + r, y - r);
          ctx.lineTo(x - r, y + r);
          ctx.stroke();
          if (age < 460) return;
          ctx.strokeStyle = `rgba(255,255,255,${0.8 - 0.59 * smooth(1100, 1700, age)})`;
          ctx.beginPath();
          trace(f, again, delay(f, again), smooth(460, 1100, age));
          ctx.stroke();
        });
      }

      // The dots of the photo that have landed on their lanes. Once all of them have, they are kept as a picture.
      ctx.fillStyle = '#fff';
      const answer = near.find((e) => e.pin);
      const count = answer ? landed((view.top - answer.pin.start) / answer.pin.travel) : 0;
      if (count) {
        const f = answer.flights[0];
        const lates = Array.from({ length: LANES }, (_, i) => delay(f, answer.y + i * PITCH));
        const lay = (on) => {
          for (let i = 0, step = spacing(lines.run); i < count; i += step) {
            const [lane, along] = seat(i);
            on.globalAlpha = 0.12 + photo.dots[i].tone * 0.6;
            on.fillRect(f.from + (f.to - f.from) * along - 1.1, yAt(f, answer.y + lane * PITCH, lates[lane], along) - 0.65, 2.2, 1.3);
          }
        };
        if (count < photo.dots.length || Math.max(...lates) > 0.2) lay(ctx);
        else {
          const y = Math.floor(answer.y) - 2;
          if (picture?.dots !== photo.dots) {
            picture = document.createElement('canvas');
            Object.assign(picture, { dots: photo.dots, width: canvas.width, height: Math.ceil((lines.run * lines.slope + LANES * PITCH) * density) });
            const on = picture.getContext('2d');
            on.setTransform(density, 0, 0, density, 0, -y * density);
            on.fillStyle = '#fff';
            lay(on);
          }
          ctx.globalAlpha = 1;
          ctx.drawImage(picture, 0, y, picture.width / density, picture.height / density);
        }
      }

      const nearby = texts.filter(({ el }) => {
        const box = el.getBoundingClientRect();
        return box.bottom > -OVERSCAN * view.scale && box.top < window.innerHeight + OVERSCAN * view.scale;
      });
      const taken = [...nearby.map(({ el }) => el), ...cards].map((el) => {
        const box = el.getBoundingClientRect();
        return [box.left / view.scale - view.left, box.top / view.scale + view.top, box.width / view.scale, box.height / view.scale];
      });
      ctx.font = '500 11px "Cal Sans", sans-serif';
      for (const [f, sent, full, lean = 1] of labels) {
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
        ctx.rotate(Math.atan(lines.slope) * side * lean);
        ctx.globalAlpha = 0.62 * clamp((present - sent) / 12);
        ctx.textAlign = side > 0 ? 'left' : 'right';
        ctx.fillText(label, 10 * side, -6);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      clearText(ctx, nearby, view, view.top);

      // The jobs of a release: their time on the runner, their name, and a tick once they are through.
      for (const [x, begun, done, { name, beside = [], idle }] of runs) {
        if (present < begun) continue;
        ctx.fillStyle = `rgba(255,255,255,${idle ? 0.3 : 0.62})`;
        [1, ...beside].forEach((long, i) => ctx.fillRect(x - (idle ? 0.5 : 1.5) + i * 7, begun, idle ? 1 : 3, Math.min(present - begun, (done - begun) * long)));
        ctx.fillStyle = '#fff';
        ctx.globalAlpha = 0.8 * clamp((present - begun) / 12);
        ctx.fillText(name, x + 11 + beside.length * 7, begun + 13);
        if (name === 'test') ctx.fillText('GitHub Actions', x - 2, begun - 12);
        ctx.globalAlpha = clamp((present - done) / 8);
        ctx.fillStyle = '#0F0F0F';
        ctx.beginPath();
        ctx.arc(x, done, 7.5, 0, 7);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.stroke();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x - 3.2, done + 0.2);
        ctx.lineTo(x - 0.8, done + 2.6);
        ctx.lineTo(x + 3.4, done - 2.4);
        ctx.stroke();
        ctx.lineWidth = 1;
        ctx.globalAlpha = 1;
      }

      // Lifelines: bright at the present, faint after it, and thick while a server is working. A release starts the
      // new version beside the old one, which only stops once the new one has taken over.
      for (const [from, to, colour] of [[64, present, upToNow(0.2, 0.8, 90)], [present, top + height, 'rgba(255,255,255,0.07)']]) {
        ctx.strokeStyle = colour;
        ctx.beginPath();
        for (const x of [lines.browser, lines.api, lines.db ?? lines.api]) {
          ctx.moveTo(x, from);
          if (x === lines.api && live && live < present && to === present) {
            ctx.lineTo(x, Math.min(to, live + 15));
            ctx.moveTo(x + 6, live);
            ctx.lineTo(x + 6, Math.min(to, live + 15));
            if (to > live + 21) ctx.lineTo(x, live + 21);
            else continue;
          }
          ctx.lineTo(x, Math.max(from, to));
        }
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      if (real && !real.answered) busy.push([lines.api, real.y + fall(real.flights[0]), present]);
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

      const moving =
        Math.abs(target - present) > 0.3 ||
        Math.abs(cursor.target - cursor.on) > 0.01 ||
        (cursor.on > 0.01 && Math.hypot(cursor.tx - cursor.x, cursor.ty - cursor.y) > 0.3) ||
        (loss && age < 1800) ||
        (real && !real.answered);
      if (moving && !still) wake();
      else last = 0;
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const relayout = () => {
      layout();
      wake();
    };

    const place = (e) => {
      const { scale, left, top } = viewOf(page);
      return [e.clientX / scale - left, e.clientY / scale + top];
    };
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      [cursor.tx, cursor.ty] = place(e);
      if (cursor.on < 0.02) Object.assign(cursor, { x: cursor.tx, y: cursor.ty });
      cursor.target = 1;
      wake();
    };
    const onLeave = () => {
      cursor.target = 0;
      wake();
    };
    let press = null;
    const onDown = (e) => {
      press = [e.clientX, e.clientY, e.timeStamp];
    };
    const onUp = (e) => {
      if (!press || Math.hypot(e.clientX - press[0], e.clientY - press[1]) > 8 || e.timeStamp - press[2] > 500) return;
      if (e.target.closest?.('a, button, input, textarea, label')) return;
      const [x, y] = place(e);
      let best = { away: 240 };
      for (const exchange of talk) {
        if (exchange.pin) continue;
        follow(exchange, (flight, sent, lates) =>
          lates.forEach((late, i) => {
            const t = (x - flight.from) / (flight.to - flight.from);
            if (t < 0.03 || t > 0.97) return;
            const at = yAt(flight, sent + i * PITCH, late, t);
            if (at < present && Math.abs(at - y) < best.away) best = { exchange, flight, i, t, away: Math.abs(at - y) };
          }),
        );
      }
      if (!best.flight) return;
      loss = { ...best, at: performance.now(), waited: 0 };
      wake();
    };
    const onWire = ({ detail }) => {
      const { browser, api, db } = lines;
      if (detail.label) {
        real = { y: present, sent: performance.now(), flights: [{ from: browser, to: api, wait: 0, label: db && detail.label }] };
        talk.push(real);
      } else if (detail.done && real && !real.answered) {
        const arrived = real.y + fall(real.flights[0]);
        if (detail.answer) real.flights.push({ from: api, to: browser, wait: Math.max(12, present - arrived), result: db && detail.answer });
        real.answered = true;
      }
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
    if (!still) {
      window.addEventListener('pointermove', onMove, { passive: true, signal });
      window.addEventListener('pointerdown', onDown, { passive: true, signal });
      window.addEventListener('pointerup', onUp, { signal });
      window.addEventListener('wire', onWire, { signal });
      document.documentElement.addEventListener('pointerleave', onLeave, { signal });
    }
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
