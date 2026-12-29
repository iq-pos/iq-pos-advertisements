import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { FAQS } from './config/faq';
import { PLANS } from './config/pricing';
import { API_URL, COMPANY, CONTACT, SITE_URL } from './config/site';

const HOME_DESCRIPTION =
  'IQ POS is billing software for restaurants, cafes, juice shops and retail stores. Counter sales, tables, kitchen, delivery and phone ordering, online or offline.';

export const PAGES = [
  { path: '/', file: 'index.html', title: 'IQ POS: billing that runs online or offline', description: HOME_DESCRIPTION },
  { path: '/privacy', file: 'privacy.html', title: 'Privacy policy | IQ POS', description: 'What IQ POS does with the details you send through iqpos.in.' },
  { path: '/404', file: '404.html', title: 'Page not found | IQ POS', description: 'This page does not exist.', noindex: true },
];

function structuredData() {
  const { phones, email, instagram, address } = CONTACT;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'IQ POS',
        parentOrganization: { '@type': 'Organization', name: COMPANY },
        url: SITE_URL,
        logo: `${SITE_URL}/icon-512.png`,
        ...(phones.length > 0 && { telephone: phones[0] }),
        ...(email && { email }),
        ...(address && { address }),
        ...(instagram && { sameAs: [instagram] }),
      },
      {
        '@type': 'SoftwareApplication',
        name: 'IQ POS',
        description: HOME_DESCRIPTION,
        url: SITE_URL,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Windows, Android',
        publisher: { '@id': `${SITE_URL}/#organization` },
        offers: PLANS.filter((plan) => plan.setup !== null).map((plan) => ({
          '@type': 'Offer',
          name: plan.name,
          description: `${plan.size}. First-time installation and setup. From the second year: ${plan.yearly}.`,
          price: plan.setup,
          priceCurrency: 'INR',
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  };
}

const escapeHtml = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function render(page: (typeof PAGES)[number]) {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const url = SITE_URL + page.path;

  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    ...(page.noindex
      ? ['<meta name="robots" content="noindex">']
      : [
          `<link rel="canonical" href="${url}">`,
          '<meta property="og:type" content="website">',
          '<meta property="og:site_name" content="IQ POS">',
          '<meta property="og:locale" content="en_IN">',
          `<meta property="og:title" content="${title}">`,
          `<meta property="og:description" content="${description}">`,
          `<meta property="og:url" content="${url}">`,
          `<meta property="og:image" content="${SITE_URL}/og.png">`,
          '<meta property="og:image:width" content="1200">',
          '<meta property="og:image:height" content="630">',
          '<meta property="og:image:alt" content="IQ POS on a counter terminal and a phone">',
          '<meta name="twitter:card" content="summary_large_image">',
        ]),
    ...(page.path === '/'
      ? [
          `<link rel="preconnect" href="${API_URL}" crossorigin>`,
          `<script type="application/ld+json">${JSON.stringify(structuredData()).replace(/</g, '\\u003c')}</script>`,
        ]
      : []),
  ].join('\n    ');

  const html = renderToString(
    <StrictMode>
      <App path={page.path} />
    </StrictMode>
  );
  return { head, html };
}

export const missingContact = Object.entries(CONTACT)
  .filter(([, value]) => (Array.isArray(value) ? value.length === 0 : !value))
  .map(([name]) => name);
