export default function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="0.5" y="0.5" width="31" height="31" rx="7" fill="#09090B" stroke="#27272A" strokeWidth="1" />
      <circle cx="9" cy="9" r="2.4" fill="#3B82F6" />
      <circle cx="16" cy="9" r="2.4" fill="#3B82F6" />
      <circle cx="23" cy="9" r="4.4" fill="#DC2626" fillOpacity="0.35" />
      <circle cx="23" cy="9" r="2.6" fill="#EF4444" />
      <circle cx="9" cy="16" r="2.4" fill="#3B82F6" />
      <circle cx="16" cy="16" r="2.4" fill="#3B82F6" />
      <circle cx="23" cy="16" r="2.4" fill="#3B82F6" />
      <circle cx="9" cy="23" r="2.4" fill="#3B82F6" />
      <circle cx="16" cy="23" r="2.4" fill="#3B82F6" />
      <circle cx="23" cy="23" r="2.4" fill="#3B82F6" />
    </svg>
  );
}
