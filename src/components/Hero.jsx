import { ArrowRight, Button, Container, FileIcon, GithubIcon, LinkedInIcon, PinIcon } from './ui';
import { experience, links, stack, stats, tools } from '../data';
import TechIcon from './TechIcon';
import portrait from '../assets/portrait-cutout.webp';

const requests = [
  { method: 'POST', path: '/auth/login', status: '200', note: 'JWT issued' },
  { method: 'POST', path: '/auth/2fa/verify', status: '200', note: 'TOTP verified' },
  { method: 'GET', path: '/admin/pricing', status: '200', note: 'role: editor' },
  { method: 'PATCH', path: '/admin/pricing/42', status: '200', note: 'audit logged' },
  { method: 'POST', path: '/site/rebuild', status: '202', note: 'queued' },
];

const pipeline = [
  { step: 'Tests', state: 'done' },
  { step: 'Build image', state: 'done' },
  { step: 'Approval', state: 'done' },
  { step: 'Deploy', state: 'running' },
];

/** Decorative product shot: an API log beside a deploy pipeline. */
function ApiWindow() {
  return (
    <div aria-hidden="true" className="relative rounded-[20px] bg-plate p-2 shadow-well md:p-3">
      <div className="overflow-hidden rounded-[14px] bg-surface shadow-raised">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3 text-[13px] leading-none">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 whitespace-nowrap font-medium text-ink">admin-api</span>
          <span className="hidden whitespace-nowrap text-quiet min-[420px]:inline">· FastAPI · PostgreSQL</span>
          <span className="ml-auto hidden items-center gap-1.5 text-ok sm:inline-flex">
            <span className="live size-1.5 rounded-full bg-ok" />
            healthy
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_280px]">
          <ul className="m-0 list-none p-0 ui-mono text-[12.5px] leading-none">
            {requests.map((r, i) => (
              <li
                key={r.path}
                style={{ '--i': i }}
                className="slot-in flex items-center gap-3 border-b border-line/70 px-4 py-3.5 last:border-b-0"
              >
                <span className="w-12 font-semibold text-ink">{r.method}</span>
                <span className="min-w-0 flex-1 truncate text-body">{r.path}</span>
                <span className={`rounded-md px-1.5 py-1 font-semibold ${r.status === '202' ? 'bg-accent/15 text-accent-ink' : 'bg-ok-bg text-ok'}`}>
                  {r.status}
                </span>
                <span className="hidden w-28 text-right text-quiet sm:block">{r.note}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 border-t border-line bg-page-2 p-4 md:border-l md:border-t-0">
            <div className="flex items-center justify-between text-[13px] leading-none">
              <span className="font-medium text-ink">Deploy pipeline</span>
              <span className="text-quiet">GitHub Actions</span>
            </div>
            <ol className="m-0 flex list-none flex-col gap-2 p-0">
              {pipeline.map((p, i) => (
                <li
                  key={p.step}
                  style={{ '--i': i + 2 }}
                  className="slot-in flex items-center gap-2.5 rounded-lg bg-surface px-3 py-2.5 text-[13px] leading-none shadow-lift"
                >
                  {p.state === 'done' ? (
                    <span className="grid size-[18px] place-items-center rounded-full bg-ink text-on-ink">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
                    </span>
                  ) : (
                    <span className="size-[18px] animate-spin rounded-full border-2 border-line-2 border-t-ink" />
                  )}
                  <span className="text-ink">{p.step}</span>
                  <span className="ml-auto text-quiet">{p.state === 'done' ? 'passed' : 'in progress'}</span>
                </li>
              ))}
            </ol>
            <div className="mt-auto flex items-center justify-between rounded-lg border border-dashed border-line-2 px-3 py-2.5 text-[12.5px] leading-none text-muted">
              <span>Rollback</span>
              <span className="font-medium text-ink">v1.4.2 ready</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating metric */}
      <div className="slot-in absolute -bottom-6 left-6 hidden items-center gap-3 rounded-2xl bg-surface px-4 py-3 shadow-float sm:flex" style={{ '--i': 6 }}>
        <div className="flex items-end gap-1 h-8">
          {[38, 46, 42, 56, 70, 80].map((h, i) => (
            <span key={i} style={{ height: `${h}%`, '--i': i }} className={`bar-grow w-1.5 rounded-sm ${i > 3 ? 'bg-ok' : 'bg-line-2'}`} />
          ))}
        </div>
        <div className="flex flex-col gap-1 leading-none">
          <span className="text-[12px] text-muted">Lighthouse performance</span>
          <span className="font-display text-[20px] text-ink">56 → 80+</span>
        </div>
      </div>
    </div>
  );
}

const current = experience[0];
const currentRole = current.roles[0];
const dailyStack = stack.map((s) => s.main);

// Portrait, read like a profile card (below the text on small screens, beside it from lg): the cut-out rises out of the card's top edge,
// lit by a soft spotlight and a warm glint that echo its rim light, over who I am and where I
// work. The daily-stack logos beside the name link to the stack section.
function Portrait() {
  return (
    <figure style={{ '--i': 4 }} className="appear relative mx-auto aspect-[4/5.1] w-full max-w-[360px] lg:m-0 lg:max-w-none">
      <div className="absolute inset-x-0 bottom-0 top-[22%] overflow-hidden rounded-[28px] border border-white/[0.08] bg-gradient-to-b from-surface-2 to-surface shadow-float">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[-40%] size-[115%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(232,96,42,0.22),transparent)]"
        />
        <div aria-hidden="true" className="absolute inset-x-[12%] top-0 h-px bg-gradient-to-r from-transparent via-accent-ink to-transparent" />
      </div>

      {/* Head breaks out of the top; the sides and base stay inside the card. */}
      <div className="absolute inset-x-px bottom-[88px] top-0 overflow-x-clip">
        <img
          src={portrait}
          alt="Anshu Kushwaha, full stack developer in Navi Mumbai"
          width="800"
          height="785"
          fetchPriority="high"
          decoding="async"
          className="absolute bottom-0 left-1/2 block w-[104%] max-w-none -translate-x-1/2"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-surface via-surface/70 to-transparent" />
      </div>

      <figcaption className="absolute inset-x-px bottom-px flex h-[87px] flex-col justify-center gap-1 rounded-b-[27px] bg-surface px-6">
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
  );
}

export default function Hero() {
  return (
    <section id="top" className="pt-20 md:pt-28 lg:pt-[120px]">
      <Container>
        <div className="mx-auto grid max-w-[1040px] grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <span
              style={{ '--i': 0 }}
              className="appear inline-flex h-7 items-center gap-2 rounded-full border border-white/[0.08] bg-surface p-[3px] pr-3 text-[12.5px] font-medium leading-none shadow-raised"
            >
              <span className="inline-flex h-5 items-center gap-1.5 rounded-full bg-ok-bg px-2 text-ok">
                <span className="live size-1.5 rounded-full bg-ok" />
                Available
              </span>
              <span className="text-body">Full-stack &amp; backend roles</span>
            </span>

            <h1
              style={{ '--i': 1 }}
              className="appear mt-6 font-display text-[36px] leading-[1.08] min-[375px]:text-[42px] md:text-[60px] lg:text-[64px]"
            >
              I build secure APIs and the dashboards that run on them.
            </h1>

            <p style={{ '--i': 2 }} className="appear mt-6 max-w-[680px] text-[17px] font-medium leading-[1.4] text-muted md:text-xl">
              I'm Anshu Kushwaha, a backend-focused full stack developer. I design REST APIs and data models, lock them down with
              2FA and role-based access, and ship them with Docker and GitHub Actions.
            </p>

            <div style={{ '--i': 3 }} className="appear mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center lg:justify-start">
              <Button href="#work" size="xl" className="sm:min-w-[230px]">
                See my work
                <ArrowRight />
              </Button>
              <Button href={links.cv} external variant="secondary" size="xl" className="sm:min-w-[230px]">
                <FileIcon />
                Download resume
              </Button>
            </div>

            <div style={{ '--i': 4 }} className="appear mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted lg:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <PinIcon />
                Navi Mumbai, India
              </span>
              <a href={links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 no-underline text-muted transition-colors hover:text-ink">
                <GithubIcon size={15} />
                GitHub
              </a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 no-underline text-muted transition-colors hover:text-ink">
                <LinkedInIcon size={15} />
                LinkedIn
              </a>
            </div>
          </div>

          <Portrait />
        </div>

        <div style={{ '--i': 5 }} className="appear mx-auto mt-14 max-w-[1040px] md:mt-20">
          <ApiWindow />
        </div>

        {/* Proof points */}
        <dl className="mx-auto mt-16 grid max-w-[1040px] grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line shadow-lift md:mt-20 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.value} data-reveal style={{ '--i': i }} className="flex flex-col gap-2 bg-surface p-5 md:p-6">
              <dt className="order-2 text-[13px] leading-[1.4] text-muted">{s.label}</dt>
              <dd className="order-1 m-0 font-display text-[24px] leading-none text-ink md:text-[28px]">{s.value}</dd>
            </div>
          ))}
        </dl>

        {/* Tool marquee */}
        <div className="mt-16 flex flex-col items-center gap-5 md:mt-20">
          <span className="text-sm font-medium text-quiet">Tools I ship with</span>
          <div className="marquee w-full overflow-hidden">
            <div className="marquee-track flex w-max gap-12">
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy === 1 ? 'true' : undefined} className="m-0 flex list-none gap-12 p-0">
                  {tools.map((t) => (
                    <li key={t} className="whitespace-nowrap font-display text-[22px] leading-none text-[#7E7E7E] md:text-[26px]">
                      {t}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
