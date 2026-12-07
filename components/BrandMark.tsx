export default function BrandMark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="1.5" y="1.5" width="29" height="29" stroke="currentColor" strokeWidth="2.2" />
      <rect x="6.5" y="9.5" width="8.5" height="13" stroke="var(--text)" strokeWidth="2.2" />
      <path d="M7.5 21L14 11" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M18.5 13.5L25 22.5M25 13.5L18.5 22.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="square"
      />
    </svg>
  );
}
