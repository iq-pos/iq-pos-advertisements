import type { ReactNode } from 'react';
import { COMPANY, CONTACT, NAV_LINKS } from '../config/site';
import { Logo } from './Header';

function ContactItem({ label, value, children }: { label: string; value: string | null; children: ReactNode }) {
  if (value) return <li>{children}</li>;
  // Missing details show as a TODO while developing and stay off the live site.
  return import.meta.env.DEV ? (
    <li className="font-bold text-amber-300">TODO: add {label} in src/config/site.ts</li>
  ) : null;
}

export function Footer() {
  const { phone, email, address } = CONTACT;
  const link = 'inline-flex min-h-11 min-w-11 items-center text-slate-300 underline-offset-4 hover:text-white hover:underline';

  return (
    <footer className="bg-navy text-slate-300">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo onDark />
          <p className="mt-4 max-w-sm">Billing and ordering for restaurants, cafes, juice shops and retail stores.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-lg font-semibold text-white">Explore</h2>
          <ul className="mt-2">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className={link}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-lg font-semibold text-white">Contact</h2>
          <ul className="mt-2">
            <ContactItem label="phone" value={phone}>
              <a href={`tel:${phone?.replace(/\s/g, '')}`} className={link}>
                {phone}
              </a>
            </ContactItem>
            <ContactItem label="email" value={email}>
              <a href={`mailto:${email}`} className={link}>
                {email}
              </a>
            </ContactItem>
            <ContactItem label="address" value={address}>
              <address className="py-2 whitespace-pre-line not-italic">{address}</address>
            </ContactItem>
            <li>
              <a href="/#demo" className={link}>
                Send an enquiry
              </a>
            </li>
            <li>
              <a href="/privacy" className={link}>
                Privacy policy
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="wrap py-6 text-sm">IQ POS is a product of {COMPANY}.</p>
      </div>
    </footer>
  );
}
