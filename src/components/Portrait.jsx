import { useEffect, useRef } from 'react';
import { experience, stack } from '../data';
import { PITCH, clamp, clearText, flown, lifelines, measureText, photo, photoTop, pinOf, seat, smooth, spacing, viewOf } from '../wire';
import portrait from '../assets/portrait-cutout.webp';
import TechIcon from './TechIcon';

const currentRole = experience[0].roles[0];
const dailyStack = stack.map((s) => s.main);

const STEP = 4; // spacing of the halftone, in px

/** Reads the loaded photo into halftone dots: position in the photo (0 to 1) and brightness. */
function sample(img) {
  const cols = Math.round(img.offsetWidth / STEP);
  const rows = Math.round(img.offsetHeight / STEP);
  const c = document.createElement('canvas');
  c.width = cols;
  c.height = rows;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, cols, rows);
  const { data } = ctx.getImageData(0, 0, cols, rows);
  const dots = [];
  for (let r = 0; r < rows; r++) {
    for (let q = 0; q < cols; q++) {
      const i = (r * cols + q) * 4;
      if (data[i + 3] < 110) continue;
      const v = (r + 0.5) / rows;
      const light = (data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11) / 255;
      // The photo fades into the card at the bottom, so its dots do too.
      const tone = clamp(0.07 + 1.35 * light ** 1.7) * (1 - smooth(0.62, 0.98, v));
      if (tone < 0.03) continue;
      dots.push({ u: (q + 0.5) / cols, v, tone });
    }
  }
  return dots;
}

/**
 * While the hero is pinned, scrolling scans the photo into black and white dots, then sends it: the
 * rows come off one after another and are laid on the wire behind the page as the server's answer to
 * GET /portrait.webp. Everything is a function of the scroll position, so scrolling back puts the
 * photo together again.
 */
function usePortraitScan(figureRef, imgRef, canvasRef) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const figure = figureRef.current;
    const img = imgRef.current;
    const canvas = canvasRef.current;
    const page = document.querySelector('.backdrop');
    const ctx = canvas.getContext('2d');
    if (!ctx || !page) return;

    let sampledWidth = 0;
    let raf = 0;
    let density = 0;
    let shown = false;
    let texts = [];
    const mouse = { x: -999, y: -999, tx: -999, ty: -999 };

    const hide = () => {
      if (shown) ctx.clearRect(0, 0, canvas.width, canvas.height);
      shown = false;
    };

    const read = () => {
      if (!img.naturalWidth || Math.abs(sampledWidth - img.offsetWidth) <= 4) return;
      sampledWidth = img.offsetWidth;
      photo.dots = sample(img);
      window.dispatchEvent(new CustomEvent('wire', { detail: {} })); // some of them may already be the backdrop's to draw
    };

    const draw = () => {
      raf = 0;
      const view = viewOf(page);
      const pin = pinOf(figure, page);
      const p = pin ? clamp((view.top - pin.start) / pin.travel) : 0;
      const scan = clamp(p / 0.42);
      figure.style.setProperty('--scan', `${(scan * 104 - 2).toFixed(2)}%`);
      const card = 1 - smooth(0.62, 0.9, p);
      figure.style.setProperty('--card', card.toFixed(3));
      figure.toggleAttribute('data-gone', card < 0.02);
      if (p <= 0) return hide();

      const onScreen = (el) => {
        const r = el.getBoundingClientRect();
        return { left: r.left / view.scale, right: r.right / view.scale, top: r.top / view.scale, width: r.width / view.scale, height: r.height / view.scale };
      };
      const box = onScreen(img);
      read();
      if (p >= 1 || !photo.dots.length) return hide();
      if (!density) {
        density = Math.min((window.devicePixelRatio || 1) * view.scale, 2);
        canvas.width = Math.round(view.width * density);
        canvas.height = Math.round(view.height * density);
        ctx.setTransform(density, 0, 0, density, 0, 0);
        ctx.fillStyle = '#fff';
        texts = measureText('.hero-copy > :is(h1, p)', view);
      }
      const frame = onScreen(figure);
      const lines = lifelines(view);
      const answer = photoTop(pin, view, lines) - view.top;
      const every = spacing(lines.run);
      mouse.x += (mouse.tx - mouse.x) * 0.25;
      mouse.y += (mouse.ty - mouse.y) * 0.25;

      shown = true;
      ctx.clearRect(0, 0, view.width, view.height);
      photo.dots.forEach((d, i) => {
        const since = scan * 1.04 - d.v;
        if (since < 0) return;
        let x = box.left + d.u * box.width;
        let y = box.top + d.v * box.height;
        if (x < frame.left + 2 || x > frame.right - 2) return;
        const t = flown(i, p);
        if (t >= 1) return; // on the wire: the backdrop draws it from here

        const flash = scan < 1 ? clamp(1 - since / 0.07) : 0; // bright and large as the line passes
        let alpha = clamp(0.22 + d.tone * 0.85 + flash);
        let tall = 0.9 + d.tone * (STEP - 1.5) + flash * 1.2;
        let wide = tall;
        if (t > 0) {
          // Leave the photo downwards, arrive along the lane. Neighbours follow each other, so rows come off like thread.
          const [lane, along] = seat(i);
          const tx = lines.api - lines.run * along;
          const ty = answer + lane * PITCH + lines.run * lines.slope * along;
          const reach = Math.min(260, view.width * 0.3);
          const runUp = Math.min(reach, lines.run * along); // never further right than the server
          const e = t * t * (3 - 2 * t);
          const k = 1 - e;
          const [a, b, c, z] = [k * k * k, 3 * k * k * e, 3 * k * e * e, e * e * e];
          x = a * x + b * (x - reach * 0.25) + c * (tx + runUp) + z * tx;
          y = a * y + b * (y + (ty - y) * 0.55) + c * (ty - runUp * lines.slope) + z * ty;
          alpha += ((i % every ? 0 : 0.12 + d.tone * 0.6) - alpha) * e;
          tall += (1.3 - tall) * e;
          wide += (2.2 - wide) * e;
        }

        const mx = x - mouse.x;
        const my = y - mouse.y;
        const md = Math.hypot(mx, my);
        if (md < 80) {
          const f = (1 - md / 80) ** 2 * 26;
          x += (mx / (md || 1)) * f;
          y += (my / (md || 1)) * f;
        }
        ctx.globalAlpha = alpha;
        ctx.fillRect(x - wide / 2, y - tall / 2, wide, tall);
      });

      if (p > 0.44) clearText(ctx, texts, { scale: view.scale, left: 0 }, 0);
      if (scan < 1) {
        const y = box.top + scan * 1.04 * box.height;
        const line = ctx.createLinearGradient(frame.left - 24, 0, frame.right + 24, 0);
        line.addColorStop(0, 'rgba(255,255,255,0)');
        line.addColorStop(0.5, 'rgba(255,255,255,1)');
        line.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = line;
        const edge = smooth(0, 0.04, scan) * (1 - smooth(0.9, 1, scan));
        ctx.globalAlpha = 0.1 * edge;
        ctx.fillRect(frame.left - 24, y - 14, frame.width + 48, 28);
        ctx.globalAlpha = 0.9 * edge;
        ctx.fillRect(frame.left - 24, y - 0.75, frame.width + 48, 1.5);
        ctx.fillStyle = '#fff';
      }
      if (Math.hypot(mouse.tx - mouse.x, mouse.ty - mouse.y) > 0.5) wake();
      return undefined;
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const onResize = () => {
      density = 0;
      wake();
    };
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      const { scale } = viewOf(page);
      mouse.tx = e.clientX / scale;
      mouse.ty = e.clientY / scale;
      if (shown) wake();
      else Object.assign(mouse, { x: mouse.tx, y: mouse.ty });
    };
    const end = new AbortController();
    const { signal } = end;
    window.addEventListener('scroll', wake, { passive: true, signal });
    window.addEventListener('resize', onResize, { signal });
    window.addEventListener('pointermove', onMove, { passive: true, signal });
    // Decoding and reading the photo takes a phone a while, so it happens before the first scroll needs it.
    img.decode().then(() => {
      if (signal.aborted) return;
      read();
      wake();
    }, () => {});
    wake();
    return () => {
      end.abort();
      cancelAnimationFrame(raf);
    };
  }, [figureRef, imgRef, canvasRef]);
}

/**
 * Portrait, read like a profile card (below the text on small screens, beside it from lg): the
 * cut-out rises out of the card's top edge, over who I am and where I work. The daily-stack logos
 * beside the name link to the stack section.
 */
export default function Portrait() {
  const figureRef = useRef(null);
  const imgRef = useRef(null);
  const canvasRef = useRef(null);
  usePortraitScan(figureRef, imgRef, canvasRef);

  return (
    <div className="portrait-track">
      <div className="portrait-pin">
        <figure ref={figureRef} style={{ '--i': 4 }} className="hero-portrait appear relative mx-auto aspect-[4/5.6] w-full max-w-[360px] lg:m-0 lg:max-w-none">
          <div className="portrait-card absolute inset-x-0 bottom-0 top-[26%] overflow-hidden rounded-[28px] border border-white/[0.08] bg-gradient-to-b from-surface-2 to-surface shadow-float">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-[-40%] size-[115%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(255,255,255,0.13),transparent)]"
            />
            <div aria-hidden="true" className="absolute inset-x-[12%] top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
          </div>

          {/* Head breaks out of the top; the sides and base stay inside the card. */}
          <div className="portrait-card absolute inset-x-px bottom-[88px] top-0 overflow-x-clip">
            <img
              ref={imgRef}
              src={portrait}
              alt="Anshu Kushwaha, full stack developer in Navi Mumbai"
              width="800"
              height="785"
              fetchPriority="high"
              decoding="async"
              className="portrait-photo absolute bottom-0 left-1/2 block w-[116%] max-w-none -translate-x-1/2"
            />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-surface via-surface/70 to-transparent" />
          </div>

          <figcaption className="portrait-card absolute inset-x-px bottom-px flex h-[87px] flex-col justify-center gap-1 rounded-b-[27px] bg-surface px-6">
            <span className="flex items-center justify-between gap-3">
              <span className="truncate font-display text-[20px] leading-tight text-ink">Anshu Kushwaha</span>
              <a href="#stack" aria-label={`Daily stack: ${dailyStack.join(', ')}`} className="flex shrink-0 items-center -space-x-1.5 no-underline">
                {dailyStack.map((t) => (
                  <span key={t} title={t} className="grid size-7 place-items-center rounded-full border border-surface bg-surface-2 shadow-raised">
                    <TechIcon name={t} size={13} brand />
                  </span>
                ))}
              </a>
            </span>
            <span className="truncate text-[13.5px] text-muted">{currentRole.title} at LeapSwitch Networks</span>
          </figcaption>
        </figure>
      </div>
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 size-full" />
    </div>
  );
}
