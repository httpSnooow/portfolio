import type { EmblemKey } from '@/data/resume';
import { cn } from '@/lib/utils';

interface BrandEmblemProps {
  emblem: EmblemKey;
  className?: string;
}

export function BrandEmblem({ emblem, className }: BrandEmblemProps) {
  const baseClass = cn('size-7 shrink-0', className);

  switch (emblem) {
    case 'visagio':
      return (
        <svg viewBox="-36 -34.5 396 396" className={baseClass} aria-hidden="true" fill="none">
          <path
            d="M44.1579 1.48615H37.1521C16.5592 1.48615 0 18.0454 0 38.426V288.3C0 308.893 16.5592 325.453 36.9398 325.453H43.9456C91.5003 301.463 115.49 232.466 115.702 163.469C115.702 94.4726 91.5003 25.4758 43.9456 1.48615H44.1579Z"
            fill="var(--brand-visagio)"
          />
          <path
            d="M107.635 1.48615C168.352 35.6661 229.282 88.1036 289.999 163.469C229.282 238.835 168.352 291.273 107.635 325.453H287.027C307.407 325.453 323.966 308.893 323.966 288.513V38.426C323.966 18.0454 307.407 1.48615 287.027 1.48615H107.635Z"
            fill="var(--brand-visagio)"
          />
        </svg>
      );

    case 'ueg':
      return (
        <svg viewBox="0 0 32 32" className={baseClass} aria-hidden="true" fill="none">
          <path
            d="M4.5 13L16 7.5L27.5 13L16 18.5L4.5 13Z"
            stroke="var(--accent-foam)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 15.8V21.5C9.5 23.2 12.4 24.5 16 24.5C19.6 24.5 22.5 23.2 22.5 21.5V15.8"
            stroke="var(--foreground)"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M25.5 14.2V20.5"
            stroke="var(--accent-iris)"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'google':
      return (
        <svg viewBox="0 0 32 32" className={baseClass} aria-hidden="true" fill="none">
          <path
            d="M16 4.5L25 8.2V15.4C25 21.1 21.1 25.9 16 27.5C10.9 25.9 7 21.1 7 15.4V8.2L16 4.5Z"
            stroke="var(--accent-iris)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M12.2 16.2L14.8 18.8L20.2 13.4"
            stroke="var(--accent-foam)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'neo4j':
      return (
        <svg viewBox="0 0 32 32" className={baseClass} aria-hidden="true" fill="none">
          <line
            x1="10.5"
            y1="11.5"
            x2="21.5"
            y2="10"
            stroke="var(--border)"
            strokeWidth="1.8"
          />
          <line
            x1="10.5"
            y1="11.5"
            x2="16.5"
            y2="22.5"
            stroke="var(--border)"
            strokeWidth="1.8"
          />
          <line
            x1="21.5"
            y1="10"
            x2="16.5"
            y2="22.5"
            stroke="var(--border)"
            strokeWidth="1.8"
          />
          <circle cx="10.5" cy="11.5" r="4" fill="var(--accent-foam)" />
          <circle cx="21.5" cy="10" r="3.2" fill="var(--accent-iris)" />
          <circle cx="16.5" cy="22.5" r="3.5" fill="var(--accent-gold)" />
        </svg>
      );

    case 'efset':
      return (
        <svg viewBox="0 0 32 32" className={baseClass} aria-hidden="true" fill="none">
          <rect
            x="4.5"
            y="6.5"
            width="23"
            height="19"
            rx="4.5"
            stroke="var(--accent-iris)"
            strokeWidth="1.9"
          />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="var(--foreground)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
            fontWeight="700"
          >
            C1
          </text>
        </svg>
      );
  }
}
