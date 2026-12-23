import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Button, Container, GithubIcon, InstagramIcon, LinkedInIcon, MailIcon, ScrubText } from './ui';
import { links } from '../data';
import { onTheWire } from '../wire';

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const channels = [
  { label: 'Email', value: links.emailAddress, href: links.email, icon: <MailIcon size={17} /> },
  { label: 'LinkedIn', value: 'in/anshukw', href: links.linkedin, icon: <LinkedInIcon size={17} />, external: true },
  { label: 'GitHub', value: 'anshukw', href: links.github, icon: <GithubIcon size={17} />, external: true },
  { label: 'Instagram', value: '@anshhkw', href: links.instagram, icon: <InstagramIcon size={17} />, external: true },
];

const field =
  'w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 text-[15px] text-ink placeholder:text-quiet transition-[border-color,box-shadow,background-color] duration-150 hover:border-white/25 focus:border-ink focus:bg-white/[0.06] focus:outline-none focus:ring-4 focus:ring-white/10';

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[13px] font-medium text-ink">{label}</span>
      {children}
    </label>
  );
}

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    const answer = onTheWire('POST /contact'); // the backdrop draws this request while it runs
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: new FormData(form) });
      answer(res.ok ? `${res.status} OK` : res.status);
      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Submission failed');
      setStatus('success');
      form.reset();
    } catch (err) {
      answer(); // offline: nothing came back
      console.error('Contact form:', err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-[72px] md:py-24 lg:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div data-reveal className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h2 id="contact-title" className="font-display text-[34px] leading-[1.05] md:text-[44px] lg:text-[56px]">
                Let's build something reliable.
              </h2>
              <ScrubText className="text-[17px] font-medium leading-[1.4] text-muted md:text-xl">
                Hiring for a full-stack or backend role, or need an API built? Send a message and I'll get back to you.
              </ScrubText>
            </div>

            <ul className="m-0 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-2">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="btn group flex items-center gap-3 rounded-xl bg-surface px-4 py-3.5 no-underline shadow-lift hover:shadow-float"
                  >
                    <span className="grid size-9 place-items-center rounded-lg bg-chip text-ink">{c.icon}</span>
                    <span className="flex min-w-0 flex-col gap-1 leading-none">
                      <span className="text-[12px] text-muted">{c.label}</span>
                      <span className="truncate text-[14px] font-medium text-ink">{c.value}</span>
                    </span>
                    <span className="ml-auto text-quiet transition-colors group-hover:text-ink">
                      <ArrowUpRight size={14} />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal style={{ '--i': 1 }} className="rounded-3xl bg-plate p-2 shadow-well">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-[18px] bg-surface p-6 shadow-raised md:p-8">
              <input type="hidden" name="access_key" value={WEB3FORMS_KEY} />
              <input type="hidden" name="subject" value="New message from your portfolio" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Name">
                  <input id="contact-name" name="name" type="text" required autoComplete="name" placeholder="Your name" className={`${field} h-11`} />
                </Field>
                <Field label="Email">
                  <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={`${field} h-11`} />
                </Field>
              </div>
              <Field label="Message">
                <textarea id="contact-message" name="message" rows="6" required placeholder="Tell me about the role or project" className={`${field} min-h-[150px] resize-y py-3`} />
              </Field>
              <Button type="submit" size="lg" disabled={status === 'sending'} className="mt-1 w-full">
                {status === 'sending' ? 'Sending…' : 'Send message'}
                {status !== 'sending' && <ArrowRight />}
              </Button>
              <div aria-live="polite" className="empty:hidden">
                {status === 'success' && (
                  <p className="rounded-xl bg-ok-bg px-4 py-3 text-[14px] font-medium text-ok">Message sent. I'll get back to you soon.</p>
                )}
                {status === 'error' && (
                  <p className="rounded-xl bg-[#FF65681A] px-4 py-3 text-[14px] font-medium text-[#FF6568]">
                    Something went wrong. Please try again, or email me directly.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
