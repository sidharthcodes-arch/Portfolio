import type { TechStackIconItem } from '../../data/portfolio';

interface TechIconProps {
  id: TechStackIconItem['id'];
  className?: string;
}

export function TechIcon({ id, className = 'h-8 w-8' }: TechIconProps) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" strokeWidth="1.5" />
          <ellipse
            cx="16"
            cy="16"
            rx="13"
            ry="5"
            stroke="#61DAFB"
            strokeWidth="1.5"
            transform="rotate(60 16 16)"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="13"
            ry="5"
            stroke="#61DAFB"
            strokeWidth="1.5"
            transform="rotate(120 16 16)"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 3L27.25 9.5V22.5L16 29L4.75 22.5V9.5L16 3Z"
            fill="#539E43"
          />
          <path
            d="M16 3L27.25 9.5V22.5L16 29V3Z"
            fill="#68B756"
            fillOpacity="0.45"
          />
          <text
            x="16"
            y="18.6"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.4"
            fontWeight="800"
            fontFamily="Inter, system-ui, sans-serif"
            letterSpacing="-0.3"
          >
            JS
          </text>
        </svg>
      );

    case 'laravel':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.5 9.2L9.8 6.1L15.1 9.2V19.6L21.4 16V10.8L26.7 7.7V18.2L15.1 24.9V27.4L4.5 21.3V9.2Z"
            stroke="#FF2D20"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M4.5 9.2L9.8 12.3L15.1 9.2M9.8 12.3V22.7M21.4 10.8L26.7 13.9M15.1 19.6L20.4 22.7"
            stroke="#FF2D20"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'mongodb':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 3.5C16 3.5 22.6 9.9 22.6 17.2C22.6 22.3 19.4 25.5 16.4 27L16 29.4L15.6 27C12.6 25.5 9.4 22.3 9.4 17.2C9.4 9.9 16 3.5 16 3.5Z"
            fill="#47A248"
          />
          <path
            d="M16 3.5C16 3.5 22.6 9.9 22.6 17.2C22.6 22.3 19.4 25.5 16.4 27L16 29.4V3.5Z"
            fill="#59B449"
          />
          <path d="M16 7.5V29.2" stroke="#C7D3D4" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      );

    case 'tailwind':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M9.5 13.5C10.6 9.9 13 8.2 16.5 8.2C21.2 8.2 22.2 11.6 24.5 12.2C26.1 12.6 27.4 12 28.5 10.6C27.4 14.2 25 15.9 21.5 15.9C16.8 15.9 15.8 12.5 13.5 11.9C11.9 11.5 10.6 12.1 9.5 13.5ZM3.5 20.5C4.6 16.9 7 15.2 10.5 15.2C15.2 15.2 16.2 18.6 18.5 19.2C20.1 19.6 21.4 19 22.5 17.6C21.4 21.2 19 22.9 15.5 22.9C10.8 22.9 9.8 19.5 7.5 18.9C5.9 18.5 4.6 19.1 3.5 20.5Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case 'mysql':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M5.5 21.5C8.5 17.4 10.8 10.6 16.2 8.6C20 7.2 23.4 8.7 25 11.9C22.8 11.1 20.8 11.4 19.4 12.8C21.8 14.9 24.1 18.1 26.2 21.5C23.1 20.2 20.4 18.1 18.3 16C15.6 16.3 13.5 18.1 12.4 21.8"
            stroke="#00758F"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="19.8" cy="10.4" r="1.1" fill="#F29111" />
          <path
            d="M7 25.2H25"
            stroke="#F29111"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'php':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <ellipse cx="16" cy="16" rx="13.5" ry="8.2" fill="#777BB4" stroke="#B0B3D6" strokeWidth="1.1" />
          <text
            x="16"
            y="18.9"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="8.8"
            fontWeight="800"
            fontStyle="italic"
            fontFamily="Inter, system-ui, sans-serif"
            letterSpacing="-0.4"
          >
            php
          </text>
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect
            x="16"
            y="3.8"
            width="17.2"
            height="17.2"
            rx="2.8"
            transform="rotate(45 16 3.8)"
            fill="#F05032"
          />
          <circle cx="16" cy="11.4" r="1.8" fill="#FFFFFF" />
          <circle cx="16" cy="20.6" r="1.8" fill="#FFFFFF" />
          <circle cx="20.7" cy="16" r="1.8" fill="#FFFFFF" />
          <path
            d="M12.4 7.8L16 11.4V20.6M16 11.4L20.7 16"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
