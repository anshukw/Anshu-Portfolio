import { useState } from 'react';
import profileImg from '../assets/portrait-avatar-cutout.webp';
import { Button } from './ui';
import { links, nav } from '../data';
import { useActiveSection, useScrolled } from '../hooks';

const ids = nav.map((n) => n.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);
  const scrolled = useScrolled();

  return (
    <header className="sticky top-2 z-50 mx-auto mt-2 w-[calc(100%-16px)] sm:w-[calc(100%-48px)] max-w-page">
      <nav
        aria-label="Main"
        className={`relative flex h-16 items-center justify-between gap-4 rounded-2xl bg-[rgba(23,23,23,0.72)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)] px-3.5 backdrop-blur-[12px] transition-shadow duration-300 ${
          scrolled || open ? "ring-1 ring-black/40" : ""
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5 rounded-lg no-underline" aria-label="Anshu Kushwaha, back to top">
          <img src={profileImg} alt="" width="32" height="32" className="size-8 rounded-full bg-[radial-gradient(circle_at_50%_35%,rgba(232,96,42,0.65),#1C1C1C_72%)] object-cover shadow-lift" />
          <span className="font-display text-[19px] leading-none text-ink">Anshu Kushwaha</span>
        </a>

        <ul className="m-0 hidden list-none items-center gap-1 p-0 lg:flex">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium no-underline transition-colors duration-150 ${
                  active === item.id ? 'bg-surface text-ink shadow-lift' : 'text-muted hover:text-ink hover:bg-white/[0.06]'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button href={links.cv} external variant="secondary" size="sm" className="hidden md:inline-flex">
            Resume
          </Button>
          <Button href="#contact" size="sm" className="hidden sm:inline-flex">
            Get in touch
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-9 cursor-pointer place-items-center rounded-lg border-0 bg-surface text-ink shadow-lift lg:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
        <span aria-hidden="true" className="read-progress pointer-events-none absolute inset-x-4 bottom-0 h-px origin-left bg-accent" />
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="mt-2 rounded-2xl bg-surface p-2 shadow-float lg:hidden"
      >
        <ul className="m-0 flex list-none flex-col p-0">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-3.5 py-3 text-[15px] font-medium no-underline ${
                  active === item.id ? 'bg-chip text-ink' : 'text-body'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="grid grid-cols-2 gap-2 p-1.5 pt-2">
          <Button href={links.cv} external variant="secondary" onClick={() => setOpen(false)}>
            Resume
          </Button>
          <Button href="#contact" onClick={() => setOpen(false)}>
            Get in touch
          </Button>
        </div>
      </div>
    </header>
  );
}
