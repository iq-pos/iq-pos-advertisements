import { Phone, Terminal } from '../components/Devices';
import { PhoneMenu } from '../components/PhoneMenu';
import { Screenshot } from '../components/Screenshot';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[44%] rounded-bl-[120px] bg-mint lg:block" />
      <div
        aria-hidden="true"
        className="orb-drift pointer-events-none absolute -top-24 right-[-6%] hidden size-96 rounded-full bg-emerald-2/15 blur-3xl lg:block"
      />
      <div
        aria-hidden="true"
        className="orb-drift pointer-events-none absolute bottom-0 right-[26%] hidden size-72 rounded-full bg-violet/10 blur-3xl lg:block"
        style={{ animationDelay: '-4s' }}
      />
      <div className="wrap relative grid items-center gap-12 pt-12 pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-14 lg:pt-20 lg:pb-24">
        <div>
          <h1 className="hero-fade text-[clamp(2.5rem,1.6rem+3.6vw,4.25rem)] leading-[1.04] font-bold tracking-[-0.03em] lg:max-xl:text-[3.25rem]">
            Billing that keeps running, online or offline
          </h1>
          <p className="lede hero-fade hero-delay-1">
            IQ POS handles counter sales, tables, kitchen, delivery and phone orders in one system. When the internet drops, you keep billing. When it returns, your sales sync.
          </p>
          <div className="hero-fade hero-delay-2 mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#demo" className="btn btn-main">
              Book a demo
            </a>
            <a href="#pricing" className="btn btn-plain">
              See pricing
            </a>
          </div>
        </div>
        <div className="hero-fade hero-delay-3 relative pr-[6%] pb-6 sm:pr-[14%] sm:pb-4">
          <div aria-hidden="true" className="absolute top-[30%] -right-[50vw] -bottom-14 -left-[50vw] bg-mint lg:hidden" />
          <div className="transition-transform duration-500 hover:-translate-y-1">
            <Terminal>
              <Screenshot
                name="quick-sale"
                priority
                sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 92vw"
                alt="IQ POS Quick Sale screen with a juice menu, a cart and the bill total"
              />
            </Terminal>
          </div>
          <div className="float-gentle absolute right-0 -bottom-2 z-20 w-[25%] max-w-[190px] min-w-[104px]">
            <Phone>
              <PhoneMenu />
            </Phone>
          </div>
        </div>
      </div>
    </section>
  );
}
