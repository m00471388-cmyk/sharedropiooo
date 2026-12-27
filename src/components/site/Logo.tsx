export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="40" height="40" rx="12" fill="url(#logo-grad)" />
        {/* Device 1 */}
        <rect x="8" y="10" width="10" height="18" rx="2" fill="white" fillOpacity="0.9" />
        {/* Device 2 */}
        <rect x="22" y="14" width="10" height="14" rx="2" fill="white" fillOpacity="0.8" />
        {/* Stylized 'S' and Arrows */}
        <path
          d="M14 16L26 24M26 24L22 24M26 24L26 20"
          stroke="url(#logo-grad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M26 16L14 24M14 24L18 24M14 24L14 20"
          stroke="url(#logo-grad)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.6"
        />
        <defs>
          <linearGradient id="logo-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="oklch(0.58 0.19 254)" />
            <stop offset="1" stopColor="oklch(0.75 0.14 190)" />
          </linearGradient>
        </defs>
      </svg>
      <span className="font-display text-xl font-bold tracking-tight">
        ShareDrop <span className="text-gradient">IO</span>
      </span>
    </span>
  );
}
