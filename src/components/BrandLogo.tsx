interface BrandLogoProps {
  inverted?: boolean;
  onClick?: () => void;
}

export function BrandLogo({ inverted = false, onClick }: BrandLogoProps) {
  const content = (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="8"
          stroke={inverted ? '#FFFFFF' : '#14243A'}
          strokeWidth="1.5"
          fill={inverted ? 'rgba(255,255,255,0.06)' : '#F4F6F9'}
        />
        <path
          d="M9.5 24V12L14 18.5L18.5 12V24"
          stroke={inverted ? '#FFFFFF' : '#14243A'}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 12V24M22 18L27.5 12M23.8 16L28 24"
          stroke="#E83E83"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 26.5C13.5 28.5 22.5 28.5 28 24.8"
          stroke="#C9A66B"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-lg font-extrabold tracking-tight ${
          inverted ? 'text-white' : 'text-[#14243A]'
        }`}
      >
        MK <span className="text-[#E83E83]">IMPORT</span>
      </span>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769AA] rounded-lg"
      >
        {content}
      </button>
    );
  }

  return (
    <a
      href="#inicio"
      className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769AA] rounded-lg"
    >
      {content}
    </a>
  );
}
