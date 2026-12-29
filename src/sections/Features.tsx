import { m } from 'framer-motion';
import { Banknote, Barcode, HandCoins, Percent, Printer, ReceiptText, SlidersHorizontal, Tags, TicketPercent } from 'lucide-react';
import { useState } from 'react';
import { EASE_OUT, Reveal, StaggerItem } from '../components/Motion';
import { Screenshot } from '../components/Screenshot';

const REPORTS = {
  Monthly: { labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], values: [52, 68, 61, 88] },
  Yearly: { labels: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'], values: [38, 42, 50, 47, 58, 55, 63, 70, 66, 78, 84, 94] },
};
type Period = keyof typeof REPORTS;

const FEATURES = [
  { title: 'Receipt printing', text: 'Print bills on USB and network printers.', Icon: Printer, color: 'bg-mint text-deep' },
  { title: 'Label printing', text: 'Print barcode and price labels for products.', Icon: Tags, color: 'bg-violet-100 text-violet-700' },
  { title: 'Barcode scanner', text: 'Scan a product to add it to the bill.', Icon: Barcode, color: 'bg-amber-100 text-amber-800' },
  { title: 'Customer credit', text: "Keep a credit balance on a customer's account.", Icon: HandCoins, color: 'bg-mint text-deep' },
  { title: 'Offers', text: 'Set discounts and the dates they run.', Icon: Percent, color: 'bg-violet-100 text-violet-700' },
  { title: 'Vouchers and coupons', text: 'Create codes with limits on how often they can be used.', Icon: TicketPercent, color: 'bg-amber-100 text-amber-800' },
  { title: 'Cash drawer', text: 'Open and close shifts, and record cash in and out.', Icon: Banknote, color: 'bg-mint text-deep' },
  { title: 'Taxes', text: 'Apply tax to the whole bill or to single products.', Icon: ReceiptText, color: 'bg-violet-100 text-violet-700' },
  { title: 'Product modifiers', text: 'Offer choices such as size, extras or less sugar.', Icon: SlidersHorizontal, color: 'bg-amber-100 text-amber-800' },
];

function Reports() {
  const [period, setPeriod] = useState<Period>('Monthly');
  const { labels, values } = REPORTS[period];

  return (
    <div className="card strip flex flex-col p-6 pt-8 sm:p-8 sm:pt-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <h3 className="text-2xl font-semibold">Reports and analytics</h3>
        <div role="group" aria-label="Report period" className="flex rounded-control bg-slate-100 p-1">
          {(Object.keys(REPORTS) as Period[]).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={period === name}
              onClick={() => setPeriod(name)}
              className={`min-h-11 rounded-[9px] px-4 font-bold text-navy transition-colors ${period === name ? 'bg-white shadow-sm' : ''}`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-3 max-w-[48ch]">
        Monthly and yearly reports show the true picture of your sales. Large reports are generated in the background, so you can keep working.
      </p>
      <div role="img" aria-label={`Example ${period.toLowerCase()} sales chart`} className="mt-8 flex h-52 items-end gap-2 sm:gap-3">
        {values.map((value, index) => (
          <div key={`${period}-${index}`} className="flex h-full flex-1 flex-col justify-end gap-2 text-center text-sm">
            <m.div
              initial={{ scaleY: 0.2, opacity: 0.5 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ duration: 0.45, delay: index * 0.03, ease: EASE_OUT }}
              style={{ height: `${value}%` }}
              className={`origin-bottom rounded-t-lg transition-colors duration-200 hover:bg-emerald-1 ${
                index === values.length - 1 ? 'bg-emerald-1' : 'bg-emerald-200'
              }`}
            />
            {labels[index]}
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm">Example figures</p>
    </div>
  );
}

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="section">
      <div className="wrap">
        <Reveal>
          <h2 id="features-title" className="h2">
            Everything the counter needs, every day
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-2">
          <StaggerItem index={0} step={0.1}>
            <Reports />
          </StaggerItem>
          <StaggerItem index={1} step={0.1}>
            <div className="card card-lift flex h-full flex-col overflow-hidden">
              <div className="p-6 sm:p-8">
                <h3 className="text-2xl font-semibold">Sales history</h3>
                <p className="mt-3 max-w-[48ch]">Find any past order by date or status, open its receipt, and see what is still pending.</p>
              </div>
              <div className="relative mt-auto ml-6 min-h-56 flex-1 overflow-hidden rounded-tl-2xl border-t border-l border-slate-200 sm:ml-8">
                <Screenshot
                  name="sales-history"
                  sizes="(min-width: 1024px) 760px, 130vw"
                  alt="Sales history in the IQ POS admin panel, with order totals by status and a list of recent orders"
                  className="absolute top-0 left-0 h-full! w-auto! max-w-none min-w-full object-cover object-left-top transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </div>
          </StaggerItem>
        </div>
        <ul className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ title, text, Icon, color }, index) => (
            <StaggerItem key={title} index={index} step={0.04} y={16}>
              <li className="group flex gap-4 rounded-2xl p-2 -m-2 transition-colors duration-200 hover:bg-white/80">
                <span aria-hidden="true" className={`tile ${color} group-hover:scale-110 group-hover:-rotate-3`}>
                  <Icon className="size-5" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-1 text-base">{text}</p>
                </div>
              </li>
            </StaggerItem>
          ))}
        </ul>
      </div>
    </section>
  );
}
