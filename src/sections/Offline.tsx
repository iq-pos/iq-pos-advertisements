import { AnimatePresence, m } from 'framer-motion';
import { Check, Clock, Cloud, CloudOff, Plus, ReceiptText } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Reveal } from '../components/Motion';

interface Bill {
  id: number;
  item: string;
  amount: number;
  synced: boolean;
}

const MENU = [
  { item: 'Orange Juice', amount: 20 },
  { item: 'Badam Milk', amount: 40 },
  { item: 'Rose Milk', amount: 50 },
  { item: 'Lemon Juice', amount: 30 },
];
const FIRST_BILLS: Bill[] = [
  { id: 103, item: 'Lemon Juice', amount: 30, synced: true },
  { id: 102, item: 'Rose Milk', amount: 50, synced: true },
  { id: 101, item: 'Badam Milk', amount: 40, synced: true },
];
const KEEPS_WORKING = ['Billing at the counter', 'Taking table orders', 'Your menu and prices'];
const WAITS = ['Kitchen display updates', 'Orders from customer phones', 'Server reports and analytics', 'Refunds and customer credit'];

export function Offline() {
  const [online, setOnline] = useState(true);
  const [bills, setBills] = useState(FIRST_BILLS);
  const waiting = bills.filter((bill) => !bill.synced).length;

  // Back online: send the saved bills one at a time, oldest first.
  useEffect(() => {
    if (!online || waiting === 0) return;
    const timer = setTimeout(() => {
      setBills((current) => {
        const next = current.findLast((bill) => !bill.synced);
        return current.map((bill) => (bill === next ? { ...bill, synced: true } : bill));
      });
    }, 450);
    return () => clearTimeout(timer);
  }, [online, waiting]);

  function addBill() {
    setBills((current) => {
      const id = (current[0]?.id ?? 100) + 1;
      return [{ id, ...MENU[id % MENU.length]!, synced: false }, ...current];
    });
  }

  const status = online
    ? waiting > 0
      ? `Back online. Sending ${waiting} saved ${waiting === 1 ? 'bill' : 'bills'}.`
      : 'Online. Every bill has synced.'
    : waiting > 0
      ? `Offline. ${waiting} ${waiting === 1 ? 'bill' : 'bills'} saved on this terminal.`
      : 'Offline. You can keep billing.';

  return (
    <section aria-labelledby="offline-title" className="section bg-navy text-slate-300">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h2 id="offline-title" className="h2 text-white">
            Internet down? Keep the queue moving
          </h2>
          <p className="lede">Turn the connection off and add a few bills. Then turn it back on.</p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold text-white">Works offline</h3>
              <ul className="mt-3 space-y-2.5">
                {KEEPS_WORKING.map((text) => (
                  <li key={text} className="flex gap-3">
                    <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand" strokeWidth={3} />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Waits for the internet</h3>
              <ul className="mt-3 space-y-2.5">
                {WAITS.map((text) => (
                  <li key={text} className="flex gap-3">
                    <Clock aria-hidden="true" className="mt-1 size-5 shrink-0 text-amber" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="card overflow-hidden border-0 text-slate">
            <div className={`flex items-center justify-between gap-4 px-5 py-4 transition-colors sm:px-7 ${online ? 'bg-emerald-100' : 'bg-amber-100'}`}>
              <span className="flex items-center gap-3 font-bold text-navy">
                <span className="relative flex items-center justify-center">
                  {online ? <Cloud aria-hidden="true" /> : <CloudOff aria-hidden="true" />}
                  {online && <span aria-hidden="true" className="status-pulse absolute -top-0.5 -right-0.5 size-2 rounded-full bg-emerald-1" />}
                </span>
                {online ? 'Online' : 'Offline'}
              </span>
            <button
              type="button"
              role="switch"
              aria-checked={online}
              aria-label="Internet connection"
              onClick={() => setOnline(!online)}
              className="flex h-11 w-20 items-center"
            >
              <span className={`flex h-9 w-full items-center rounded-full p-1 transition-colors ${online ? 'bg-emerald-1' : 'bg-slate-500'}`}>
                <span className={`size-7 rounded-full bg-white shadow transition-transform ${online ? 'translate-x-11' : ''}`} />
              </span>
            </button>
          </div>
          <div className="p-5 sm:p-7">
            <p role="status" className="min-h-12 font-semibold text-navy sm:min-h-0">
              {status}
            </p>
            {/* Fixed height, so the page does not jump as bills are added. */}
            <ul className="mt-4 h-64 overflow-hidden">
              <AnimatePresence initial={false}>
                {bills.slice(0, 4).map((bill) => (
                  <m.li
                    key={bill.id}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 64 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <span className="flex h-14 items-center gap-3 rounded-control border border-slate-200 px-3 text-navy sm:px-4">
                      <ReceiptText aria-hidden="true" className="hidden size-5 shrink-0 text-slate sm:block" />
                      <span className="min-w-0 flex-1 truncate font-semibold">
                        {bill.item} <span className="font-normal text-slate">₹{bill.amount}</span>
                      </span>
                      <span className={`shrink-0 rounded-full px-3 py-1 text-sm font-bold ${bill.synced ? 'bg-mint text-deep' : 'bg-amber-100 text-amber-900'}`}>
                        {bill.synced ? 'Synced' : 'Saved here'}
                      </span>
                    </span>
                  </m.li>
                ))}
              </AnimatePresence>
            </ul>
            <button type="button" onClick={addBill} className="btn mt-2 w-full bg-brand">
              <Plus aria-hidden="true" className="size-5" /> Add a bill
            </button>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
