import { m } from 'framer-motion';
import { Check, ChefHat, ChartColumn, Monitor, Printer, RotateCcw, Smartphone } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ComponentType, ReactNode } from 'react';
import { Juice } from '../components/Juice';
import { Reveal } from '../components/Motion';
import { useReducedMotionSafe } from '../lib/useReducedMotionSafe';

const STEP_MS = 1500;

interface SceneProps {
  /** True once the order has reached this station. */
  on: boolean;
}

const pop = (on: boolean, delay = 0) => ({
  initial: false as const,
  animate: on ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 10, scale: 0.96 },
  transition: { duration: on ? 0.35 : 0, delay: on ? delay : 0 },
});

function PhoneScene({ on }: SceneProps) {
  return (
    <div className="mx-auto flex h-full w-32 flex-col rounded-[20px] border-[5px] border-navy bg-white p-2.5">
      <div className="flex items-center gap-2 rounded-xl bg-mint p-2">
        <Juice color="#f59e0b" className="h-10" />
        <span className="text-xs leading-tight font-bold text-navy">
          Orange Juice
          <br />
          ₹20
        </span>
      </div>
      <div className="mt-2 flex items-center gap-2 rounded-xl bg-mint p-2">
        <Juice color="#facc15" className="h-10" />
        <span className="text-xs leading-tight font-bold text-navy">
          Lemon Juice
          <br />
          ₹30
        </span>
      </div>
      <m.div
        initial={false}
        animate={{ backgroundColor: on ? '#dcfce7' : '#10b981', scale: on ? [1, 0.93, 1] : 1 }}
        className="mt-auto flex h-8 items-center justify-center gap-1 rounded-lg text-xs font-bold text-navy"
      >
        {on ? (
          <>
            <Check className="size-3.5" strokeWidth={3} /> Order sent
          </>
        ) : (
          'Place order'
        )}
      </m.div>
    </div>
  );
}

function PosScene({ on }: SceneProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-1 flex-col gap-2 rounded-xl border-[5px] border-navy bg-page p-2">
        <m.div {...pop(on)} className="rounded-lg border-2 border-brand bg-white p-2 text-xs font-bold text-navy">
          <span className="flex items-center justify-between">
            Table 7 <span className="rounded bg-brand px-1.5">New</span>
          </span>
          <span className="mt-1 flex justify-between font-semibold text-slate">
            2 items <span>₹50</span>
          </span>
        </m.div>
        {['Table 2', 'Table 4'].map((name) => (
          <div key={name} className="flex justify-between rounded-lg bg-white p-2 text-xs font-semibold text-slate">
            {name} <span>Open</span>
          </div>
        ))}
      </div>
      <div className="mx-auto h-3 w-10 bg-slate-600" />
      <div className="mx-auto h-1.5 w-20 rounded-t bg-slate-700" />
    </div>
  );
}

function KitchenScene({ on }: SceneProps) {
  return (
    <div className="flex h-full flex-col gap-2 rounded-xl bg-navy p-2.5 pt-4">
      <div className="h-1.5 rounded-full bg-slate-500" />
      <m.div {...pop(on)} className="flex-1 rounded-b-lg bg-amber-50 p-2.5 text-xs font-semibold text-navy">
        <span className="flex justify-between font-extrabold">
          Table 7 <ChefHat className="size-4 text-amber-700" />
        </span>
        <span className="mt-2 block">1 x Orange Juice</span>
        <span className="block">1 x Lemon Juice</span>
        <m.span {...pop(on, 0.7)} className="mt-3 flex w-fit items-center gap-1 rounded bg-emerald-200 px-1.5 py-0.5 font-bold">
          <Check className="size-3" strokeWidth={3} /> Ready
        </m.span>
      </m.div>
    </div>
  );
}

function PrinterScene({ on }: SceneProps) {
  return (
    <div className="flex h-full flex-col justify-end">
      <div className="relative mx-auto h-28 w-28 overflow-hidden">
        <m.div
          initial={false}
          animate={{ y: on ? '0%' : '100%' }}
          transition={{ duration: on ? 0.9 : 0, ease: 'linear' }}
          className="absolute inset-x-0 bottom-0 border border-b-0 border-slate-200 bg-white p-2 text-[11px] leading-snug font-semibold text-navy"
        >
          <span className="block text-center font-extrabold">Your shop</span>
          <span className="mt-1 flex justify-between">
            Orange <span>20</span>
          </span>
          <span className="flex justify-between">
            Lemon <span>30</span>
          </span>
          <span className="mt-1 flex justify-between border-t border-dashed border-slate-300 pt-1 font-extrabold">
            Total <span>₹50</span>
          </span>
        </m.div>
      </div>
      <div className="relative z-10 mx-auto h-16 w-40 max-w-full rounded-xl bg-linear-to-b from-slate-600 to-navy">
        <div className="mx-auto h-1.5 w-32 rounded-b bg-black/60" />
        <span className={`absolute right-4 bottom-4 size-2 rounded-full ${on ? 'bg-brand' : 'bg-slate-500'}`} />
      </div>
    </div>
  );
}

const BARS = [42, 58, 50, 70];

function ReportScene({ on }: SceneProps) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-mint-line bg-white p-3">
      <span className="text-xs font-semibold">Today's sales</span>
      <span className="relative h-7 text-lg font-extrabold text-navy">
        <m.span initial={false} animate={{ opacity: on ? 0 : 1 }} className="absolute">
          ₹1,200
        </m.span>
        <m.span initial={false} animate={{ opacity: on ? 1 : 0 }} className="absolute text-deep">
          ₹1,250
        </m.span>
      </span>
      <div className="mt-2 flex flex-1 items-end gap-2">
        {BARS.map((height) => (
          <span key={height} style={{ height: `${height}%` }} className="flex-1 rounded-t bg-emerald-200" />
        ))}
        <m.span
          initial={false}
          animate={{ scaleY: on ? 1 : 0.6 }}
          transition={{ duration: on ? 0.6 : 0 }}
          className="h-[92%] flex-1 origin-bottom rounded-t bg-emerald-1"
        />
      </div>
    </div>
  );
}

const STATIONS: { title: string; text: string; Icon: ComponentType<{ className?: string }>; Scene: (props: SceneProps) => ReactNode }[] = [
  { title: 'Customer orders', text: 'They scan the table QR code and order from their phone.', Icon: Smartphone, Scene: PhoneScene },
  { title: 'It appears on the POS', text: 'Your counter sees the table, the items and the amount.', Icon: Monitor, Scene: PosScene },
  { title: 'The kitchen gets it', text: 'Staff prepare the order and mark it ready.', Icon: ChefHat, Scene: KitchenScene },
  { title: 'The receipt prints', text: 'Take the payment and hand over the bill.', Icon: Printer, Scene: PrinterScene },
  { title: 'Reports update', text: 'The sale is added to your sales reports.', Icon: ChartColumn, Scene: ReportScene },
];
const DONE = STATIONS.length - 1;

export function Journey() {
  const reduced = useReducedMotionSafe();
  // The prerendered page shows the finished journey, so it makes sense without
  // JavaScript. After loading, it rewinds and waits to be scrolled into view.
  const [active, setActive] = useState(DONE);
  const [reached, setReached] = useState(-1);
  const list = useRef<HTMLOListElement>(null);
  const observer = useRef<IntersectionObserver | null>(null);

  // "reached" is the furthest station scrolled into view. On a phone the
  // stations are stacked, so the order waits for the reader to get there.
  const play = useCallback(() => {
    observer.current?.disconnect();
    setActive(-1);
    setReached(-1);
    observer.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          setReached((current) => Math.max(current, index));
        }
      },
      { threshold: 0.55 }
    );
    list.current?.querySelectorAll('[data-index]').forEach((node) => observer.current?.observe(node));
  }, []);

  useEffect(() => {
    if (reduced) {
      setActive(DONE);
      return;
    }
    play();
    return () => observer.current?.disconnect();
  }, [reduced, play]);

  useEffect(() => {
    if (reduced || active >= DONE || reached <= active) return;
    const timer = setTimeout(() => setActive(active + 1), active < 0 ? 400 : STEP_MS);
    return () => clearTimeout(timer);
  }, [active, reached, reduced]);

  return (
    <section aria-labelledby="journey-title" className="section">
      <div className="wrap">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 id="journey-title" className="h2">
              Follow one order, from phone to report
            </h2>
            <p className="lede">Nobody types the order twice. Each step passes it on to the next.</p>
          </div>
          {!reduced && (
            <button type="button" onClick={play} className="btn btn-plain shrink-0">
              <RotateCcw className="size-4" /> Replay
            </button>
          )}
        </Reveal>

        <ol ref={list} className="mt-12 grid gap-0 lg:grid-cols-5 lg:gap-5">
          {STATIONS.map(({ title, text, Icon, Scene }, index) => {
            const on = active >= index;
            const passed = active > index;
            return (
              <li
                key={title}
                data-index={index}
                className="relative grid grid-cols-[44px_minmax(0,1fr)] gap-x-4 pb-10 last:pb-0 sm:gap-x-6 lg:block lg:pb-0"
              >
                {/* Line to the next station: down on small screens, across on large ones. */}
                {index < DONE && (
                  <span
                    aria-hidden="true"
                    className="absolute top-11 bottom-0 left-5 w-1 bg-mint-line lg:top-5 lg:right-[-20px] lg:bottom-auto lg:left-11 lg:h-1 lg:w-auto"
                  >
                    <span
                      className={`absolute inset-0 origin-top bg-emerald-2 transition-transform duration-700 lg:origin-left ${
                        passed ? 'scale-100' : 'scale-y-0 lg:scale-x-0 lg:scale-y-100'
                      }`}
                    />
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className={`tile relative z-10 transition-colors duration-300 border ${on ? 'border-brand bg-brand text-navy' : 'border-mint-line bg-white text-slate'}`}
                >
                  <Icon className="size-5" />
                </span>
                <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_230px] sm:items-center lg:mt-6 lg:block">
                  <div className="lg:min-h-[10rem] xl:min-h-[7.5rem]">
                    <h3 className="text-xl leading-tight font-semibold">{title}</h3>
                    <p className="mt-2 text-base">{text}</p>
                  </div>
                  <div aria-hidden="true" className="h-60 max-w-[260px] rounded-card bg-mint p-4 lg:max-w-none">
                    <Scene on={on} />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
