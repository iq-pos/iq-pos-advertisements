import type { ReactNode } from 'react';

/** Countertop POS terminal drawn in CSS. */
export function Terminal({ children }: { children: ReactNode }) {
  return (
    <div>
      <div className="relative z-10 rounded-[clamp(12px,2vw,22px)] bg-navy p-[clamp(6px,1vw,12px)] shadow-[0_30px_60px_-24px_rgb(15_23_42/0.45)] ring-1 ring-white/10 ring-inset">
        <div className="overflow-hidden rounded-[clamp(7px,1.2vw,12px)] bg-white">{children}</div>
      </div>
      <div aria-hidden="true" className="flex flex-col items-center">
        <div className="-mt-1 h-[clamp(18px,3vw,36px)] w-[22%] bg-linear-to-b from-slate-800 to-slate-600" />
        <div className="h-[clamp(8px,1.2vw,14px)] w-[44%] rounded-t-lg rounded-b-[40%] bg-linear-to-b from-slate-500 to-slate-700" />
      </div>
    </div>
  );
}

/** Tablet frame, for screens that are not on the counter. */
export function Tablet({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-[clamp(14px,2.2vw,26px)] bg-navy p-[clamp(8px,1.3vw,16px)] shadow-[0_30px_60px_-24px_rgb(15_23_42/0.45)]">
      <div className="overflow-hidden rounded-[clamp(7px,1.2vw,12px)] bg-white">{children}</div>
    </div>
  );
}

/** Phone frame. Its content can size itself in cqw units. */
export function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="@container w-full">
      <div className="rounded-[14cqw] bg-navy p-[3.2cqw] shadow-[0_30px_50px_-20px_rgb(15_23_42/0.5)]">
        <div className="relative overflow-hidden rounded-[11cqw] bg-white">
          <span
            aria-hidden="true"
            className="absolute top-[2.4cqw] left-1/2 z-10 h-[5cqw] w-[24cqw] -translate-x-1/2 rounded-full bg-navy"
          />
          {children}
        </div>
      </div>
    </div>
  );
}
