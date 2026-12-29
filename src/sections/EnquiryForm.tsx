import { CircleAlert, CircleCheck, LoaderCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent, InputHTMLAttributes, ReactNode } from 'react';
import { Reveal, StaggerItem } from '../components/Motion';
import { PLANS } from '../config/pricing';
import type { PlanId } from '../config/pricing';
import { API_URL } from '../config/site';
import { EMPTY_ENQUIRY, checkEnquiry, sendEnquiry } from '../lib/enquiry';
import type { EnquiryErrors, EnquiryValues } from '../lib/enquiry';

const BUSINESS_TYPES = [
  ['restaurant', 'Restaurant'],
  ['cafe', 'Cafe'],
  ['juice_shop', 'Juice shop'],
  ['retail', 'Retail'],
  ['other', 'Other'],
];
const INTERESTS = [
  ['demo', 'A demo'],
  ['quote', 'A quote'],
];
const NEXT_STEPS = ['You send this form.', 'We contact you on your mobile number.', 'We show you a demo or prepare your quote.'];

type TextField = Exclude<keyof EnquiryValues, 'consent'>;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-semibold text-red-700">
      {message}
    </p>
  );
}

export function EnquiryForm({ plan }: { plan: { id: PlanId } | null }) {
  const [values, setValues] = useState(EMPTY_ENQUIRY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [problem, setProblem] = useState('');
  // The form needs JavaScript, so the button stays off until the page is ready.
  const [ready, setReady] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (!plan) return;
    setValues((current) => ({
      ...current,
      plan: plan.id,
      interest: plan.id === 'business' ? 'quote' : current.interest,
    }));
    setStatus('idle');
  }, [plan]);
  useEffect(() => {
    if (status === 'sent') done.current?.focus();
  }, [status]);

  function set(field: keyof EnquiryValues, value: string | boolean) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function showErrors(next: EnquiryErrors) {
    setErrors(next);
    const first = [...(form.current?.elements ?? [])].find((node) => next[(node as HTMLInputElement).name as keyof EnquiryValues]);
    (first as HTMLElement | undefined)?.focus();
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (status === 'sending') return;
    setProblem('');

    const found = checkEnquiry(values);
    if (Object.keys(found).length > 0) {
      showErrors(found);
      return;
    }

    setStatus('sending');
    const result = await sendEnquiry(values);
    if (result.ok) {
      setValues(EMPTY_ENQUIRY);
      setErrors({});
      setStatus('sent');
      return;
    }
    setStatus('idle');
    setProblem(result.message);
    if (result.errors) showErrors(result.errors);
  }

  const describe = (field: keyof EnquiryValues) => ({
    id: `enquiry-${field}`,
    name: field,
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `enquiry-${field}-error` : undefined,
  });

  const wrap = (field: TextField, label: string, control: ReactNode, required = false, className = '') => (
    <div className={className}>
      <label htmlFor={`enquiry-${field}`} className="mb-1.5 block font-semibold text-navy">
        {label}
        {required && <span className="text-red-700"> *</span>}
      </label>
      {control}
      <FieldError id={`enquiry-${field}-error`} message={errors[field]} />
    </div>
  );

  const input = (field: TextField, label: string, props: InputHTMLAttributes<HTMLInputElement> = {}) =>
    wrap(
      field,
      label,
      <input {...describe(field)} type="text" className="field" value={values[field]} onChange={(event) => set(field, event.target.value)} {...props} />,
      props.required
    );

  const select = (field: TextField, label: string, options: string[][], blank?: string) =>
    wrap(
      field,
      label,
      <select {...describe(field)} className="field" value={values[field]} onChange={(event) => set(field, event.target.value)}>
        {blank && <option value="">{blank}</option>}
        {options.map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    );

  return (
    <section id="demo" aria-labelledby="demo-title" className="section bg-mint">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
        <Reveal>
          <h2 id="demo-title" className="h2">
            Book a demo or ask for a quote
          </h2>
          <p className="lede">Tell us a little about your business. Fields marked * are required.</p>
          <ol className="mt-8 space-y-4">
            {NEXT_STEPS.map((step, index) => (
              <StaggerItem key={step} index={index} step={0.09} y={14}>
                <li className="flex items-center gap-4 font-semibold text-navy">
                  <span aria-hidden="true" className="tile border border-mint-line bg-white font-heading text-lg text-deep shadow-sm">
                    {index + 1}
                  </span>
                  {step}
                </li>
              </StaggerItem>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card strip p-5 pt-9 sm:p-9 sm:pt-12">
          {status === 'sent' ? (
            <div ref={done} tabIndex={-1} className="flex min-h-96 flex-col items-center justify-center text-center outline-none">
              <CircleCheck aria-hidden="true" className="size-14 text-emerald-1" />
              <h3 className="mt-5 text-2xl font-semibold">We have your enquiry</h3>
              <p className="mt-2 max-w-[40ch]">Thank you. We will contact you on the mobile number you gave us.</p>
              <button type="button" onClick={() => setStatus('idle')} className="btn btn-plain mt-7">
                Send another enquiry
              </button>
            </div>
          ) : (
            // method="post" keeps typed details out of the address bar if the browser ever submits this itself.
            <form ref={form} onSubmit={onSubmit} noValidate method="post" action={`${API_URL}/api/public/enquiries`}>
              <div className="grid gap-5 sm:grid-cols-2">
                {input('name', 'Your name', { required: true, autoComplete: 'name', maxLength: 100 })}
                {input('mobile', 'Mobile number', { required: true, type: 'tel', inputMode: 'tel', autoComplete: 'tel', maxLength: 20, placeholder: '98765 43210' })}
                {input('business_name', 'Business name', { required: true, autoComplete: 'organization', maxLength: 150 })}
                {select('business_type', 'Business type', BUSINESS_TYPES, 'Choose one')}
                {input('email', 'Email', { type: 'email', inputMode: 'email', autoComplete: 'email', maxLength: 254 })}
                {input('city', 'City', { autoComplete: 'address-level2', maxLength: 100 })}
                {input('num_locations', 'Number of locations', { inputMode: 'numeric', maxLength: 4 })}
                {input('num_terminals', 'Number of terminals', { inputMode: 'numeric', maxLength: 4 })}
                {select('interest', 'I would like', INTERESTS)}
                {select('plan', 'Plan', PLANS.map(({ id, name, size }) => [id, `${name} (${size})`]), 'Not sure yet')}
                {wrap(
                  'message',
                  'Message',
                  <textarea {...describe('message')} rows={4} maxLength={2000} className="field resize-y" value={values.message} onChange={(event) => set('message', event.target.value)} />,
                  false,
                  'sm:col-span-2'
                )}
              </div>

              <div aria-hidden="true" className="absolute -left-[9999px]">
                <label htmlFor="enquiry-iq_ref_code">Leave this empty</label>
                <input id="enquiry-iq_ref_code" name="iq_ref_code" tabIndex={-1} autoComplete="off" value={values.iq_ref_code} onChange={(event) => set('iq_ref_code', event.target.value)} />
              </div>

              <label className="mt-6 flex min-h-11 cursor-pointer items-start gap-3 text-base">
                <input
                  {...describe('consent')}
                  type="checkbox"
                  required
                  checked={values.consent}
                  onChange={(event) => set('consent', event.target.checked)}
                  className="mt-0.5 size-6 shrink-0 accent-emerald-1"
                />
                <span>
                  IQ POS may contact me about this enquiry, as described in the{' '}
                  <a href="/privacy" className="font-semibold text-deep underline underline-offset-4">
                    privacy policy
                  </a>
                  .<span className="text-red-700"> *</span>
                </span>
              </label>
              <FieldError id="enquiry-consent-error" message={errors.consent} />

              <div role="alert">
                {problem && (
                  <p className="mt-5 flex gap-3 rounded-control bg-red-50 p-4 font-semibold text-red-800">
                    <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
                    {problem}
                  </p>
                )}
              </div>

              <button type="submit" disabled={!ready || status === 'sending'} className="btn btn-main mt-6 w-full disabled:cursor-wait sm:w-auto sm:min-w-52">
                {status === 'sending' ? (
                  <>
                    <LoaderCircle aria-hidden="true" className="size-5 animate-spin" /> Sending
                  </>
                ) : (
                  'Send enquiry'
                )}
              </button>
              <noscript>
                <p className="mt-4 font-semibold text-red-800">Please turn on JavaScript in your browser to send this form.</p>
              </noscript>
            </form>
          )}
        </div>
        </Reveal>
      </div>
    </section>
  );
}
