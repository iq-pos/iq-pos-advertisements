import { PLANS, PRICE_NOTES, YEARLY_PER_LOCATION, formatRupees } from './pricing';

const setupPrices = PLANS.filter((plan) => plan.setup !== null)
  .map((plan) => `${formatRupees(plan.setup ?? 0)} for ${plan.name}`)
  .join(' or ');

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Can I keep billing when the internet goes down?',
    a: 'Yes. Billing and order taking continue on the terminal, and the sales sync when you are back online. Some things wait for the connection: kitchen display updates, customers ordering from their phones, server reports, refunds and customer credit.',
  },
  {
    q: 'What do I pay in the first year, and after that?',
    a: `You pay once for installation and setup: ${setupPrices}. From the second year there is a yearly charge of ${formatRupees(YEARLY_PER_LOCATION)} per location. Larger operations get a custom quote.`,
  },
  {
    q: 'Is hardware included in the price?',
    a: PRICE_NOTES.includes('Hardware not included')
      ? 'No. Terminals, printers and scanners are separate. Tell us what you already have in the enquiry form and we will talk it through.'
      : 'Ask us in the enquiry form and we will confirm what is included for your business.',
  },
  {
    q: 'Which devices does it run on?',
    a: 'The POS app runs on Windows and Android. It prints to USB and network receipt printers in 58 mm and 80 mm widths, and to label printers.',
  },
  {
    q: 'Do my customers need to install an app to order?',
    a: 'No. They scan a QR code, and the menu opens in their phone browser. They can order as a guest.',
  },
  {
    q: 'I have more than one location. Will it work for me?',
    a: 'Yes. Growth covers 2 locations and 4 terminals. For more than that, choose Business and we will prepare a quote.',
  },
  {
    q: 'What happens after I send an enquiry?',
    a: 'We contact you on the mobile number you give us, to arrange a demo or prepare your quote.',
  },
];
