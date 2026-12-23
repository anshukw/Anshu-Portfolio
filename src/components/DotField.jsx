/*
 * Decorative dot pattern beside the footer links: clusters of small grey dots on a fixed grid, with a few
 * that blink in the accent colour. One field is drawn once and mirrored for the other side.
 */
const PITCH = 18;
const DOT = 3;
const COLS = 16;
const ROWS = 28; // enough for the links area; the panel crops the rest
const BLINK_GROUPS = 12; // blinking dots share a few animated paths instead of one animation each

// Integer hash, so the build and the browser always produce the same pattern (0 to 1).
function hash(x, y, seed) {
  let h = Math.imul(x + 101, 374761393) ^ Math.imul(y + 57, 668265263) ^ Math.imul(seed, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1103515245);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

// Smoothly blended noise: neighbouring dots get similar values, which groups them into clusters.
function noise(x, y) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const ease = (t) => t * t * (3 - 2 * t);
  const tx = ease(x - x0);
  const ty = ease(y - y0);
  const row = (yy) => hash(x0, yy, 1) * (1 - tx) + hash(x0 + 1, yy, 1) * tx;
  return row(y0) * (1 - ty) + row(y0 + 1) * ty;
}

const field = (() => {
  let base = '';
  const blink = Array(BLINK_GROUPS).fill('');
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (noise(c / 4.5, r / 5) < 0.54) continue;
      const dot = `M${c * PITCH + 8} ${r * PITCH + 8}h${DOT}v${DOT}h-${DOT}z`;
      base += dot;
      if (hash(c, r, 2) < 0.26) blink[Math.floor(hash(c, r, 3) * BLINK_GROUPS)] += dot;
    }
  }
  return { base, blink };
})();

// Every group gets its own rhythm (2.2s to 4.4s), so the blinking never falls into step.
const rhythm = (i, side) => {
  const n = side === 'left' ? i : i + BLINK_GROUPS;
  return { '--t': `${2200 + ((n * 7) % 12) * 200}ms`, '--d': `${((n * 5) % 24) * -170}ms` };
};

const width = COLS * PITCH;
const height = ROWS * PITCH;

function Panel({ side }) {
  return (
    <div className={`dot-panel dot-panel-${side}`}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} shapeRendering="crispEdges">
        {side === 'left' ? <path id="dot-field" d={field.base} fill="#fff" fillOpacity="0.26" /> : <use href="#dot-field" />}
        {field.blink.map((d, i) => (
          <path key={i} d={d} className="dot-blink fill-accent" style={rhythm(i, side)} />
        ))}
      </svg>
    </div>
  );
}

export default function DotField() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden xl:block">
      <Panel side="left" />
      <Panel side="right" />
    </div>
  );
}
