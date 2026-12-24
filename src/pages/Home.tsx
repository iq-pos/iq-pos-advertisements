import { Suspense, useState } from 'react';
import type { PlanId } from '../config/pricing';
import { EnquiryForm } from '../sections/EnquiryForm';
import { Faq } from '../sections/Faq';
import { Features } from '../sections/Features';
import { Hero } from '../sections/Hero';
import { InUse } from '../sections/InUse';
import { Journey } from '../sections/Journey';
import { Modules } from '../sections/Modules';
import { Offline } from '../sections/Offline';
import { Pricing } from '../sections/Pricing';

export function Home() {
  // An object, so that choosing the same plan twice still updates the form.
  const [plan, setPlan] = useState<{ id: PlanId } | null>(null);

  return (
    <>
      <Hero />
      {/* Nothing here loads late. Each boundary lets React start that section
          in its own short task, which keeps the page responsive on phones. */}
      <Suspense>
        <Journey />
      </Suspense>
      <Suspense>
        <Modules />
      </Suspense>
      <Suspense>
        <Offline />
      </Suspense>
      <Suspense>
        <Features />
      </Suspense>
      <Suspense>
        <InUse />
      </Suspense>
      <Suspense>
        <Pricing onChoose={(id) => setPlan({ id })} />
      </Suspense>
      <Suspense>
        <Faq />
      </Suspense>
      <Suspense>
        <EnquiryForm plan={plan} />
      </Suspense>
    </>
  );
}
