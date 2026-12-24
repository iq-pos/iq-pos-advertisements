import { API_URL } from '../config/site';

export interface EnquiryValues {
  name: string;
  mobile: string;
  email: string;
  business_name: string;
  business_type: string;
  city: string;
  num_locations: string;
  num_terminals: string;
  interest: string;
  plan: string;
  message: string;
  consent: boolean;
  /** Hidden from people. Bots that fill it are ignored by the server. */
  iq_ref_code: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

export const EMPTY_ENQUIRY: EnquiryValues = {
  name: '',
  mobile: '',
  email: '',
  business_name: '',
  business_type: '',
  city: '',
  num_locations: '',
  num_terminals: '',
  interest: 'demo',
  plan: '',
  message: '',
  consent: false,
  iq_ref_code: '',
};

/** Quick checks before sending. The server checks everything again. */
export function checkEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!values.name.trim()) errors.name = 'Enter your name.';
  if (!values.mobile.trim()) errors.mobile = 'Enter your mobile number.';
  else if (!/^(\+91|0091|91|0)?[6-9]\d{9}$/.test(values.mobile.replace(/[\s().-]/g, ''))) {
    errors.mobile = 'Enter a 10-digit Indian mobile number.';
  }
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Enter a full email address, like name@example.com.';
  }
  if (!values.business_name.trim()) errors.business_name = 'Enter your business name.';
  for (const field of ['num_locations', 'num_terminals'] as const) {
    const value = values[field].trim();
    if (value && !(/^\d{1,4}$/.test(value) && Number(value) >= 1 && Number(value) <= 1000)) {
      errors[field] = 'Enter a number from 1 to 1000.';
    }
  }
  if (!values.consent) errors.consent = 'Tick this box so we can contact you.';
  return errors;
}

export type EnquiryResult = { ok: true } | { ok: false; message: string; errors?: EnquiryErrors };

export async function sendEnquiry(values: EnquiryValues): Promise<EnquiryResult> {
  try {
    const response = await fetch(`${API_URL}/api/public/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
      signal: AbortSignal.timeout(20000),
    });
    if (response.ok) return { ok: true };
    if (response.status === 400) {
      const body = await response.json();
      return { ok: false, message: 'Please check the fields marked below.', errors: body.errors };
    }
    if (response.status === 429) {
      return { ok: false, message: 'Too many enquiries were sent from this connection. Please try again in 15 minutes.' };
    }
  } catch {
    return { ok: false, message: 'We could not reach our server. Check your internet connection and send it again. Your details are still here.' };
  }
  return { ok: false, message: 'Something went wrong on our side, and your enquiry was not sent. Please try again. Your details are still here.' };
}
