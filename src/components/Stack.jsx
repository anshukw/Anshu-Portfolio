import { Fragment } from 'react';
import { Section, SectionHeading } from './ui';
import TechIcon from './TechIcon';
import { languages, stack } from '../data';

const delivery = stack[stack.length - 1];
const path = stack.slice(0, -1);

// The default request path, drawn inside the container that ships it.
function PathDiagram() {
  return (
    <figure data-reveal className="m-0 mt-10 flex flex-col gap-3">
      <div className="rounded-2xl border border-dashed border-line-2 p-2.5 pt-2.5 sm:p-3">
        <div className="mb-2.5 flex items-center justify-between px-1 text-[12px] text-quiet">
          {[delivery.main, delivery.also[0]].map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5">
              <TechIcon name={t} size={12} />
              {t}
            </span>
          ))}
        </div>
        <ol className="m-0 grid list-none grid-cols-[minmax(0,1fr)_14px_minmax(0,1fr)_14px_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_18px_minmax(0,1fr)_18px_minmax(0,1fr)] items-center p-0">
          {path.map((s, i) => [
            i > 0 && (
              <li key={`${s.layer}-arrow`} aria-hidden="true" style={{ '--i': i * 2 - 1 }} className="pop-in flex justify-center text-quiet">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 6h8M7 3l3 3-3 3" />
                </svg>
              </li>
            ),
            <li
              key={s.layer}
              style={{ '--i': i * 2 }}
              className="pop-in flex min-w-0 flex-col gap-1 rounded-xl bg-surface px-2.5 py-2.5 shadow-raised sm:px-3"
            >
              <span className="flex items-center justify-between gap-1 text-[11.5px] leading-none text-quiet">
                {s.layer}
                <TechIcon name={s.main} size={13} brand />
              </span>
              <span className="truncate text-[13px] font-medium sm:text-[14px] leading-tight text-ink">{s.main}</span>
            </li>,
          ])}
        </ol>
      </div>
      <figcaption className="px-1 text-[13px] text-muted">
        My default path for a request, packaged with {delivery.main} and shipped by {delivery.also[0]}.
      </figcaption>
    </figure>
  );
}

export default function Stack() {
  return (
    <Section id="stack" label>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="stack"
            title="The stack, layer by layer."
            lead="One default for each layer a request passes through, and the alternatives I reach for when a project needs them."
          />
          <PathDiagram />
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

        <ol className="m-0 flex list-none flex-col border-t border-line p-0">
          {stack.map((s, i) => (
            <li
              key={s.layer}
              data-reveal
              style={{ '--i': i }}
              className="grid grid-cols-[36px_minmax(0,1fr)] gap-x-4 border-b border-line py-8 md:grid-cols-[48px_minmax(0,1fr)] md:py-10"
            >
              <span className="ui-mono pt-1 text-[13px] text-quiet">{String(i + 1).padStart(2, '0')}</span>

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
