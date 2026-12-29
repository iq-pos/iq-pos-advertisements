const FILES = {
  'quick-sale': { width: 1556, height: 968 },
  'dine-in': { width: 1577, height: 841 },
  delivery: { width: 1573, height: 852 },
  retail: { width: 1578, height: 850 },
  kitchen: { width: 1553, height: 967 },
  'sales-history': { width: 1530, height: 878 },
} as const;

interface Props {
  name: keyof typeof FILES;
  alt: string;
  sizes: string;
  /** Set for the image at the top of the page, so it loads first. */
  priority?: boolean;
  className?: string;
}

/** A real product screenshot. The files come from scripts/images.mjs. */
export function Screenshot({ name, alt, sizes, priority = false, className = '' }: Props) {
  const { width, height } = FILES[name];
  const srcSet = (type: string) =>
    [480, 800, 1200, width].map((w) => `/images/${name}-${w}.${type} ${w}w`).join(', ');

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <img
        src={`/images/${name}-800.webp`}
        srcSet={srcSet('webp')}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={`block h-auto w-full ${className}`}
      />
    </picture>
  );
}
