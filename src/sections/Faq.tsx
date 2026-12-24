import { ChevronDown } from 'lucide-react';
import { FAQS } from '../config/faq';

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section bg-white">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-16">
        <div>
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
        </div>
        <div className="border-t border-mint-line">
          {FAQS.map(({ q, a }) => (
            <details key={q} className="group border-b border-mint-line">
              <summary className="flex min-h-16 list-none items-center justify-between gap-4 py-4 font-heading text-lg font-semibold text-navy hover:text-deep [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown aria-hidden="true" className="size-5 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="max-w-[65ch] pb-6">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
