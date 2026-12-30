export const Logo = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-label="SECUVANTA logo">
    <defs>
      <linearGradient id="secuvantaGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
        <stop stopColor="#3B82F6" />
        <stop offset="1" stopColor="#8B5CF6" />
      </linearGradient>
    </defs>
    <rect width="40" height="40" rx="10" fill="url(#secuvantaGrad)" fillOpacity="0.16" />
    <path
      d="M27.5 13C27.5 10.7909 24.1421 9 20 9C15.8579 9 12.5 10.7909 12.5 13C12.5 16.5 27.5 17.5 27.5 24C27.5 27.3137 24.1421 30 20 30C15.8579 30 12.5 27.7614 12.5 25"
      stroke="url(#secuvantaGrad)"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
  </svg>
);
