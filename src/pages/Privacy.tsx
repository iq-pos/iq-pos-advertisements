import { COMPANY, CONTACT } from '../config/site';

// TODO: have this page checked by whoever handles legal matters, and fill in
// how long enquiries are kept.
export function Privacy() {
  return (
    <article className="bg-white">
      <div className="wrap max-w-3xl! py-14 lg:py-20 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6">
        <h1 className="h2">Privacy policy</h1>
        <p>This policy covers iqpos.in, the website of IQ POS by {COMPANY}. It explains what happens to the details you send us here. It does not cover the IQ POS app.</p>

        <h2>What we collect</h2>
        <p>When you send an enquiry, we store what you enter in the form:</p>
        <ul>
          <li>your name, mobile number and email address</li>
          <li>your business name, business type and city</li>
          <li>the number of locations and terminals, the plan you chose and your message</li>
          <li>your agreement to be contacted, and the date and time</li>
        </ul>

        <h2>Why we use it</h2>
        <p>We use these details to contact you about your enquiry, arrange a demo and prepare a quote.</p>

        <h2>Who can see it</h2>
        <p>Only IQ POS administrators can open enquiries. The companies that host this website and our servers process the data for us.</p>

        <h2>Cookies and technical data</h2>
        <p>This website sets no cookies and uses no advertising or visitor tracking. Our servers use your IP address to deliver pages and to limit repeated form submissions.</p>

        <h2>Your choices</h2>
        <p>
          You can ask us to show, correct or delete the details you sent.{' '}
          {CONTACT.email ? (
            <>
              Write to <a href={`mailto:${CONTACT.email}`} className="font-semibold text-deep underline">{CONTACT.email}</a>.
            </>
          ) : (
            <>
              Send your request through the <a href="/#demo" className="font-semibold text-deep underline">enquiry form</a>, using the same mobile number.
            </>
          )}
        </p>
        {CONTACT.address && <p className="whitespace-pre-line">{CONTACT.address}</p>}
      </div>
    </article>
  );
}
