import { Fragment } from 'react';
import { CheckIcon, Section, SectionHeading } from './ui';
import TechIcon from './TechIcon';
import { languages, stack } from '../data';

const delivery = stack[stack.length - 1];
const path = stack.slice(0, -1);

// Where each layer's span sits in the trace, as [left, width] percentages: every call nests inside the one before.
const spans = [[0, 100], [12, 76], [34, 36], [0, 100]];

/**
 * One example request, followed through the stack. Beside the list it moves with the layer being
 * read; stacked above it (small screens) it plays as it scrolls past. Without scroll-driven
 * animation, or with reduced motion, it shows the finished trace.
 */
function RequestTrace() {
  return (
    <figure className="trace m-0 flex flex-col gap-4 rounded-3xl bg-plate p-2 shadow-well">
      <div className="flex flex-col gap-4 rounded-[18px] bg-surface p-3 shadow-raised sm:p-5">
        <div className="flex items-center gap-3 text-[13px] leading-none">
          <span className="ui-mono font-semibold text-ink">PATCH</span>
          <span className="ui-mono min-w-0 flex-1 truncate text-body">/admin/pricing/42</span>
          <span className="relative">
            <span className="trace-ok ui-mono block rounded-md bg-ok-bg px-2 py-1.5 font-semibold text-ok">200 OK</span>
            <span aria-hidden="true" className="trace-wait absolute inset-0 grid place-items-center rounded-md bg-chip text-body opacity-0">···</span>
          </span>
        </div>

        <div className="relative rounded-2xl border border-dashed border-line-2 p-2.5 sm:p-3">
          <span aria-hidden="true" style={{ '--l': 3, '--tl': '--layer-3' }} className="trace-ship pointer-events-none absolute -inset-px rounded-2xl border border-dashed border-ok/70 shadow-[0_0_28px_-6px_rgba(61,214,140,0.45)]" />
          <div className="mb-2.5 flex items-center justify-between px-1 text-[12px] text-quiet">
            {[delivery.main, delivery.also[0]].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5">
                <TechIcon name={t} size={12} />
                {t}
              </span>
            ))}
          </div>
          <ol className="m-0 grid list-none grid-cols-3 gap-2 p-0 sm:gap-[18px]">
            {path.map((s, i) => (
              <li key={s.layer} className="relative flex min-w-0 flex-col gap-1.5 rounded-xl bg-surface-2 px-2 py-3 shadow-raised sm:px-3">
                <span aria-hidden="true" style={{ '--l': i, '--tl': `--layer-${i}` }} className="trace-node pointer-events-none absolute inset-0 rounded-xl border border-accent bg-accent/10 opacity-0 shadow-[0_0_24px_-4px_rgba(232,96,42,0.55)]" />
                <span className="flex items-center justify-between gap-1 text-[11.5px] leading-none text-muted">
                  {s.layer}
                  <TechIcon name={s.main} size={13} brand />
                </span>
                <span className="truncate text-[11px] font-medium leading-tight text-ink min-[375px]:text-[12px] sm:text-[14px]">{s.main}</span>
              </li>
            ))}
          </ol>
          {/* The wire: the request runs along it, and the response comes back. */}
          <div aria-hidden="true" className="relative mx-[16.6%] mb-1 mt-4 h-px bg-line-2">
            <div className="trace-packet absolute inset-0">
              <span className="absolute left-0 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_3px_rgba(232,96,42,0.6)]" />
              <span className="trace-reply absolute left-0 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ok shadow-[0_0_14px_3px_rgba(61,214,140,0.55)]" />
            </div>
          </div>
        </div>

        <ol className="m-0 flex list-none flex-col gap-2.5 p-0">
          {stack.map((s, i) => (
            <li key={s.layer} style={{ '--l': i, '--tl': `--layer-${i}` }} className="grid grid-cols-[minmax(0,1fr)_34%] items-center gap-4 text-[13px] leading-snug">
              <span className="flex min-w-0 items-center gap-2.5">
                <span aria-hidden="true" className="relative size-4 shrink-0 rounded-full border border-line-2">
                  <span className="trace-check absolute -inset-px grid place-items-center rounded-full bg-ok text-on-ink">
                    <CheckIcon size={10} />
                  </span>
                </span>
                <span className="trace-text text-body">{s.trace}</span>
              </span>
              <span aria-hidden="true" className="relative h-1.5 rounded-full bg-white/[0.05]">
                <span
                  className={`trace-span absolute inset-y-0 origin-left rounded-full ${i === 3 ? 'bg-ok' : 'bg-accent'}`}
                  style={{ left: `${spans[i][0]}%`, width: `${spans[i][1]}%` }}
                />
              </span>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="px-3 pb-2 text-[13px] text-muted">
        My default path for a request, packaged with {delivery.main} and shipped by {delivery.also[0]}.
      </figcaption>
    </figure>
  );
}

export default function Stack() {
  return (
    <Section id="stack" label>
      <SectionHeading
        id="stack"
        title="The stack, layer by layer."
        lead="One default for each layer a request passes through, and the alternatives I reach for when a project needs them."
      />
      <div className="stack-scene mt-12 grid grid-cols-1 gap-12 md:mt-16 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div data-reveal>
            <RequestTrace />
          </div>
          <p data-reveal className="mt-8 text-[14px] leading-relaxed text-muted">
            Written in{' '}
            {languages.main.map((l, i) => (
              <Fragment key={l}>
                {i > 0 && ' and '}
                <span className="inline-flex items-center gap-1.5 align-[-2px] text-ink">
                  <TechIcon name={l} size={13} brand />
                  {l}
                </span>
              </Fragment>
            ))}
            , along with{' '}
            {languages.also.slice(0, -1).join(', ')} and {languages.also.at(-1)}, plus{' '}
            {languages.data.slice(0, -1).join(', ')} and {languages.data.at(-1)} for data analysis.
          </p>
        </div>

        <ol className="layers relative m-0 flex list-none flex-col p-0">
          {/* The same request, running down the list at reading height. */}
          <li aria-hidden="true" className="absolute bottom-0 left-[17px] top-0 w-px bg-line-2 md:left-[23px]">
            <span className="rail-fill" />
            <span className="layer-packet">
              <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_18px_4px_rgba(232,96,42,0.6)]" />
            </span>
          </li>
          {stack.map((s, i) => (
            <li
              key={s.layer}
              className="layer grid grid-cols-[36px_minmax(0,1fr)] gap-x-4 py-8 md:grid-cols-[48px_minmax(0,1fr)] md:py-12"
            >
              <span className="ui-mono relative z-10 grid size-9 place-items-center rounded-full border border-line-2 bg-page text-[13px] text-muted md:size-12">
                <span aria-hidden="true" className="layer-node absolute -inset-px rounded-full border border-accent bg-accent/15 opacity-0" />
                {String(i + 1).padStart(2, '0')}
              </span>

              <div className="flex min-w-0 flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <p className="text-[14px] text-muted">
                    <span className="font-medium text-body">{s.layer}</span>
                    <span className="text-quiet"> · {s.role}</span>
                  </p>
                  <h3 className="flex items-center gap-3 font-display text-[28px] leading-[1.1] md:text-[32px]">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface shadow-raised md:size-11">
                      <TechIcon name={s.main} size={20} brand />
                    </span>
                    {s.main}
                  </h3>
                  <p className="max-w-[46ch] text-[15px] leading-relaxed text-body">{s.why}</p>
                </div>

                <dl className="m-0 grid grid-cols-[76px_minmax(0,1fr)] sm:grid-cols-[88px_minmax(0,1fr)] gap-x-4 gap-y-2 text-[13.5px] leading-relaxed">
                  <dt className="text-quiet">Also</dt>
                  <dd className="m-0">
                    <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1.5 p-0 text-muted">
                      {s.also.map((t) => (
                        <li key={t} className="inline-flex items-center gap-1.5">
                          <TechIcon name={t} size={13} className="text-quiet" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </dd>
                  <dt className="text-quiet">Shipped in</dt>
                  <dd className="m-0 text-muted">{s.usedIn}</dd>
                </dl>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
