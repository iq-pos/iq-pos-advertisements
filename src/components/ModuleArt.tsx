import { Bike, Check, MapPin, Phone as PhoneIcon, ScanBarcode } from 'lucide-react';

// Drawings for modules that have no screenshot yet.
// TODO: swap these for real screenshots in src/sections/Modules.tsx.

function Barcode({ className }: { className?: string }) {
  const bars = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 1, 2, 4, 1, 2, 1, 3, 1, 1, 2];
  let x = 0;
  return (
    <svg viewBox="0 0 72 28" preserveAspectRatio="none" className={className} aria-hidden="true">
      {bars.map((width, index) => {
        const bar = <rect key={index} x={x} width={width} height="28" fill="#0f172a" />;
        x += width + 1.8;
        return bar;
      })}
    </svg>
  );
}

const TABLES = [
  { n: 1, x: 40, y: 40, seats: 4, state: 'free' },
  { n: 2, x: 170, y: 40, seats: 4, state: 'busy' },
  { n: 3, x: 300, y: 40, seats: 2, state: 'free' },
  { n: 4, x: 430, y: 40, seats: 4, state: 'kitchen' },
  { n: 5, x: 40, y: 190, seats: 2, state: 'busy' },
  { n: 6, x: 170, y: 190, seats: 6, state: 'kitchen' },
  { n: 7, x: 360, y: 190, seats: 6, state: 'free' },
] as const;
const TABLE_COLORS = {
  free: { fill: '#ffffff', line: '#c9f2dc', text: '#15803d', label: 'Free' },
  busy: { fill: '#dcfce7', line: '#10b981', text: '#15803d', label: 'Seated' },
  kitchen: { fill: '#fef3c7', line: '#f59e0b', text: '#92400e', label: 'In kitchen' },
};

export function DineInArt() {
  return (
    <svg viewBox="0 0 580 360" role="img" aria-label="Illustration of a floor plan with free, seated and in-kitchen tables" className="block h-auto w-full bg-page">
      {TABLES.map(({ n, x, y, seats, state }) => {
        const color = TABLE_COLORS[state];
        const width = seats === 6 ? 160 : 100;
        const chairs = seats / 2;
        return (
          <g key={n}>
            {Array.from({ length: chairs }, (_, i) => {
              const cx = x + (width / (chairs + 1)) * (i + 1) - 13;
              return (
                <g key={i} fill="#cbd5e1">
                  <rect x={cx} y={y - 13} width="26" height="18" rx="7" />
                  <rect x={cx} y={y + 85} width="26" height="18" rx="7" />
                </g>
              );
            })}
            <rect x={x} y={y} width={width} height="90" rx="18" fill={color.fill} stroke={color.line} strokeWidth="3" />
            <text x={x + width / 2} y={y + 42} textAnchor="middle" fontWeight="800" fontSize="20" fill="#0f172a">
              T{n}
            </text>
            <text x={x + width / 2} y={y + 65} textAnchor="middle" fontWeight="600" fontSize="14" fill={color.text}>
              {color.label}
            </text>
          </g>
        );
      })}
      <text x="40" y="340" fontWeight="700" fontSize="16" fill="#0f172a">Ground floor</text>
    </svg>
  );
}

const DELIVERY_STEPS = ['Order placed', 'Packed', 'Out for delivery'];

export function DeliveryArt() {
  return (
    <div role="img" aria-label="Illustration of a delivery order that is out for delivery" className="grid gap-4 bg-page p-4 text-sm sm:grid-cols-[1.1fr_1fr] sm:p-6">
      <div className="rounded-2xl border border-mint-line bg-white p-4">
        <div className="flex items-center justify-between gap-2 font-bold text-navy">
          Delivery order
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs text-amber-900">On the way</span>
        </div>
        <ul className="mt-4 space-y-3">
          {DELIVERY_STEPS.map((step) => (
            <li key={step} className="flex items-center gap-3 font-semibold text-navy">
              <span className="grid size-6 place-items-center rounded-full bg-emerald-1 text-white">
                <Check className="size-3.5" strokeWidth={3} />
              </span>
              {step}
            </li>
          ))}
          <li className="flex items-center gap-3">
            <span className="size-6 rounded-full border-2 border-dashed border-slate-300" />
            Delivered
          </li>
        </ul>
      </div>
      <div className="flex flex-col gap-4">
        <div className="relative min-h-28 flex-1 overflow-hidden rounded-2xl bg-mint">
          <svg viewBox="0 0 240 130" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path d="M-10 40h260M-10 95h260M60-10v150M165-10v150" stroke="#fff" strokeWidth="12" />
            <path d="M22 95h143V40h45" fill="none" stroke="#059669" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 10" />
          </svg>
          <span className="absolute top-[52%] left-[52%] grid size-10 place-items-center rounded-full bg-navy text-white">
            <Bike className="size-5" />
          </span>
          <MapPin className="absolute top-[8%] right-[8%] size-8 fill-violet text-white" />
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-mint-line bg-white p-3 font-bold text-navy">
          <span className="tile bg-violet-100 text-violet-700">
            <PhoneIcon className="size-5" />
          </span>
          Delivery partner assigned
        </div>
      </div>
    </div>
  );
}

const RETAIL_LINES = [
  { name: 'Badam Milk 200 ml', qty: 2, total: 80 },
  { name: 'Rose Syrup', qty: 1, total: 120 },
  { name: 'Mixed Nuts 250 g', qty: 1, total: 240 },
];

export function RetailArt() {
  return (
    <div role="img" aria-label="Illustration of a scanned product, a printed price label and a bill" className="grid gap-4 bg-page p-4 text-sm sm:grid-cols-[1fr_1.1fr] sm:p-6">
      <div className="flex flex-col gap-4">
        <div className="relative overflow-hidden rounded-2xl bg-navy p-5">
          <Barcode className="h-20 w-full rounded bg-white p-2" />
          <span className="absolute inset-x-3 top-1/2 h-0.5 bg-red-500 shadow-[0_0_10px_2px_rgb(239_68_68/0.7)]" />
        </div>
        <div className="rounded-lg border border-slate-300 border-dashed bg-white p-4 text-navy">
          <div className="flex items-baseline justify-between gap-2 font-bold">
            Rose Syrup <span className="text-lg font-extrabold">₹120</span>
          </div>
          <Barcode className="mt-2 h-8 w-full" />
        </div>
      </div>
      <div className="rounded-2xl border border-mint-line bg-white p-4 text-navy">
        <p className="flex items-center gap-2 font-bold">
          <ScanBarcode className="size-5 text-emerald-1" /> Scanned items
        </p>
        <ul className="mt-3 divide-y divide-slate-100">
          {RETAIL_LINES.map((line) => (
            <li key={line.name} className="flex justify-between gap-3 py-2.5">
              <span>
                {line.name} <span className="text-slate">x{line.qty}</span>
              </span>
              <span className="font-bold">₹{line.total}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between rounded-xl bg-brand px-4 py-3 font-extrabold">
          Total <span>₹440</span>
        </div>
      </div>
    </div>
  );
}
