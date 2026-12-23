// Shared primitives: icons, buttons, labels, section headings, layout.

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export const Icon = ({ d, size = 18, width = 1.8, className = '', children }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" strokeWidth={width} {...stroke}>
    {d ? <path d={d} /> : children}
  </svg>
);

export const ArrowRight = ({ size = 16 }) => <Icon className="nudge" size={size} width={2} d="M5 12h14M13 6l6 6-6 6" />;
export const ArrowUpRight = ({ size = 14 }) => <Icon className="nudge-up" size={size} width={2} d="M7 17L17 7M8 7h9v9" />;
export const CheckIcon = ({ size = 16, className = '' }) => <Icon className={className} size={size} width={2.2} d="M5 12l5 5L20 7" />;

export const MailIcon = ({ size = 18 }) => (
  <Icon size={size}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </Icon>
);
export const LinkedInIcon = ({ size = 18 }) => (
  <Icon size={size}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 014 0v4M12 10v7" />
  </Icon>
);
export const InstagramIcon = ({ size = 18 }) => (
  <Icon size={size}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.5 6.5v.01" />
  </Icon>
);
export const FileIcon = ({ size = 18 }) => (
  <Icon size={size}>
    <path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9z" />
    <path d="M14 3v6h6M12 12v6M9 15l3 3 3-3" />
  </Icon>
);
export const PinIcon = ({ size = 15 }) => (
  <Icon size={size} width={2}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Icon>
);
export const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 00-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 015.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0012 .5z" />
  </svg>
);

const sizes = {
  sm: 'h-9 px-3.5 gap-1.5 text-sm',
  md: 'h-10 px-4 gap-2 text-sm',
  lg: 'h-12 px-5 gap-2 text-[15px]',
  xl: 'h-14 px-7 gap-2.5 text-[17px] rounded-[14px]',
};
const variants = {
  primary: 'btn-primary bg-ink text-on-ink border border-ink',
  secondary: 'btn-secondary bg-surface text-ink border border-white/10',
};

export function Button({ variant = 'primary', size = 'md', href, external, className = '', children, ...rest }) {
  const cls = `btn inline-flex items-center justify-center whitespace-nowrap rounded-xl font-medium leading-none no-underline cursor-pointer ${sizes[size]} ${variants[variant]} ${className}`;
  if (href) {
    const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a href={href} className={cls} {...ext} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}

/** Tech tag. */
export const Tag = ({ children, strong = false }) => (
  <span
    className={`inline-flex h-7 items-center rounded-lg px-2.5 text-[13px] font-medium leading-none ${
      strong ? 'bg-ink text-on-ink' : 'bg-chip text-body'
    }`}
  >
    {children}
  </span>
);

export const Section = ({ id, label, className = '', children }) => (
  <section id={id} aria-labelledby={label ? `${id}-title` : undefined} className={`py-[72px] md:py-24 lg:py-32 ${className}`}>
    <Container>{children}</Container>
  </section>
);

/** Text whose words brighten one after another as it scrolls up to reading height (see "Scroll story" in index.css). */
export function ScrubText({ children, className = '' }) {
  const words = children.split(' ');
  return (
    <p className={`scrub ${className}`}>
      {words.map((w, i) => (
        <span key={i} style={{ '--w': (i / words.length).toFixed(2) }}>
          {w}
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </p>
  );
}

export function SectionHeading({ id, title, lead, align = 'left', className = '' }) {
  const center = align === 'center';
  return (
    <div data-reveal className={`flex flex-col gap-4 ${center ? 'items-center text-center mx-auto' : 'items-start'} max-w-[760px] ${className}`}>
      <h2 id={id ? `${id}-title` : undefined} className="font-display text-[34px] md:text-[44px] lg:text-[56px] leading-[1.05]">
        {title}
      </h2>
      {lead && <ScrubText className="geom-50 text-[19px] md:text-2xl leading-[1.35] font-medium text-muted">{lead}</ScrubText>}
    </div>
  );
}

export const Container = ({ className = '', children }) => (
  <div className={`mx-auto w-[calc(100%-16px)] sm:w-[calc(100%-48px)] max-w-page px-3.5 ${className}`}>{children}</div>
);

/** Square tile for a line icon. */
export const IconTile = ({ children, className = '' }) => (
  <div className={`grid size-10 shrink-0 place-items-center rounded-xl bg-surface-2 text-ink shadow-raised ${className}`}>{children}</div>
);
