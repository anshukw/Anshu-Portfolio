import { useSyncExternalStore } from 'react';
import { ArrowUpRight, CheckIcon, Icon, IconTile, Section, SectionHeading, Tag } from './ui';
import muLogo from '../assets/mumbai-university.webp';
import nptelLogo from '../assets/nptel.webp';
import { certifications, courses, education, experience, links } from '../data';
import { tenure } from '../time';

const noSubscribe = () => () => {};

// Depends on today's date, so it is left out of the prerendered HTML and filled in by the browser.
function Tenure({ start }) {
  const text = useSyncExternalStore(noSubscribe, () => tenure(start), () => '');
  return text && <span className="text-quiet"> · {text}</span>;
}

function Highlights({ items }) {
  return (
    <dl className="m-0 grid grid-cols-1 gap-2 sm:grid-cols-3">
      {items.map((h, i) => (
        <div key={h.value} style={{ '--i': i }} className="pop-in flex flex-col gap-1.5 rounded-xl bg-plate p-4 shadow-well">
          <dt className="order-2 text-[13px] leading-snug text-muted">{h.label}</dt>
          <dd className="order-1 m-0 font-display text-[22px] leading-none tabular-nums text-ink">{h.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Role({ role, first, last }) {
  return (
    <li className="relative grid grid-cols-[20px_minmax(0,1fr)] gap-4 md:gap-6">
      {/* Node and the rail down to the next entry. */}
      <div className="relative flex justify-center">
        {role.current ? (
          <span className="relative z-10 mt-[7px] grid size-[14px] place-items-center rounded-full bg-ok-bg">
            <span className="live size-2 rounded-full bg-ok" />
          </span>
        ) : (
          <span className="relative z-10 mt-[7px] size-[14px] rounded-full border-2 border-line-2 bg-surface" />
        )}
        {!(first && last) && (
          <span
            aria-hidden="true"
            className={`rail-grow absolute w-px bg-line-2 ${first ? 'top-[26px]' : 'top-0'} ${last ? 'h-2' : 'bottom-0'}`}
          >
            <span className="rail-fill" />
          </span>
        )}
      </div>

      <div className={`flex min-w-0 flex-col gap-5 ${last ? '' : 'pb-10'}`}>
        <div className="flex flex-col gap-1.5">
          <h4 className="font-display text-[20px] leading-[1.2] md:text-[22px]">{role.title}</h4>
          <p className="flex flex-wrap items-center gap-x-2 text-[14px] text-muted">
            <span className={role.current ? 'font-medium text-ok' : ''}>{role.dates}</span>
            <span aria-hidden="true" className="text-quiet">·</span>
            <span>{role.type}</span>
          </p>
        </div>

        {role.highlights && <Highlights items={role.highlights} />}

        {role.points ? (
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {role.points.map((p) => (
              <li key={p} className="grid grid-cols-[18px_minmax(0,1fr)] gap-2.5 text-[15px] leading-relaxed text-body">
                <CheckIcon size={16} className="mt-[5px] text-ink" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[15px] leading-relaxed text-body">{role.summary}</p>
        )}

        {role.stack && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[13px] text-quiet">Worked with</span>
            {role.stack.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        )}
      </div>
    </li>
  );
}

function Promotion() {
  return (
    <li className="relative grid grid-cols-[20px_minmax(0,1fr)] gap-4 pb-10 md:gap-6">
      <div className="relative flex justify-center">
        <span aria-hidden="true" className="rail-grow absolute inset-y-0 w-px bg-line-2">
          <span className="rail-fill" />
        </span>
        <span className="relative z-10 grid size-5 place-items-center rounded-full bg-ink text-on-ink">
          <Icon size={11} width={2.6} d="M12 19V5M6 11l6-6 6 6" />
        </span>
      </div>
      <span className="self-center text-[13px] font-medium text-body">Promoted to full-time</span>
    </li>
  );
}

function CertCard({ c }) {
  return (
    <article className="flex w-full flex-col gap-6 rounded-2xl bg-surface p-6 shadow-lift">
      <header className="flex items-start gap-4">
        <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-1 shadow-raised">
          <img src={nptelLogo} alt={`${c.issuer} logo`} width="32" height="32" loading="lazy" decoding="async" className="size-8" />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h4 className="text-[17px] font-medium leading-snug text-ink">{c.name}</h4>
          <p className="text-[14px] text-muted">
            {c.issuer} · {c.institute}
          </p>
          <p className="text-[13px] text-quiet">
            {c.date} · {c.length}
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-chip px-2.5 py-1 text-[12px] font-medium leading-none text-body">{c.tier}</span>
      </header>

      <div className="flex flex-col gap-3 rounded-xl bg-plate p-4 shadow-well">
        <div className="flex items-end justify-between gap-4">
          <span className="text-[13px] text-muted">Consolidated score</span>
          <span className="font-display text-[26px] leading-none tabular-nums text-ink">{c.score}%</span>
        </div>
        <div className="h-1.5 overflow-clip rounded-full bg-white/[0.06]" role="presentation">
          <div className="fill-in h-full origin-left rounded-full bg-ink" style={{ width: `${c.score}%` }} />
        </div>
        <dl className="m-0 flex flex-wrap gap-x-5 gap-y-1 text-[13px]">
          {c.parts.map((p) => (
            <div key={p.label} className="flex gap-1.5">
              <dt className="text-quiet">{p.label}</dt>
              <dd className="m-0 tabular-nums text-body">{p.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="mt-auto flex flex-wrap items-center gap-x-2 text-[12.5px] text-quiet">
        Credential ID
        <span className="ui-mono break-all text-muted">{c.id}</span>
      </p>
    </article>
  );
}

function Certifications() {
  return (
    <div className="mt-16 flex flex-col gap-6">
      <div data-reveal className="flex flex-wrap items-end justify-between gap-3">
        <h3 className="font-display text-[22px] md:text-[24px]">Licenses &amp; certifications</h3>
        <a
          href={links.linkedinCerts}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-muted no-underline transition-colors hover:text-ink"
        >
          See all on LinkedIn
          <ArrowUpRight size={13} />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {certifications.map((c, i) => (
          <div key={c.id} data-reveal style={{ '--i': i }} className="flex">
            <CertCard c={c} />
          </div>
        ))}
      </div>

      <div data-reveal className="flex flex-col gap-3 rounded-2xl border border-line px-6 py-5 sm:flex-row sm:items-center sm:gap-6">
        <h4 className="shrink-0 text-[14px] font-medium text-body">Also completed</h4>
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {courses.map((c) => (
            <li key={c}>
              <Tag>{c}</Tag>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <Section id="experience" label className="bg-white/[0.022]">
      <SectionHeading
        id="experience"
        title="Where I've shipped."
        lead="Production dashboards, APIs and public websites, from internship to full-time."
      />

      <ol className="m-0 mt-12 flex list-none flex-col gap-4 p-0 md:mt-16">
        {experience.map((c, i) => (
          <li key={c.company} data-reveal style={{ '--i': i }} className="company rounded-2xl bg-surface p-6 shadow-lift md:p-8 lg:p-10">
            <header className="flex flex-wrap items-center gap-4 border-b border-line pb-6 md:pb-8">
              <IconTile className="size-11 rounded-2xl md:size-12 font-display text-[15px] tracking-tight">{c.monogram}</IconTile>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <h3 className="font-display text-[22px] leading-[1.15] md:text-[26px]">{c.company}</h3>
                <p className="text-[14px] text-muted">
                  {c.period}
                  {c.start && <Tenure start={c.start} />}
                </p>
              </div>
              {c.start && (
                <span className="hidden h-7 items-center sm:inline-flex gap-1.5 rounded-full bg-ok-bg px-2.5 text-[12.5px] font-medium leading-none text-ok">
                  <span className="live size-1.5 rounded-full bg-ok" />
                  Current
                </span>
              )}
            </header>

            <ol className="m-0 mt-6 flex list-none flex-col p-0 md:mt-8">
              {c.roles.map((r, j) => [
                r.promoted && <Promotion key={`${r.dates}-promo`} />,
                <Role key={r.dates} role={r} first={j === 0} last={j === c.roles.length - 1} />,
              ])}
            </ol>
          </li>
        ))}
      </ol>

      <div className="mt-16 flex flex-col gap-6">
        <h3 data-reveal className="font-display text-[22px] md:text-[24px]">Education</h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {education.map((e, i) => (
            <div key={e.degree} data-reveal style={{ '--i': i }} className="flex items-start gap-4 rounded-2xl bg-surface p-6 shadow-lift">
              <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-1 shadow-raised">
                <img src={muLogo} alt={`${e.university} emblem`} width="32" height="32" loading="lazy" decoding="async" className="size-8" />
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="flex items-center justify-between gap-3 text-[13px] text-muted">
                  {e.years}
                  {e.grade && <span className="font-medium tabular-nums text-body">{e.grade}</span>}
                </span>
                <span className="text-[17px] font-medium leading-snug text-ink">{e.degree}</span>
                <span className="text-[14px] leading-snug text-body">{e.school}</span>
                <span className="text-[13px] text-quiet">{e.university}</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      <Certifications />
    </Section>
  );
}
