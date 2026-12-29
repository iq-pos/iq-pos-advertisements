import { AnimatePresence, m } from 'framer-motion';
import { Check } from 'lucide-react';
import { useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { Phone, Terminal } from '../components/Devices';
import { EASE_OUT, Reveal } from '../components/Motion';
import { PhoneMenu } from '../components/PhoneMenu';
import { Screenshot } from '../components/Screenshot';

interface Module {
  id: string;
  name: string;
  title: string;
  points: string[];
  visual: ReactNode;
  /** True while the visual is our drawing and not a real screenshot. */
  drawn?: boolean;
}

const SIZES = '(min-width: 1024px) 640px, 92vw';

const MODULES: Module[] = [
  {
    id: 'quick-sale',
    name: 'Quick Sale',
    title: 'Tap, total, done',
    points: ['Pick items by photo, category or search', 'Change quantities and prices in the cart', 'Add a discount, coupon or customer before you bill'],
    visual: (
      <Terminal>
        <Screenshot name="quick-sale" sizes={SIZES} alt="Quick Sale screen with product photos on the left and the cart on the right" />
      </Terminal>
    ),
  },
  {
    id: 'dine-in',
    name: 'Dine In',
    title: 'See every table at a glance',
    points: ['Lay out your floors and tables', 'Keep an order open while guests are seated', 'Send items to the kitchen from the table'],
    visual: (
      <Terminal>
        <Screenshot name="dine-in" sizes={SIZES} alt="Dine In screen showing floors and table availability status" />
      </Terminal>
    ),
  },
  {
    id: 'delivery',
    name: 'Delivery',
    title: 'Track orders after they leave',
    points: ['Take delivery orders in the same system', 'Assign a delivery partner', 'Follow each order until it is delivered'],
    visual: (
      <Terminal>
        <Screenshot name="delivery" sizes={SIZES} alt="Food Delivery Orders screen listing pending orders, customer addresses and partner assignment" />
      </Terminal>
    ),
  },
  {
    id: 'retail',
    name: 'Retail',
    title: 'Scan and bill at the counter',
    points: ['Add items with a barcode scanner', 'Print barcode and price labels', 'Track stock as you sell'],
    visual: (
      <Terminal>
        <Screenshot name="retail" sizes={SIZES} alt="Retail product variation screen showing sizes, colours, SKU, barcode and stock count" />
      </Terminal>
    ),
  },
  {
    id: 'kitchen',
    name: 'Kitchen display',
    title: 'Orders reach the kitchen on screen',
    points: ['See the table, order number and waiting time', 'Mark orders complete from the kitchen', 'Show customers what is preparing and what is ready'],
    visual: (
      <Terminal>
        <Screenshot name="kitchen" sizes={SIZES} alt="Kitchen screen listing active orders by table, with waiting times" />
      </Terminal>
    ),
  },
  {
    id: 'smart-ordering',
    name: 'Smart Ordering',
    title: 'Customers order from their own phone',
    points: ['Print a QR code for each table', 'The menu opens in the browser, with no app to install', 'Orders arrive on your POS'],
    visual: (
      <div className="mx-auto w-[min(260px,70%)]">
        <Phone>
          <PhoneMenu />
        </Phone>
      </div>
    ),
    drawn: true,
  },
];

export function Modules() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function select(index: number) {
    setSelected(index);
    const tab = tabs.current[index];
    const strip = tab?.parentElement;
    // On phones the tabs scroll sideways. Move the strip only, not the page.
    if (tab && strip) strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.clientWidth) / 2, behavior: 'smooth' });
  }

  function onKeyDown(event: KeyboardEvent) {
    const last = MODULES.length - 1;
    const next = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowDown: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      ArrowUp: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus({ preventScroll: true });
  }

  return (
    <section id="modules" aria-labelledby="modules-title" className="section bg-white">
      <div className="wrap">
        <Reveal>
          <h2 id="modules-title" className="h2">
            Use the parts your business needs
          </h2>
          <p className="lede">Start with the counter. Add tables, kitchen, delivery or phone ordering when you want them.</p>
        </Reveal>

        <Reveal delay={0.08} className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
          <div
            role="tablist"
            aria-label="Modules"
            onKeyDown={onKeyDown}
            className="no-bar relative -mx-5 flex snap-x gap-2 overflow-x-auto px-5 py-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
          >
            {MODULES.map((module, index) => (
              <button
                key={module.id}
                ref={(node) => {
                  tabs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`tab-${module.id}`}
                aria-controls={`panel-${module.id}`}
                aria-selected={index === selected}
                tabIndex={index === selected ? 0 : -1}
                onClick={() => select(index)}
                className={`min-h-12 shrink-0 snap-center rounded-control border-2 px-5 text-left font-bold whitespace-nowrap text-navy transition-all duration-200 ${
                  index === selected
                    ? 'border-brand bg-mint shadow-sm lg:translate-x-1'
                    : 'border-slate-200 bg-white hover:border-mint-line hover:bg-mint'
                }`}
              >
                {module.name}
              </button>
            ))}
          </div>

          <div className="min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              {MODULES.map(
                (module, index) =>
                  index === selected && (
                    <m.div
                      key={module.id}
                      role="tabpanel"
                      id={`panel-${module.id}`}
                      aria-labelledby={`tab-${module.id}`}
                      tabIndex={0}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: EASE_OUT }}
                      className="min-w-0"
                    >
                      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:gap-10">
                        <div className="rounded-card bg-mint p-4 transition-transform duration-300 hover:scale-[1.01] sm:p-8">
                          {module.visual}
                          {module.drawn && <p className="mt-4 text-center text-sm">Illustration</p>}
                        </div>
                        <div>
                          <h3 className="text-2xl leading-tight font-semibold">{module.title}</h3>
                          <ul className="mt-5 space-y-3">
                            {module.points.map((point, pointIndex) => (
                              <m.li
                                key={point}
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.28, delay: 0.05 + pointIndex * 0.06, ease: EASE_OUT }}
                                className="flex gap-3"
                              >
                                <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-emerald-1" strokeWidth={3} />
                                {point}
                              </m.li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </m.div>
                  )
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
