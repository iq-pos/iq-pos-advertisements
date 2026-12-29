export const SITE_URL = 'https://iqpos.in';
export const COMPANY = 'IQvisionTech';

export const CONTACT: {
  phones: string[];
  email: string | null;
  instagram: string | null;
  instagramHandle: string | null;
  address: string | null;
} = {
  phones: ['+91 95976 79978', '+91 78100 88486'],
  email: 'iq.restaurent.pos@gmail.com',
  instagram: 'https://www.instagram.com/iq_billing_software?hvrq=MXdndWFoZmlwempoMQ%3D%3D&utm_source=qr',
  instagramHandle: '@iq_billing_software',
  address: null,
};

export const API_URL = String(import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '');

export const NAV_LINKS = [
  { label: 'Features', href: '/#features' },
  { label: 'Modules', href: '/#modules' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'FAQ', href: '/#faq' },
];
