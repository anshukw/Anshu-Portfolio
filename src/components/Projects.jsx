import { ArrowUpRight, Button, CheckIcon, GithubIcon, Section, SectionHeading, Tag } from './ui';
import { projects } from '../data';

/* ---------- Decorative previews, drawn in HTML so they stay sharp and light ---------- */

/* Price monitor: illustrative 30-day history. Every figure on the card is derived from it. */
const history = [
  21490, 21490, 21290, 21490, 21990, 21990, 21790, 21490, 21290, 21290,
  21490, 21190, 20990, 20990, 21290, 20790, 20490, 20490, 20690, 20290,
  19990, 19990, 20290, 19790, 19490, 19690, 19290, 18990, 18790, 18490,
];
const target = 19000;
const inr = (n) => `₹${n.toLocaleString('en-IN')}`;

const priceStats = (() => {
  const low = Math.min(...history);
  const high = Math.max(...history);
  const avg = Math.round(history.reduce((s, v) => s + v, 0) / history.length / 10) * 10;
  const prev = history[history.length - 2];
  const now = history[history.length - 1];
  const fromHigh = Math.round(((high - now) / high) * 100);
  return { low, high, avg, now, prev, fromHigh };
})();

// Chart geometry in a fixed viewBox, so strokes never distort.
const W = 600;
const H = 210;
const PAD = { top: 14, right: 14, bottom: 26, left: 14 };
const yMin = 18000;
const yMax = 22500;
const x = (i) => PAD.left + (i / (history.length - 1)) * (W - PAD.left - PAD.right);
const y = (v) => PAD.top + (1 - (v - yMin) / (yMax - yMin)) * (H - PAD.top - PAD.bottom);
const linePath = history.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
const areaPath = `${linePath} L${x(history.length - 1).toFixed(1)} ${H - PAD.bottom} L${x(0).toFixed(1)} ${H - PAD.bottom} Z`;
const last = { cx: x(history.length - 1), cy: y(history[history.length - 1]) };

const watchlist = [
  { name: 'Mechanical keyboard', price: 6299, trend: [7, 7, 6, 6, 5, 5, 4], change: '−8%', down: true },
  { name: '27" 4K monitor', price: 24999, trend: [4, 5, 4, 5, 5, 4, 5], change: '0%', down: false },
];

function Spark({ points, down }) {
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${(i / (points.length - 1)) * 56 + 2} ${20 - p * 2.2}`).join(' ');
  return (
    <svg width="60" height="22" viewBox="0 0 60 22" fill="none" aria-hidden="true">
      <path d={d} stroke={down ? '#3DD68C' : '#7D7D7D'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PricePreview() {
  const s = priceStats;
  return (
    <div className="flex h-full flex-col gap-5 rounded-[14px] bg-surface p-5 shadow-raised md:p-6">
      {/* Product */}
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-chip text-ink">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 15v-3a8 8 0 0116 0v3" /><rect x="3" y="14" width="5" height="7" rx="2" /><rect x="16" y="14" width="5" height="7" rx="2" /></svg>
        </span>
        <div className="flex min-w-0 flex-col gap-1 leading-none">
          <span className="truncate text-[14px] font-medium text-ink">Noise-cancelling headphones</span>
          <span className="text-[12px] text-quiet">Checked every hour · updated 2 min ago</span>
        </div>
        <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ok-bg px-2.5 py-1 text-[12px] font-medium leading-none text-ok">
          <span className="size-1.5 rounded-full bg-ok" />
          In stock
        </span>
      </div>

      {/* Price */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-baseline gap-2.5 leading-none">
          <span className="ui-mono font-display text-[34px] text-ink">{inr(s.now)}</span>
          <span className="ui-mono text-[14px] text-quiet line-through">{inr(s.high)}</span>
          <span className="rounded-md bg-ok-bg px-1.5 py-1 text-[12px] font-semibold text-ok">−{s.fromHigh}%</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-line-2 px-2.5 py-1.5 text-[12px] leading-none text-muted">
          Alert below <span className="ui-mono text-ink">{inr(target)}</span>
        </span>
      </div>

      {/* 30-day chart */}
      <figure className="m-0 flex flex-col gap-2">
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Price over the last 30 days, falling below the alert target">
          <defs>
            <linearGradient id="price-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3DD68C" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#3DD68C" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[20000, 22000].map((v) => (
            <g key={v}>
              <line x1={PAD.left} x2={W - PAD.right} y1={y(v)} y2={y(v)} stroke="#282828" strokeWidth="1" />
              <text x={W - PAD.right} y={y(v) - 6} textAnchor="end" fontSize="13" fill="#7D7D7D" className="ui-mono">{inr(v)}</text>
            </g>
          ))}
          <line x1={PAD.left} x2={W - PAD.right} y1={y(target)} y2={y(target)} stroke="#E8602A" strokeOpacity="0.7" strokeWidth="1.2" strokeDasharray="5 5" />
          <text x={PAD.left} y={y(target) - 7} fontSize="13" fill="#F08A5F" className="ui-mono">Target {inr(target)}</text>
          <path d={areaPath} fill="url(#price-fill)" className="chart-fade" />
          <path d={linePath} pathLength="1" fill="none" stroke="#3DD68C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="chart-draw" />
          <circle cx={last.cx} cy={last.cy} r="12" fill="#3DD68C" className="chart-ping" />
          <circle cx={last.cx} cy={last.cy} r="5.5" fill="#3DD68C" stroke="#1C1C1C" strokeWidth="3" />
          <text x={PAD.left} y={H - 6} fontSize="13" fill="#7D7D7D">30 days ago</text>
          <text x={W - PAD.right} y={H - 6} fontSize="13" fill="#7D7D7D" textAnchor="end">Today</text>
        </svg>
      </figure>

      {/* Derived stats */}
      <dl className="m-0 grid grid-cols-3 gap-px overflow-hidden rounded-xl bg-line">
        {[['Lowest', s.low], ['Average', s.avg], ['Highest', s.high]].map(([k, v]) => (
          <div key={k} className="flex flex-col gap-1.5 bg-surface-2 px-3 py-2.5 leading-none">
            <dt className="text-[11.5px] text-quiet">{k}</dt>
            <dd className="ui-mono m-0 text-[14px] text-ink">{inr(v)}</dd>
          </div>
        ))}
      </dl>

      {/* Other tracked items */}
      <ul className="m-0 flex list-none flex-col gap-1 p-0">
        {watchlist.map((w) => (
          <li key={w.name} className="flex items-center gap-3 rounded-lg px-1 py-1.5 text-[13px] leading-none">
            <span className="min-w-0 flex-1 truncate text-body">{w.name}</span>
            <Spark points={w.trend} down={w.down} />
            <span className="ui-mono w-16 text-right text-ink">{inr(w.price)}</span>
            <span className={`w-9 text-right text-[12px] ${w.down ? 'text-ok' : 'text-quiet'}`}>{w.change}</span>
          </li>
        ))}
      </ul>

      {/* Alert */}
      <div className="mt-auto flex items-center gap-3 rounded-xl bg-chip px-3.5 py-3 text-[13px] leading-none">
        <span className="grid size-7 place-items-center rounded-lg bg-surface text-ok shadow-lift">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 003.4 0" /></svg>
        </span>
        <span className="flex min-w-0 flex-col gap-1">
          <span className="font-medium text-ink">Price-drop alert sent</span>
          <span className="truncate text-[12px] text-quiet">Dropped below {inr(target)} · emailed to you</span>
        </span>
        <span className="ml-auto shrink-0 text-[12px] text-quiet">just now</span>
      </div>
    </div>
  );
}

/* Chat room: private one-to-one chats started by email invite, history in Firestore. */
const chats = [
  { initials: 'AN', name: 'Anshu', last: 'Deploying now', time: '10:42', active: true, tone: '#F2F2F2', ink: '#111' },
  { initials: 'AJ', name: 'Ajay', last: 'Sent the API docs', time: '09:15', unread: 2, tone: '#3A3A3A', ink: '#F2F2F2' },
  { initials: 'AK', name: 'Ankit', last: 'Thanks!', time: 'Mon', tone: '#2B2B2B', ink: '#D4D5D8' },
];

const messages = [
  { from: 'them', text: 'Is the build green?', time: '10:40' },
  { from: 'me', text: 'Yes, all checks passed', time: '10:41' },
  { from: 'me', text: 'Deploying now', time: '10:42', read: true },
];

const Avatar = ({ c, size = 28 }) => (
  <span
    className="grid shrink-0 place-items-center rounded-full text-[10px] font-semibold leading-none"
    style={{ width: size, height: size, background: c.tone, color: c.ink }}
  >
    {c.initials}
  </span>
);

function ChatPreview() {
  const active = chats[0];
  return (
    <div className="grid h-full grid-cols-1 sm:grid-cols-[150px_minmax(0,1fr)] grid-rows-[minmax(0,1fr)] overflow-hidden rounded-[14px] bg-surface shadow-raised">
      {/* Sidebar */}
      <div className="hidden min-h-0 min-w-0 flex-col border-r border-line bg-page-2 sm:flex">
        <div className="flex items-center justify-between px-3 pb-2 pt-3">
          <span className="text-[12px] font-medium leading-none text-ink">Chats</span>
          <span className="grid size-5 place-items-center rounded-md bg-chip text-[13px] leading-none text-ink">+</span>
        </div>
        <ul className="m-0 flex list-none flex-col gap-0.5 px-1.5 p-0">
          {chats.map((c) => (
            <li
              key={c.name}
              className={`flex items-center gap-2 rounded-lg px-1.5 py-1.5 ${c.active ? 'bg-surface shadow-lift' : ''}`}
            >
              <Avatar c={c} size={24} />
              <span className="flex min-w-0 flex-1 flex-col gap-1 leading-none">
                <span className="flex items-center justify-between gap-1">
                  <span className="truncate text-[11.5px] font-medium text-ink">{c.name}</span>
                  <span className="text-[9.5px] text-quiet">{c.time}</span>
                </span>
                <span className="flex items-center justify-between gap-1">
                  <span className="truncate text-[10.5px] text-muted">{c.last}</span>
                  {c.unread && (
                    <span className="grid h-3.5 min-w-3.5 place-items-center rounded-full bg-ink px-1 text-[8.5px] font-semibold text-on-ink">{c.unread}</span>
                  )}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center gap-1.5 border-t border-line px-3 py-2.5 text-[10.5px] leading-none text-muted">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
          Invite by email
        </div>
      </div>

      {/* Conversation */}
      <div className="flex min-h-0 min-w-0 flex-col">
        <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
          <span className="relative">
            <Avatar c={active} size={26} />
            <span className="absolute -bottom-px -right-px size-2 rounded-full border-2 border-surface bg-ok" />
          </span>
          <span className="flex min-w-0 flex-col gap-1 leading-none">
            <span className="text-[12px] font-medium text-ink">{active.name}</span>
            <span className="text-[10px] text-ok">online</span>
          </span>
          <span className="ml-auto flex items-center gap-1 text-quiet" title="Clear history">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></svg>
          </span>
        </div>

        <div className="flex min-h-0 flex-1 flex-col justify-end gap-1 overflow-hidden px-3 py-2">
          {messages.map((m, i) => (
            <div
              key={i}
              style={{ '--i': i }}
              className={`pop-in flex max-w-[85%] flex-col gap-0.5 ${m.from === 'me' ? 'items-end self-end' : 'items-start self-start'}`}
            >
              <span
                className={`rounded-2xl px-2.5 py-1.5 text-[11.5px] leading-snug ${
                  m.from === 'me' ? 'rounded-br-md bg-ink text-on-ink' : 'rounded-bl-md bg-chip text-body'
                }`}
              >
                {m.text}
              </span>
              <span className="flex items-center gap-1 px-1 text-[9px] leading-none text-quiet">
                {m.time}
                {m.read && <span className="text-ok">✓✓</span>}
              </span>
            </div>
          ))}
          <div style={{ '--i': messages.length }} className="pop-in flex items-center gap-1.5 self-start text-[10px] text-quiet">
            <span className="flex gap-[3px] rounded-full bg-chip px-2 py-1.5">
              <span className="typing-dot size-1 rounded-full bg-muted" />
              <span className="typing-dot size-1 rounded-full bg-muted" style={{ animationDelay: '150ms' }} />
              <span className="typing-dot size-1 rounded-full bg-muted" style={{ animationDelay: '300ms' }} />
            </span>
            Anshu is typing
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-line px-2.5 py-2">
          <span className="flex-1 truncate rounded-lg bg-field px-2.5 py-1.5 text-[11px] leading-none text-quiet">Message Anshu…</span>
          <span className="grid size-6 place-items-center rounded-lg bg-ink text-on-ink">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </span>
        </div>
      </div>
    </div>
  );
}

/* Scorify: the app's own formulas (conversions.py). CGPA = mean of SGPAs;
   Mumbai University % = 7.1 × CGPA + 11; standard % = CGPA × 9.5. */
// Sample scores for the preview only, not real results.
const sgpas = [8.6, 9.1, 8.5, 8.9, 8.7, 9.0];
const round2 = (n) => Math.round(n * 100) / 100;
const cgpa = round2(sgpas.reduce((s, v) => s + v, 0) / sgpas.length);
const muPercent = round2(7.1 * cgpa + 11);
const stdPercent = round2(cgpa * 9.5);
const fmt = (n) => n.toFixed(2);

function ScorePreview() {
  return (
    <div className="flex h-full flex-col gap-3 rounded-[14px] bg-surface p-3.5 shadow-raised">
      {/* Converter modes */}
      <div className="flex gap-1 rounded-lg bg-page-2 p-1 text-[10.5px] font-medium leading-none">
        {['SGPA → CGPA', 'CGPA → %', 'MU formula'].map((t, i) => (
          <span key={t} className={`flex-1 rounded-md px-2 py-1.5 text-center ${i === 2 ? 'bg-surface text-ink shadow-lift' : 'text-muted'}`}>
            {t}
          </span>
        ))}
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-3">
        {/* Inputs */}
        <div className="flex flex-col gap-1.5">
          <span className="text-[10.5px] leading-none text-quiet">Semester SGPA</span>
          <div className="grid flex-1 grid-cols-2 gap-1.5">
            {sgpas.map((v, i) => (
              <div key={i} style={{ '--i': i }} className="pop-in flex flex-col justify-center gap-1 rounded-lg border border-line bg-field px-2 py-1.5 leading-none">
                <span className="text-[9px] text-quiet">Sem {i + 1}</span>
                <span className="ui-mono text-[12.5px] text-ink">{fmt(v)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Result */}
        <div style={{ '--i': 6 }} className="pop-in flex flex-col justify-between gap-2 rounded-xl bg-ink p-3 text-on-ink">
          <div className="flex items-center justify-between text-[10.5px] leading-none text-on-ink/60">
            <span>Mumbai University</span>
            <span className="ui-mono rounded bg-on-ink/10 px-1.5 py-1 text-on-ink/80">CGPA {fmt(cgpa)}</span>
          </div>
          <div className="flex flex-col gap-1 leading-none">
            <span className="ui-mono font-display text-[30px]">{fmt(muPercent)}%</span>
            <span className="ui-mono text-[10.5px] text-on-ink/60">7.1 × {fmt(cgpa)} + 11</span>
          </div>
          <div className="flex items-center justify-between border-t border-on-ink/10 pt-2 text-[10.5px] leading-none">
            <span className="text-on-ink/60">Standard (× 9.5)</span>
            <span className="ui-mono">{fmt(stdPercent)}%</span>
          </div>
        </div>
      </div>

      {/* Report */}
      <div className="flex items-center gap-2.5 rounded-lg bg-chip px-2.5 py-2 text-[11px] leading-none">
        <span className="rounded bg-ink px-1.5 py-1 text-[8.5px] font-semibold text-on-ink">PDF</span>
        <span className="min-w-0 flex-1 truncate text-body">score-report.pdf · 6 semesters</span>
        <span className="inline-flex items-center gap-1 font-medium text-ink">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
          Download
        </span>
      </div>
    </div>
  );
}

const previews = { price: PricePreview, chat: ChatPreview, score: ScorePreview };

/* ---------- Cards ---------- */

function Links({ project }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button href={project.demo} external size="sm" aria-label={`${project.title}: live demo`}>
        Live demo
        <ArrowUpRight size={13} />
      </Button>
      <Button href={project.code} external variant="secondary" size="sm" aria-label={`${project.title}: source code`}>
        <GithubIcon size={15} />
        Source
      </Button>
    </div>
  );
}

function Features({ items }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-2 p-0">
      {items.map((f) => (
        <li key={f} className="flex items-center gap-2 text-[14px] leading-snug text-body">
          <CheckIcon size={15} className="shrink-0 text-ink" />
          {f}
        </li>
      ))}
    </ul>
  );
}

function FeaturedProject({ project }) {
  const Preview = previews[project.id];
  return (
    <article data-reveal className="card-lift grid grid-cols-1 gap-2 rounded-3xl bg-plate p-2 shadow-well lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="flex flex-col gap-6 rounded-[18px] bg-surface p-6 shadow-raised md:p-8">
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-medium text-quiet">01 · Featured</span>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="font-display text-[26px] leading-[1.15] md:text-[32px]">{project.title}</h3>
          <p className="text-[17px] font-medium leading-[1.4] text-muted">{project.headline}</p>
        </div>
        <p className="text-[15px] leading-relaxed text-body">{project.description}</p>
        <Features items={project.features} />
        <div className="mt-auto flex flex-col gap-5">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => <Tag key={t}>{t}</Tag>)}
          </div>
          <Links project={project} />
        </div>
      </div>
      <div className="min-h-[300px] p-2 md:p-4" aria-hidden="true">
        <Preview />
      </div>
    </article>
  );
}

function ProjectCard({ project, index }) {
  const Preview = previews[project.id];
  return (
    <article data-reveal style={{ '--i': index }} className="card-lift flex flex-col gap-2 rounded-3xl bg-plate p-2 shadow-well">
      <div className="h-[300px] p-2 md:p-3" aria-hidden="true">
        <Preview />
      </div>
      <div className="flex flex-1 flex-col gap-4 rounded-[18px] bg-surface p-6 shadow-raised">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-[22px] leading-[1.2]">{project.title}</h3>
          <span className="text-[13px] font-medium text-quiet">0{index + 2}</span>
        </div>
        <p className="text-[15px] font-medium leading-[1.45] text-muted">{project.headline}</p>
        <Features items={project.features} />
        <div className="mt-auto flex flex-col gap-4 pt-1">
          <p className="text-[13px] text-quiet">
            Built with <span className="text-body">{project.tech.join(', ')}</span>
          </p>
          <Links project={project} />
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [featured, ...rest] = projects;
  return (
    <Section id="work" label>
      <SectionHeading
        id="work"
        title="Projects that are live, and open source."
        lead="Each one is deployed with a public demo and its full source on GitHub."
      />
      <div className="mt-12 flex flex-col gap-4 md:mt-16">
        <FeaturedProject project={featured} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {rest.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </Section>
  );
}
