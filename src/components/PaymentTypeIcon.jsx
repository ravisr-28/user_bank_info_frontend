export function PaymentTypeIcon({ type, size = 22 }) {
  switch (type) {
    case 'Bank':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          style={{ flexShrink: 0 }}
        >
          <path d="M12 3L2.5 8.2V10H21.5V8.2L12 3Z" fill="#e59b23" />
          <rect x="4.5" y="11" width="2.4" height="7" rx="0.5" fill="#d97706" />
          <rect x="8.8" y="11" width="2.4" height="7" rx="0.5" fill="#e59b23" />
          <rect x="12.8" y="11" width="2.4" height="7" rx="0.5" fill="#d97706" />
          <rect x="17.1" y="11" width="2.4" height="7" rx="0.5" fill="#e59b23" />
          <rect x="2.5" y="18.8" width="19" height="2.4" rx="0.8" fill="#b45309" />
        </svg>
      );

    case 'USDT':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          style={{ flexShrink: 0 }}
        >
          <circle cx="12" cy="12" r="10.5" fill="#1ba27a" />
          <path
            d="M7.2 7.2H16.8V9.4H13.2V11.1C15.5 11.25 17.2 11.78 17.2 12.42C17.2 13.06 15.5 13.59 13.2 13.74V17.6H10.8V13.74C8.5 13.59 6.8 13.06 6.8 12.42C6.8 11.78 8.5 11.25 10.8 11.1V9.4H7.2V7.2ZM12 13.22C14.3 13.22 15.9 12.85 15.9 12.42C15.9 11.99 14.3 11.62 12 11.62C9.7 11.62 8.1 11.99 8.1 12.42C8.1 12.85 9.7 13.22 12 13.22Z"
            fill="#ffffff"
          />
        </svg>
      );

    case 'UPI':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          style={{ flexShrink: 0 }}
        >
          <path d="M9.5 3.5L16.5 12L6.5 20.5L9.5 3.5Z" fill="#098e44" />
          <path d="M6 3.5L13 12L3 20.5L6 3.5Z" fill="#f37e20" />
        </svg>
      );

    case 'Paytm':
      return (
        <span
          aria-hidden="true"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            fontWeight: 900,
            fontSize: Math.max(10, Math.round(size * 0.46)),
            letterSpacing: '-0.04em',
            lineHeight: 1,
            flexShrink: 0,
            userSelect: 'none',
          }}
        >
          <span style={{ color: 'var(--paytm-pay, #002970)' }}>pay</span>
          <span style={{ color: '#00baf2' }}>tm</span>
        </span>
      );

    case 'PayPal':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          style={{ flexShrink: 0 }}
        >
          <path
            d="M7.2 4.2H13.4C16.2 4.2 17.8 5.6 17.3 8.2C16.8 11 14.7 12.5 11.9 12.5H9.9L8.9 18.2H5.6L7.2 4.2Z"
            fill="#003087"
          />
          <path
            d="M9.6 7.5H15C17.4 7.5 18.8 8.8 18.3 11.1C17.9 13.6 16 14.9 13.5 14.9H11.6L10.7 19.8H7.8L9.6 7.5Z"
            fill="#0079c1"
          />
        </svg>
      );

    case 'confirm':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          style={{ flexShrink: 0 }}
        >
          <path
            d="M12 2L14.6 3.7L17.6 3.5L19.1 6.2L21.7 7.8L21.3 10.8L22.6 13.5L20.6 15.8L20.4 18.8L17.5 19.9L15.6 22.2L12.7 21.4L9.8 22.5L7.8 20.3L4.8 19.6L4.3 16.6L2.1 14.6L3.2 11.8L2.5 8.8L4.9 7L6.1 4.2L9.1 4.1L12 2Z"
            fill="#84cc16"
          />
          <path
            d="M8.5 12.2L10.9 14.6L15.8 9.6"
            stroke="#ffffff"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'holder':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          style={{ flexShrink: 0 }}
        >
          <circle cx="12" cy="8" r="4.2" fill="#fed7aa" />
          <path
            d="M9 6.5C9.5 4.8 11 4.2 12.6 4.2C14.3 4.2 15.6 5.2 15.8 7C14.5 6.4 13.4 6.2 12 6.2C10.8 6.2 9.8 6.4 9 6.5Z"
            fill="#475569"
          />
          <path
            d="M5 20.2C5.4 16.2 8.3 13.8 12 13.8C15.7 13.8 18.6 16.2 19 20.2H5Z"
            fill="#0284c7"
          />
        </svg>
      );

    case 'account':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          style={{ flexShrink: 0 }}
        >
          <rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="#3b82f6" />
          <rect x="2.5" y="8" width="19" height="3" fill="#1e3a8a" />
          <rect x="5" y="13.5" width="4.5" height="2.4" rx="0.6" fill="#bfdbfe" />
        </svg>
      );

    case 'ifsc':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          style={{ flexShrink: 0 }}
        >
          <rect x="3" y="4.5" width="2" height="15" fill="#475569" />
          <rect x="6.2" y="4.5" width="1.2" height="15" fill="#64748b" />
          <rect x="8.6" y="4.5" width="2.4" height="15" fill="#334155" />
          <rect x="12.2" y="4.5" width="1.3" height="15" fill="#64748b" />
          <rect x="14.7" y="4.5" width="2.3" height="15" fill="#475569" />
          <rect x="18.2" y="4.5" width="1.2" height="15" fill="#64748b" />
          <rect x="20.4" y="4.5" width="1.6" height="15" fill="#334155" />
        </svg>
      );

    case 'branch':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          style={{ flexShrink: 0 }}
        >
          <path
            d="M12 2.5C8.1 2.5 5 5.6 5 9.5C5 14.7 12 21.5 12 21.5C12 21.5 19 14.7 19 9.5C19 5.6 15.9 2.5 12 2.5Z"
            fill="#7c3aed"
          />
          <circle cx="12" cy="9.5" r="2.8" fill="#ffffff" />
        </svg>
      );

    default:
      return null;
  }
}
