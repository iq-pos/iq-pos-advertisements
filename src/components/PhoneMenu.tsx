import { ClipboardList, LayoutGrid, Plus, ShoppingBag, User } from 'lucide-react';
import { Juice } from './Juice';

const ITEMS = [
  { name: 'Orange Juice', price: 20, color: '#f59e0b' },
  { name: 'Lemon Juice', price: 30, color: '#facc15' },
  { name: 'Rose Milk', price: 50, color: '#f472b6' },
  { name: 'Mint Cooler', price: 40, color: '#34d399' },
];
const TABS = [
  { label: 'Menu', Icon: LayoutGrid },
  { label: 'Cart', Icon: ShoppingBag },
  { label: 'Orders', Icon: ClipboardList },
  { label: 'Account', Icon: User },
];

/**
 * Drawing of the smart ordering menu, in the style of the real app.
 * TODO: replace with a real screenshot of the menu screen when we have one.
 */
export function PhoneMenu() {
  return (
    <div
      role="img"
      aria-label="Illustration of the smart ordering menu on a customer's phone"
      className="flex flex-col bg-page pt-[10cqw] text-[4.2cqw] leading-tight text-navy"
    >
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-[5cqw] py-[3cqw]">
        <span className="grid size-[11cqw] place-items-center rounded-[3cqw] bg-linear-to-br from-emerald-2 to-emerald-1 text-[4.6cqw] font-extrabold text-white">
          IQ
        </span>
        <span className="flex items-center gap-[2cqw] rounded-full border border-mint-line bg-mint px-[4cqw] py-[1.8cqw] font-bold text-deep">
          <span className="size-[2.4cqw] rounded-full bg-emerald-2" />
          Table 7
        </span>
        <User className="size-[6cqw] text-slate" />
      </div>
      <div className="flex gap-[2cqw] px-[5cqw] py-[3.5cqw] font-semibold">
        <span className="rounded-full bg-deep px-[4cqw] py-[1.6cqw] text-white">All</span>
        <span className="rounded-full border border-slate-200 bg-white px-[4cqw] py-[1.6cqw]">Juice</span>
        <span className="rounded-full border border-slate-200 bg-white px-[4cqw] py-[1.6cqw]">Shakes</span>
      </div>
      <div className="grid grid-cols-2 gap-[3cqw] px-[5cqw]">
        {ITEMS.map((item) => (
          <div key={item.name} className="rounded-[4cqw] border border-slate-200 bg-white p-[2.6cqw]">
            <div className="grid place-items-center rounded-[3cqw] bg-mint py-[2.6cqw]">
              <Juice color={item.color} className="h-[19cqw]" />
            </div>
            <p className="mt-[2.4cqw] text-[3.9cqw] font-bold whitespace-nowrap">{item.name}</p>
            <div className="mt-[1cqw] flex items-center justify-between font-extrabold text-deep">
              ₹{item.price}
              <span className="grid size-[7cqw] place-items-center rounded-[2cqw] bg-emerald-1 text-white">
                <Plus className="size-[4.5cqw]" strokeWidth={3} />
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="mx-[5cqw] mt-[4cqw] flex items-center justify-between rounded-[4cqw] bg-linear-to-r from-emerald-2 to-emerald-1 px-[4cqw] py-[3.4cqw] font-bold text-white">
        <span>2 items, ₹50</span>
        <span>View cart</span>
      </div>
      <div className="mt-[4cqw] flex justify-around border-t border-slate-200 bg-white pt-[3cqw] pb-[5cqw] text-[3.4cqw] font-semibold text-slate">
        {TABS.map(({ label, Icon }, index) => (
          <span key={label} className={`flex flex-col items-center gap-[1cqw] ${index === 0 ? 'text-deep' : ''}`}>
            <Icon className="size-[6cqw]" />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
