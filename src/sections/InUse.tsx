import type { ReactNode } from 'react';
import { CounterScene, RetailScene, TableScene } from '../components/Scenes';
import { PHOTOS } from '../config/photos';
import type { PhotoSlot } from '../config/photos';

interface Props {
  photo: PhotoSlot;
  drawing: ReactNode;
  title: string;
  text: string;
  className?: string;
  shape: string;
}

function Scene({ photo, drawing, title, text, className = '', shape }: Props) {
  return (
    <figure className={`flex flex-col ${className}`}>
      <div className={`overflow-hidden rounded-card ${shape}`}>
        {photo.src ? <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" className="size-full object-cover" /> : drawing}
      </div>
      <figcaption className="mt-4">
        <span className="block font-heading text-xl font-semibold text-navy">{title}</span>
        {text}
      </figcaption>
    </figure>
  );
}

export function InUse() {
  return (
    <section aria-labelledby="in-use-title" className="section bg-white">
      <div className="wrap">
        <h2 id="in-use-title" className="h2">
          Made for the way you serve
        </h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2 lg:mt-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-8">
          <Scene
            photo={PHOTOS.counter}
            drawing={<CounterScene title={PHOTOS.counter.alt} />}
            title="At the juice counter"
            text="Tap the drinks, take the payment and print the bill."
            shape="aspect-12/11 md:max-lg:aspect-4/3 lg:aspect-auto lg:min-h-0 lg:flex-1"
            className="md:col-span-2 lg:col-span-1 lg:row-span-2"
          />
          <Scene
            photo={PHOTOS.table}
            drawing={<TableScene title={PHOTOS.table.alt} />}
            title="At the table"
            text="Guests scan the QR code and order when they are ready."
            shape="aspect-8/5"
          />
          <Scene
            photo={PHOTOS.retail}
            drawing={<RetailScene title={PHOTOS.retail.alt} />}
            title="At the shop checkout"
            text="Scan products, and print labels for new stock."
            shape="aspect-8/5"
          />
        </div>
      </div>
    </section>
  );
}
