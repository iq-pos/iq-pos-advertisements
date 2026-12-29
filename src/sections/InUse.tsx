import type { ReactNode } from 'react';
import { Reveal, StaggerItem } from '../components/Motion';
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
  index: number;
}

function Scene({ photo, drawing, title, text, className = '', shape, index }: Props) {
  return (
    <StaggerItem index={index} step={0.1} className={`flex flex-col ${className}`}>
      <figure className="group flex h-full flex-col">
        <div className={`relative overflow-hidden rounded-card border border-mint-line/80 bg-mint shadow-soft transition-shadow duration-300 group-hover:shadow-[0_18px_40px_-16px_rgb(15_23_42/0.25)] ${shape}`}>
          {photo.src ? (
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              className="size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            drawing
          )}
        </div>
        <figcaption className="mt-4">
          <span className="block font-heading text-xl font-semibold text-navy transition-colors duration-200 group-hover:text-deep">
            {title}
          </span>
          {text}
        </figcaption>
      </figure>
    </StaggerItem>
  );
}

export function InUse() {
  return (
    <section aria-labelledby="in-use-title" className="section bg-white">
      <div className="wrap">
        <Reveal>
          <h2 id="in-use-title" className="h2">
            Made for the way you serve
          </h2>
          <p className="lede">Real counters, real tables, real checkouts — powered by IQ POS.</p>
        </Reveal>
        <div className="mt-10 grid gap-10 md:grid-cols-2 lg:mt-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-8">
          <Scene
            index={0}
            photo={PHOTOS.counter}
            drawing={<CounterScene title={PHOTOS.counter.alt} />}
            title="At the juice counter"
            text="Tap the drinks, take the payment and print the bill."
            shape="aspect-12/11 md:max-lg:aspect-4/3 lg:aspect-auto lg:min-h-0 lg:flex-1"
            className="md:col-span-2 lg:col-span-1 lg:row-span-2"
          />
          <Scene
            index={1}
            photo={PHOTOS.table}
            drawing={<TableScene title={PHOTOS.table.alt} />}
            title="At the table"
            text="Guests scan the QR code and order when they are ready."
            shape="aspect-8/5"
          />
          <Scene
            index={2}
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
