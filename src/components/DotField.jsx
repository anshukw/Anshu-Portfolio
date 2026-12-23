/*
 * Decorative dot pattern beside the footer links: clusters of small grey dots on a fixed grid.
 * One field is drawn once and mirrored for the other side.
 */
const PITCH = 18;
const DOT = 3;
const COLS = 16;
const ROWS = 28; // enough for the links area; the panel crops the rest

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
  let d = '';
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (noise(c / 4.5, r / 5) < 0.54) continue;
      d += `M${c * PITCH + 8} ${r * PITCH + 8}h${DOT}v${DOT}h-${DOT}z`;
    }
  }
  return d;
})();

const width = COLS * PITCH;
const height = ROWS * PITCH;

function Panel({ side }) {
  return (
    <div className={`dot-panel dot-panel-${side}`}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} shapeRendering="crispEdges">
        {side === 'left' ? <path id="dot-field" d={field} fill="#fff" fillOpacity="0.26" /> : <use href="#dot-field" />}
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
