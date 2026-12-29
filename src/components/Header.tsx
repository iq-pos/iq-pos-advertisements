import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { NAV_LINKS } from '../config/site';

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <img
        src="/images/logo.webp"
        width={160}
        height={101}
        alt=""
        className={`h-9 w-auto ${onDark ? 'rounded-lg bg-white p-1' : ''}`}
      />
      <span className={`font-heading text-xl font-bold ${onDark ? 'text-white' : 'text-navy'}`}>IQ POS</span>
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    // The menu exists only on narrow screens, so close it when the page widens.
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = () => setOpen(false);
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-mint-line/80 bg-white/90 shadow-[0_8px_24px_-16px_rgb(15_23_42/0.22)] backdrop-blur-md'
          : 'border-mint-line bg-white'
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded-control focus:bg-white focus:px-4 focus:py-3 focus:font-bold focus:text-navy">
        Skip to content
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-6 lg:h-[72px]">
        <a href="/" aria-label="IQ POS home" className="flex min-h-11 items-center transition-transform duration-200 hover:scale-[1.02]">
          <Logo />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="rounded-control px-4 py-2.5 font-semibold text-navy transition-colors hover:bg-mint hover:text-deep">
              {link.label}
            </a>
          ))}
          <a href="/#demo" className="btn btn-main ml-3">
            Book a demo
          </a>
        </nav>
        <button
          ref={button}
          type="button"
          className="tile border border-mint-line text-navy lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none h-[3px] w-full origin-left bg-linear-to-r from-emerald-2 via-amber to-violet transition-transform duration-150"
        style={{ transform: `scaleX(${progress})`, opacity: scrolled ? 1 : 0 }}
      />
      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="wrap absolute inset-x-0 top-full max-h-[calc(100dvh-64px)] overflow-y-auto border-b border-mint-line bg-white pb-5 shadow-soft lg:hidden"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="flex min-h-13 items-center border-b border-slate-100 text-lg font-semibold text-navy"
          >
            {link.label}
          </a>
        ))}
        <a href="/#demo" onClick={() => setOpen(false)} className="btn btn-main mt-5 w-full">
          Book a demo
        </a>
      </nav>
    </header>
  );
}
