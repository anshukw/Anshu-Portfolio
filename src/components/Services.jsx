import { Icon, IconTile, Section, SectionHeading } from './ui';
import { services } from '../data';

export default function Services() {
  return (
    <Section id="services" label className="bg-white/[0.022]">
      <SectionHeading
        id="services"
        title="From the database to the deploy."
        lead="I own a feature end to end: the schema, the API, the screen that uses it, and the pipeline that ships it."
      />
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
        {services.map((s, i) => (
          <div key={s.title} data-reveal style={{ '--i': i % 3 }} className="card-lift flex flex-col gap-4 rounded-2xl bg-surface p-6 shadow-lift">
            <IconTile>
              <Icon d={s.icon} size={19} />
            </IconTile>
            <div className="flex flex-col gap-2">
              <h3 className="text-[19px] font-medium leading-[1.28]">{s.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{s.desc}</p>
            </div>
          </div>
        ))}

        <div data-reveal style={{ '--i': 2 }} className="flex flex-col justify-between gap-6 rounded-2xl bg-ink p-6 text-on-ink">
          <div className="flex flex-col gap-2">
            <span className="text-[13px] font-medium text-on-ink/60">Performance</span>
            <span className="font-display text-[44px] leading-none">56 → 80+</span>
            {/* The score's scale: a mark at 56, filled to 80. */}
            <span aria-hidden="true" className="relative mt-3 block h-1.5 rounded-full bg-on-ink/10">
              <span className="score-raise absolute inset-y-0 left-0 w-[80%] origin-left rounded-full bg-accent" />
              <span className="absolute -inset-y-1 left-[56%] w-0.5 rounded-full bg-on-ink" />
            </span>
          </div>
          <p className="text-[15px] leading-relaxed text-on-ink/70">
            Lighthouse score on a production site after Core Web Vitals tuning, tracked with GA4 and GTM.
          </p>
        </div>
      </div>
    </Section>
  );
}
