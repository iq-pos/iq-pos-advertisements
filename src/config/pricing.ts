// Everything about pricing lives here. Change it and rebuild.

export type PlanId = 'starter' | 'growth' | 'business';

export interface Plan {
  id: PlanId;
  name: string;
  size: string;
  /** First-time installation and setup, in rupees. null means a custom quote. */
  setup: number | null;
  /** From the second year. */
  yearly: string;
  yearlyNote?: string;
  button: string;
}

export const SHOW_HARDWARE_NOTE = true; // "Hardware not included"
export const SHOW_TAX_NOTE = true; // "Taxes extra"

export const formatRupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

/** Charged for each location, every year from the second year. */
export const YEARLY_PER_LOCATION = 4000;

export const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    size: '1 location, 2 terminals',
    setup: 10000,
    yearly: `AMS ${formatRupees(YEARLY_PER_LOCATION)} per year`,
    button: 'Choose Starter',
  },
  {
    id: 'growth',
    name: 'Growth',
    size: '2 locations, 4 terminals',
    setup: 16000,
    yearly: `AMC ${formatRupees(YEARLY_PER_LOCATION)} per location per year`,
    yearlyNote: `${formatRupees(YEARLY_PER_LOCATION * 2)} for 2 locations`,
    button: 'Choose Growth',
  },
  {
    id: 'business',
    name: 'Business',
    size: 'Larger operations',
    setup: null,
    yearly: 'Custom',
    button: 'Ask for a quote',
  },
];

export const PRICE_NOTES = [
  SHOW_HARDWARE_NOTE && 'Hardware not included',
  SHOW_TAX_NOTE && 'Taxes extra',
].filter((note): note is string => Boolean(note));
