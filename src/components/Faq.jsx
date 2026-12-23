import { useId, useState } from 'react';
import { ArrowRight, Button, Container, MailIcon, ScrubText } from './ui';
import { faqs, links } from '../data';

// FAQPage structured data: the same questions and answers in a form search engines can parse.
const jsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}).replace(/</g, '\\u003c');

const Chevron = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

function FaqItem({ item, open, onToggle }) {
  const id = useId();
  return (
    <div className={`faq-item rounded-[20px] bg-field transition-colors duration-150 md:rounded-3xl ${open ? '' : 'hover:bg-[#2A2A2A]'}`} data-open={open || undefined}>
      <h3 className="m-0 flex">
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex flex-1 cursor-pointer items-center justify-between gap-3 rounded-[20px] border-0 bg-transparent p-4 text-left text-ink md:gap-5 md:rounded-3xl md:py-5 md:pl-6 md:pr-5"
        >
          <span className="flex-1 text-balance font-display text-[17px] leading-[1.3] md:text-[20px]">{item.q}</span>
          <span className="faq-toggle grid size-9 shrink-0 place-items-center rounded-full bg-raised text-ink">
            <Chevron />
          </span>
        </button>
      </h3>
      <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} className="faq-panel" inert={!open || undefined}>
        <div className="overflow-hidden">
          <p className="faq-answer px-4 pb-4 text-[15px] leading-[1.6] text-ink/80 md:pb-6 md:pl-6 md:pr-16 md:text-[16px]">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

/** "Ask anything else": carries the question into the contact form. */
function AskRow() {
  const [question, setQuestion] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    const text = question.trim();
    if (!text) return;
    const box = document.getElementById('contact-message');
    if (box) {
      box.value = text;
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => document.getElementById('contact-name')?.focus({ preventScroll: true }), 500);
    }
    setQuestion('');
  };

  return (
    <form onSubmit={onSubmit} className="flex items-center gap-3 rounded-[20px] bg-field py-2 pl-4 pr-2 md:rounded-3xl md:pl-6">
      <label htmlFor="faq-ask" className="sr-only">Ask anything else</label>
      <input
        id="faq-ask"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        maxLength={300}
        autoComplete="off"
        placeholder="Ask anything else"
        className="min-w-0 flex-1 border-0 bg-transparent py-3 font-display text-[17px] text-ink outline-none placeholder:text-muted md:text-[20px]"
      />
      <button
        type="submit"
        disabled={!question.trim()}
        aria-label="Send question"
        className="btn grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border-0 bg-ink text-on-ink disabled:bg-raised disabled:text-muted"
      >
        <ArrowRight size={15} />
      </button>
    </form>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(-1);

  return (
    <section id="faq" aria-labelledby="faq-title" className="py-[72px] md:py-24 lg:py-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <Container>
        <div className="grid grid-cols-1 items-start gap-8 md:gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div data-reveal className="flex flex-col items-start gap-6 lg:sticky lg:top-28">
            <h2 id="faq-title" className="font-display text-[34px] leading-[1.05] md:text-[44px] lg:text-[56px]">
              <span className="block">Frequently asked</span> <span className="block">questions.</span>
            </h2>
            <ScrubText className="geom-50 max-w-[640px] text-[19px] font-medium leading-[1.35] text-muted md:text-2xl">
              The short answers are here. For anything else, ask below.
            </ScrubText>
            <div className="flex flex-wrap gap-2">
              <Button href={links.email} variant="secondary" size="sm">
                <MailIcon size={16} />
                Email me
              </Button>
              <Button href="#contact" size="sm">
                Get in touch
                <ArrowRight size={15} />
              </Button>
            </div>
          </div>

          <div data-reveal style={{ '--i': 2 }} className="grid gap-3">
            {faqs.map((item, i) => (
              <FaqItem
                key={item.q}
                item={item}
                open={openIndex === i}
                onToggle={() => setOpenIndex((cur) => (cur === i ? -1 : i))}
              />
            ))}
            <AskRow />
          </div>
        </div>
      </Container>
    </section>
  );
}
