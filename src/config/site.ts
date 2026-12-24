export const SITE_URL = 'https://iqpos.in';
export const COMPANY = 'IQvisionTech';

// TODO: fill in the missing contact details. While a value is null, the live
// site leaves it out and "npm run dev" shows a TODO in the footer.
export const CONTACT: { phone: string | null; email: string | null; address: string | null } = {
  phone: null, // TODO: for example '+91 98765 43210'
  email: null, // TODO
  address: null, // TODO
};

export const API_URL = String(import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '');

export const NAV_LINKS = [
  { label: 'Features', href: '/#features' },
  { label: 'Modules', href: '/#modules' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'FAQ', href: '/#faq' },
];
