import { useEffect, useRef } from 'react';
import '@fontsource/playfair-display/latin-600.css';
import DotField from './DotField';
import { Container, GithubIcon, InstagramIcon, LinkedInIcon, MailIcon } from './ui';
import { links, nav } from '../data';

const connect = [
  { label: 'Email', href: links.email },
  { label: 'GitHub', href: links.github, external: true },
  { label: 'LinkedIn', href: links.linkedin, external: true },
  { label: 'Instagram', href: links.instagram, external: true },
  { label: 'Resume', href: links.cv, external: true },
];

const social = [
  { label: 'GitHub', href: links.github, icon: <GithubIcon size={17} />, external: true },
  { label: 'LinkedIn', href: links.linkedin, icon: <LinkedInIcon size={17} />, external: true },
  { label: 'Instagram', href: links.instagram, icon: <InstagramIcon size={17} />, external: true },
  { label: 'Email', href: links.email, icon: <MailIcon size={17} /> },
];

const WORD = 'anshu';

function Column({ title, items }) {
  return (
    <div className="flex flex-col gap-4">
      <span className="text-[13px] font-medium text-ink">{title}</span>
      <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
        {items.map((i) => (
          <li key={i.label}>
            <a
              href={i.href}
              {...(i.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="text-[14px] text-muted no-underline transition-colors hover:text-ink"
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/*
 * Giant outlined wordmark. A faint outline is always drawn; a second, glowing
 * outline sits on top and is only revealed inside a soft circle that follows
 * the pointer (or drifts slowly across the letters when the pointer is away).
 */
function GlowWordmark() {
  const svgRef = useRef(null);
  const textRef = useRef(null);
  const spotRef = useRef(null);
  const glowRef = useRef(null);

  // Fit the viewBox to the rendered word once the font has loaded, cropping the
  // bottom so the letters run off the edge of the page.
  useEffect(() => {
    let cancelled = false;
    const fit = () => {
      if (cancelled || !textRef.current || !svgRef.current) return;
      const b = textRef.current.getBBox();
      const pad = 8;
      svgRef.current.setAttribute(
        'viewBox',
        `${b.x} ${b.y - pad} ${b.width} ${b.height * 0.8 + pad}`,
      );
    };
    fit();
    document.fonts?.load('600 400px "Playfair Display"').then(fit, fit);
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    const spot = spotRef.current;
    const glow = glowRef.current;
    if (!svg || !spot || !glow) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pos = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let hovering = false;
    let raf = 0;
    let watch;
    let start = performance.now();

    const toSvg = (cx, cy) => {
      const m = svg.getScreenCTM();
      if (!m) return null;
      const p = new DOMPoint(cx, cy).matrixTransform(m.inverse());
      return { x: p.x, y: p.y };
    };

    const onMove = (e) => {
      const p = toSvg(e.clientX, e.clientY);
      if (!p) return;
      target.x = p.x;
      target.y = p.y;
      if (!hovering) {
        hovering = true;
        glow.style.opacity = '1';
      }
      if (reduced) {
        spot.setAttribute('cx', p.x);
        spot.setAttribute('cy', p.y);
      }
    };
    const onLeave = () => {
      hovering = false;
      start = performance.now();
      if (reduced) glow.style.opacity = '0';
    };

    svg.addEventListener('pointermove', onMove);
    svg.addEventListener('pointerleave', onLeave);

    if (reduced) {
      glow.style.opacity = '0';
    } else {
      glow.style.opacity = '1';
      const tick = (now) => {
        if (!hovering) {
          // Idle: a slow sweep back and forth across the word.
          const vb = svg.viewBox.baseVal;
          const t = (now - start) / 1000;
          target.x = vb.x + vb.width * (0.5 + 0.45 * Math.sin(t * 0.35));
          target.y = vb.y + vb.height * (0.55 + 0.25 * Math.sin(t * 0.7));
        }
        pos.x += (target.x - pos.x) * 0.12;
        pos.y += (target.y - pos.y) * 0.12;
        spot.setAttribute('cx', pos.x);
        spot.setAttribute('cy', pos.y);
        raf = requestAnimationFrame(tick);
      };
      // Only while the word is on screen.
      watch = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(raf);
        if (entry.isIntersecting) raf = requestAnimationFrame(tick);
      });
      watch.observe(svg);
    }

    return () => {
      cancelAnimationFrame(raf);
      watch?.disconnect();
      svg.removeEventListener('pointermove', onMove);
      svg.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const textProps = {
    x: 0,
    y: 0,
    fontFamily: '"Playfair Display", Georgia, serif',
    fontWeight: 600,
    fontSize: 400,
    letterSpacing: -4,
    fill: 'none',
    vectorEffect: 'non-scaling-stroke',
  };

  return (
    <svg
      ref={svgRef}
      viewBox="0 -300 1000 300"
      className="block h-auto w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="footer-spot-fill">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="45%" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="footer-spot-mask" maskUnits="userSpaceOnUse" x="-5000" y="-5000" width="10000" height="10000">
          <circle ref={spotRef} cx="-9999" cy="-9999" r="220" fill="url(#footer-spot-fill)" />
        </mask>
        <filter id="footer-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Base outline */}
      <text ref={textRef} {...textProps} stroke="rgba(255,255,255,0.16)" strokeWidth="1">
        {WORD}
      </text>

      {/* Glowing outline, revealed around the pointer */}
      <g
        ref={glowRef}
        mask="url(#footer-spot-mask)"
        style={{ opacity: 0, transition: 'opacity 400ms ease' }}
      >
        <text {...textProps} stroke="#fff" strokeWidth="1.5" filter="url(#footer-glow)">
          {WORD}
        </text>
      </g>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="overflow-clip border-t border-line bg-black">
      <div className="relative isolate">
        <DotField />
        <Container className="flex flex-col gap-14 pt-16 md:gap-20 md:pt-20 lg:pt-24">
          <div className="flex flex-col justify-between gap-12 md:flex-row md:gap-16">
            <div className="flex max-w-[340px] flex-col gap-4">
              <span className="font-display text-[22px] leading-none text-ink">Anshu Kushwaha</span>
              <p className="text-[14px] leading-relaxed text-muted">
                Full stack developer in Navi Mumbai who starts from the backend: secure APIs and data models first, then
                the dashboards built on them and the pipelines that ship both to production.
              </p>
              <ul className="m-0 mt-2 flex list-none gap-2 p-0">
                {social.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      aria-label={s.label}
                      title={s.label}
                      className="grid size-10 place-items-center rounded-full border border-white/10 bg-surface text-muted no-underline shadow-raised transition-colors hover:border-white/20 hover:text-ink"
                    >
                      {s.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-12 sm:gap-20 lg:gap-28">
              <Column title="Navigate" items={nav.map((n) => ({ label: n.label, href: `#${n.id}` }))} />
              <Column title="Connect" items={connect} />
            </div>
          </div>
          <div className="flex flex-col justify-between gap-4 text-[13px] text-quiet sm:flex-row sm:items-center">
            <span>© 2026 Anshu Kushwaha. Designed &amp; developed by Anshu Kushwaha.</span>
            <a
              href="#top"
              className="group inline-flex h-9 items-center gap-2 self-start rounded-full border border-white/10 bg-surface py-1 pl-3.5 pr-1 text-[13px] font-medium text-body no-underline shadow-raised transition-colors hover:border-white/20 hover:text-ink sm:self-auto"
            >
              Back to top
              <span className="grid size-7 place-items-center rounded-full bg-ink text-on-ink transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 19V5M6 11l6-6 6 6" />
                </svg>
              </span>
            </a>
          </div>
        </Container>
      </div>

      <div className="wordmark-rise mt-12 md:mt-16 lg:mt-20">
        <GlowWordmark />
      </div>
    </footer>
  );
}
