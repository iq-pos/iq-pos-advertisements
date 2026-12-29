import { ArrowUpRight, Mail, MapPin, MessageSquare, Phone, ShieldCheck } from 'lucide-react';
import type { ReactNode } from 'react';
import { COMPANY, CONTACT, NAV_LINKS } from '../config/site';
import { Logo } from './Header';

function InstagramIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function IconHolder({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/10 text-brand transition-colors duration-200 group-hover:bg-brand group-hover:text-navy"
    >
      {children}
    </span>
  );
}

function ContactItem({ value, children }: { value: string | null; children: ReactNode }) {
  if (!value) return null;
  return <li>{children}</li>;
}

export function Footer() {
  const { phones, email, instagram, instagramHandle, address } = CONTACT;
  const link = 'inline-flex min-h-11 min-w-11 items-center text-slate-300 underline-offset-4 hover:text-white hover:underline';
  const contactLink = 'group inline-flex min-h-11 items-center gap-3 text-slate-300 transition-colors hover:text-white';

  return (
    <footer className="bg-navy text-slate-300">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Logo onDark />
          <p className="mt-4 max-w-sm">Billing and ordering for restaurants, cafes, juice shops and retail stores.</p>
          {instagram && (
            <div className="mt-5">
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-control border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/60 hover:bg-white/10"
              >
                <IconHolder>
                  <InstagramIcon className="size-4" />
                </IconHolder>
                <span>{instagramHandle ?? 'Instagram'}</span>
                <ArrowUpRight aria-hidden="true" className="size-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
              </a>
            </div>
          )}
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
          <ul className="mt-3 space-y-1.5">
            {phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone.replace(/\s/g, '')}`} className={contactLink}>
                  <IconHolder>
                    <Phone className="size-4" />
                  </IconHolder>
                  <span className="underline-offset-4 group-hover:underline">{phone}</span>
                </a>
              </li>
            ))}
            <ContactItem value={email}>
              <a href={`mailto:${email}`} className={contactLink}>
                <IconHolder>
                  <Mail className="size-4" />
                </IconHolder>
                <span className="break-all underline-offset-4 group-hover:underline">{email}</span>
              </a>
            </ContactItem>
            <ContactItem value={address}>
              <div className="flex items-start gap-3 py-1.5">
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/10 text-brand">
                  <MapPin className="size-4" />
                </span>
                <address className="whitespace-pre-line not-italic">{address}</address>
              </div>
            </ContactItem>
            <li>
              <a href="/#demo" className={contactLink}>
                <IconHolder>
                  <MessageSquare className="size-4" />
                </IconHolder>
                <span className="underline-offset-4 group-hover:underline">Send an enquiry</span>
              </a>
            </li>
            <li>
              <a href="/privacy" className={contactLink}>
                <IconHolder>
                  <ShieldCheck className="size-4" />
                </IconHolder>
                <span className="underline-offset-4 group-hover:underline">Privacy policy</span>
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
