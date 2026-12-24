interface Props {
  color: string;
  className?: string;
}

/** A glass of juice, used in place of product photos in our drawings. */
export function Juice({ color, className }: Props) {
  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden="true">
      <path d="M31 3 26 18" stroke="#8b5cf6" strokeWidth="3" strokeLinecap="round" />
      <path d="M10 14h28l-3.4 35a4 4 0 0 1-4 3.6H17.4a4 4 0 0 1-4-3.6Z" fill="#fff" stroke="#cbd5e1" strokeWidth="1.5" />
      <path d="M12 21h24l-2.7 27a3 3 0 0 1-3 2.7H17.7a3 3 0 0 1-3-2.7Z" fill={color} />
      <path d="M12 21h24l-.4 4H12.4Z" fill="#fff" opacity=".35" />
      <path d="m16 27 1.6 18" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".5" />
      <circle cx="37" cy="15" r="7" fill={color} stroke="#fff" strokeWidth="1.5" />
      <path d="M37 9.5v11M31.5 15h11" stroke="#fff" strokeWidth="1" opacity=".7" />
    </svg>
  );
}
