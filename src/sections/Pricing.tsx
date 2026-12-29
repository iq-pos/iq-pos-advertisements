import { Reveal, StaggerItem } from '../components/Motion';
import { PLANS, PRICE_NOTES, formatRupees } from '../config/pricing';
import type { PlanId } from '../config/pricing';

export function Pricing({ onChoose }: { onChoose: (plan: PlanId) => void }) {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section">
      <div className="wrap">
        <Reveal>
          <h2 id="pricing-title" className="h2">
            Pay once to set up, then a small yearly charge
          </h2>
          <p className="lede">The yearly charge starts from the second year.</p>
        </Reveal>
        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-3">
          {PLANS.map((plan, index) => (
            <StaggerItem key={plan.id} index={index} step={0.1}>
              <article
                aria-labelledby={`plan-${plan.id}`}
                className={`card card-lift strip flex h-full flex-col p-6 pt-9 sm:p-8 sm:pt-11 ${
                  plan.id === 'growth' ? 'border-emerald-2/70 ring-1 ring-emerald-2/25' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 id={`plan-${plan.id}`} className="text-2xl font-semibold">
                    {plan.name}
                  </h3>
                  {plan.id === 'growth' && (
                    <span className="rounded-full bg-mint px-3 py-1 text-xs font-bold text-deep">
                      Popular
                    </span>
                  )}
                </div>
                <p className="mt-1">{plan.size}</p>
                <p className="mt-7 font-heading text-[2.75rem] leading-none font-bold tracking-tight text-navy">
                  {plan.setup === null ? 'Custom quote' : formatRupees(plan.setup)}
                </p>
                <p className="mt-2">First-time installation and setup</p>
                <div className="mt-6 mb-8 border-t border-mint-line pt-5">
                  <p>From the second year</p>
                  <p className="mt-1 text-lg font-bold text-navy">{plan.yearly}</p>
                  {plan.yearlyNote && <p>{plan.yearlyNote}</p>}
                </div>
                <a href="#demo" onClick={() => onChoose(plan.id)} className="btn btn-main mt-auto w-full">
                  {plan.button}
                </a>
              </article>
            </StaggerItem>
          ))}
        </div>
        {PRICE_NOTES.length > 0 && (
          <Reveal delay={0.18}>
            <p className="mt-6 font-semibold text-navy">{PRICE_NOTES.join('. ')}.</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
