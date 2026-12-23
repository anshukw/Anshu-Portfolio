import { experience, stack } from '../data';
import portrait from '../assets/portrait-cutout.webp';
import TechIcon from './TechIcon';

const currentRole = experience[0].roles[0];
const dailyStack = stack.map((s) => s.main);

/**
 * Portrait, read like a profile card (below the text on small screens, beside it from lg): the
 * cut-out rises out of the card's top edge, lit by a soft spotlight and a warm glint that echo its
 * rim light, over who I am and where I work. The daily-stack logos beside the name link to the
 * stack section.
 */
export default function Portrait() {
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
