import { AnimatePresence, m } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { EASE_OUT, Reveal } from '../components/Motion';
import { FAQS } from '../config/faq';

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="section bg-white">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-16">
        <Reveal>
          <h2 id="faq-title" className="h2">
            Questions people ask first
          </h2>
          <p className="lede">
            Something else on your mind?{' '}
            <a href="#demo" className="font-bold text-deep underline underline-offset-4">
              Ask us in the form
            </a>
            .
          </p>
        </Reveal>
        <Reveal delay={0.08} className="border-t border-mint-line">
          {FAQS.map(({ q, a }, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;
            return (
              <div key={q} className="border-b border-mint-line">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left font-heading text-lg font-semibold text-navy transition-colors hover:text-deep"
                >
                  {q}
                  <ChevronDown
                    aria-hidden="true"
                    className={`size-5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-emerald-1' : ''}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[65ch] pb-6">{a}</p>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
