/** Знак «Акбота К»: планета с кольцом и звёздочкой */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <circle cx="24" cy="24" r="15" fill="#8EBBFF" />
      <path d="M24 9a15 15 0 0 1 0 30 12 15 0 0 0 0-30Z" fill="#5B8FE8" opacity=".4" />
      <circle cx="19" cy="19" r="3" fill="#CFE1FF" />
      <circle cx="28" cy="29" r="3.5" fill="#5B8FE8" opacity=".4" />
      <path d="M3 30c-2-5 18-14 32-16 9-1 12 1 10 4" fill="none" stroke="#FF997D" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M45 18c1 5-15 13-28 15S1 34 3 30" fill="none" stroke="#FF997D" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M39 2.5c.5 3 2.5 5 5.5 5.5-3 .5-5 2.5-5.5 5.5-.5-3-2.5-5-5.5-5.5 3-.5 5-2.5 5.5-5.5Z" fill="#FFDB65" />
    </svg>
  );
}
