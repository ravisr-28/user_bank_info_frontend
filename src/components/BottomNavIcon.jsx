export function BottomNavIcon({ tab, size = 18 }) {
  switch (tab) {
    case 'Home':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M3 10.5L12 3L21 10.5V20C21 20.55 20.55 21 20 21H14.5V14.5H9.5V21H4C3.45 21 3 20.55 3 20V10.5Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'Tasks':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="5"
            y="4"
            width="14"
            height="17"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M9 2.5H15V5.5H9V2.5Z" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M8.5 10.5L10.2 12.2L13.5 9M8.5 15.5L10.2 17.2L13.5 14"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'Social':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <ellipse cx="12" cy="12" rx="4" ry="9" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3.5 9.5H20.5M3.5 14.5H20.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'LeaderBoard':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2L13.2 4.4L15.8 4.8L13.9 6.6L14.4 9.2L12 8L9.6 9.2L10.1 6.6L8.2 4.8L10.8 4.4L12 2Z"
            fill="#facc15"
          />
          <rect x="3" y="13" width="5.5" height="8" rx="1" fill="#22c55e" />
          <rect x="9.25" y="10" width="5.5" height="11" rx="1" fill="#f97316" />
          <rect x="15.5" y="14.5" width="5.5" height="6.5" rx="1" fill="#16a34a" />
          <text x="5.75" y="19" textAnchor="middle" fill="#fff" fontSize="5.5" fontWeight="800">
            2
          </text>
          <text x="12" y="17.5" textAnchor="middle" fill="#fff" fontSize="6" fontWeight="800">
            1
          </text>
          <text x="18.25" y="19.5" textAnchor="middle" fill="#fff" fontSize="5.5" fontWeight="800">
            3
          </text>
        </svg>
      );
    case 'Chat':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3.5C6.9 3.5 3 7 3 11.4C3 13.7 4.1 15.8 5.9 17.2L4.8 20.8L8.8 19C9.8 19.3 10.9 19.4 12 19.4C17.1 19.4 21 15.8 21 11.4C21 7 17.1 3.5 12 3.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="8.5" cy="11.5" r="1.2" fill="currentColor" />
          <circle cx="12" cy="11.5" r="1.2" fill="currentColor" />
          <circle cx="15.5" cy="11.5" r="1.2" fill="currentColor" />
        </svg>
      );
    default:
      return null;
  }
}
