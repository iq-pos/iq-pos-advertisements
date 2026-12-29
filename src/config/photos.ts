// Photo slots for the "In use" section. While src is null the page shows our
// own drawing. To use a photo: put it in public/photos and set src, for
// example '/photos/counter.webp'. Prompts are in IMAGE_PROMPTS.md.

export interface PhotoSlot {
  src: string | null;
  alt: string;
}

export const PHOTOS: Record<'counter' | 'table' | 'retail', PhotoSlot> = {
  counter: { src: '/photos/counter.webp', alt: 'A juice shop cashier billing on an IQ POS terminal' },
  table: { src: '/photos/table.webp', alt: 'A customer ordering from a phone at a restaurant table' },
  retail: { src: '/photos/retail.webp', alt: 'A shop cashier scanning a product barcode beside a label printer' },
};
